const TOTAL_CASES = 15;
// Matches the fixed order in public/index.html. The first case is an untimed tutorial.
const ANSWERS = [true, true, false, true, false, true, false, true, false, false, true, false, true, true, false];
const MAX_BODY_BYTES = 2048;
const SECURITY_HEADERS = {
  "X-Content-Type-Options": "nosniff",
  "Referrer-Policy": "no-referrer",
  "X-Frame-Options": "DENY",
  "Permissions-Policy": "camera=(), microphone=(), geolocation=()",
  "Content-Security-Policy": "default-src 'none'; script-src 'self'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src https://fonts.gstatic.com; connect-src 'self'; img-src 'self' data:; base-uri 'none'; form-action 'self'; frame-ancestors 'none'",
};

const ADMIN_COOKIE = "__Host-game_admin";
const ADMIN_SESSION_MS = 6 * 60 * 60_000;
const LOGIN_WINDOW_MS = 10 * 60_000;
const LOGIN_LIMIT = 5;

function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { ...SECURITY_HEADERS, "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" },
  });
}

function error(status, message, extra = {}) {
  return json({ error: message, ...extra }, status);
}

function safeEquals(left, right) {
  const leftBytes = new TextEncoder().encode(left);
  const rightBytes = new TextEncoder().encode(right);
  let mismatch = leftBytes.length ^ rightBytes.length;
  const length = Math.max(leftBytes.length, rightBytes.length);
  for (let i = 0; i < length; i++) mismatch |= (leftBytes[i] || 0) ^ (rightBytes[i] || 0);
  return mismatch === 0;
}

async function loginKey(request, env) {
  const ip = request.headers.get("CF-Connecting-IP") || "local";
  const input = new TextEncoder().encode(`${env.ADMIN_SESSION_KEY}:${ip}`);
  const digest = await crypto.subtle.digest("SHA-256", input);
  return Array.from(new Uint8Array(digest), byte => byte.toString(16).padStart(2, "0")).join("");
}

function cookieName(request) {
  return new URL(request.url).protocol === "https:" ? ADMIN_COOKIE : "game_admin_local";
}

function adminCookie(token, request, maxAge) {
  const secure = new URL(request.url).protocol === "https:" ? "; Secure" : "";
  return `${cookieName(request)}=${token}; Path=/; HttpOnly; SameSite=Strict; Max-Age=${maxAge}${secure}`;
}

async function adminSession(db, request) {
  const cookie = request.headers.get("Cookie") || "";
  const name = cookieName(request);
  const token = cookie.split(";").map(part => part.trim()).find(part => part.startsWith(`${name}=`))?.slice(name.length + 1);
  const hash = await hashToken(token);
  if (!hash) return null;
  return db.prepare("SELECT token_hash FROM admin_sessions WHERE token_hash = ? AND expires_at > ?").bind(hash, Date.now()).first();
}

async function login(db, request, env, body) {
  if (typeof env.ADMIN_PASSWORD !== "string" || env.ADMIN_PASSWORD.length < 16 ||
      typeof env.ADMIN_SESSION_KEY !== "string" || env.ADMIN_SESSION_KEY.length < 32) return error(503, "Admin login is not configured.");
  const now = Date.now();
  await db.prepare("DELETE FROM admin_sessions WHERE expires_at <= ?").bind(now).run();
  await db.prepare("DELETE FROM admin_login_attempts WHERE window_start < ?").bind(now - LOGIN_WINDOW_MS).run();
  const key = await loginKey(request, env);
  await db.prepare("INSERT INTO admin_login_attempts (ip_hash, window_start, attempts) VALUES (?, ?, 1) ON CONFLICT(ip_hash) DO UPDATE SET attempts = CASE WHEN window_start < ? THEN 1 ELSE attempts + 1 END, window_start = CASE WHEN window_start < ? THEN ? ELSE window_start END")
    .bind(key, now, now - LOGIN_WINDOW_MS, now - LOGIN_WINDOW_MS, now).run();
  const attempts = await db.prepare("SELECT attempts FROM admin_login_attempts WHERE ip_hash = ?").bind(key).first();
  if (attempts.attempts > LOGIN_LIMIT) return error(429, "Too many attempts. Try again in ten minutes.");
  if (typeof body.password !== "string" || !safeEquals(body.password, env.ADMIN_PASSWORD)) return error(401, "Wrong password.");
  await db.prepare("DELETE FROM admin_login_attempts WHERE ip_hash = ?").bind(key).run();
  const token = randomToken();
  await db.prepare("INSERT INTO admin_sessions (token_hash, expires_at) VALUES (?, ?)").bind(await hashToken(token), now + ADMIN_SESSION_MS).run();
  const response = json({ ok: true });
  response.headers.set("Set-Cookie", adminCookie(token, request, ADMIN_SESSION_MS / 1000));
  return response;
}

async function logout(db, request) {
  const cookie = request.headers.get("Cookie") || "";
  const name = cookieName(request);
  const token = cookie.split(";").map(part => part.trim()).find(part => part.startsWith(`${name}=`))?.slice(name.length + 1);
  const hash = await hashToken(token);
  if (hash) await db.prepare("DELETE FROM admin_sessions WHERE token_hash = ?").bind(hash).run();
  const response = json({ ok: true });
  response.headers.set("Set-Cookie", adminCookie("", request, 0));
  return response;
}

async function readBody(request) {
  if (Number(request.headers.get("Content-Length") || 0) > MAX_BODY_BYTES) return null;
  const raw = await request.text();
  if (raw.length > MAX_BODY_BYTES) return null;
  try {
    const data = JSON.parse(raw);
    return data && typeof data === "object" && !Array.isArray(data) ? data : null;
  } catch {
    return null;
  }
}

function cleanName(value) {
  if (typeof value !== "string") return null;
  const name = value.replace(/[\u0000-\u001f\u007f]/g, "").trim();
  return [...name].length >= 2 && [...name].length <= 24 ? name : null;
}

function randomToken() {
  const bytes = crypto.getRandomValues(new Uint8Array(32));
  return Array.from(bytes, byte => byte.toString(16).padStart(2, "0")).join("");
}

async function hashToken(token) {
  if (typeof token !== "string" || !/^[a-f0-9]{64}$/.test(token)) return null;
  const hash = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(token));
  return Array.from(new Uint8Array(hash), byte => byte.toString(16).padStart(2, "0")).join("");
}

async function currentRound(db) {
  const state = await db.prepare("SELECT round FROM game_state WHERE id = 1").first();
  if (!state) throw new Error("Game database is not initialized");
  return state.round;
}

async function authenticatedPlayer(db, body) {
  if (typeof body.id !== "string" || !/^[a-f0-9-]{36}$/.test(body.id)) return null;
  const tokenHash = await hashToken(body.token);
  if (!tokenHash) return null;
  return db.prepare("SELECT * FROM players WHERE id = ? AND token_hash = ?").bind(body.id, tokenHash).first();
}

async function join(db, body) {
  const name = cleanName(body.name);
  if (!name) return error(400, "Your username must be 2 to 24 characters long.");
  const round = await currentRound(db);
  const nameKey = name.toLocaleLowerCase("en");
  const existing = await db.prepare("SELECT id, name, finished_at FROM players WHERE round = ? AND name_key = ?").bind(round, nameKey).first();
  if (existing) {
    const player = await authenticatedPlayer(db, body);
    if (!player || player.id !== existing.id) return error(409, "This username is already taken. Please choose another one.");
    if (player.finished_at === null) {
      await db.prepare("UPDATE players SET score = 0, correct = 0, answered = 0, last_choice = NULL, last_earned = 0, last_correct = 0, updated_at = ? WHERE id = ? AND round = ? AND finished_at IS NULL")
        .bind(Date.now(), player.id, round).run();
    }
    return json({ id: player.id, token: body.token, round, name: player.name, finished: player.finished_at !== null });
  }
  const id = crypto.randomUUID();
  const token = randomToken();
  const tokenHash = await hashToken(token);
  const now = Date.now();
  try {
    const insert = await db.prepare("INSERT INTO players (id, token_hash, round, name, name_key, joined_at, updated_at) SELECT ?, ?, round, ?, ?, ?, ? FROM game_state WHERE id = 1 AND round = ?")
      .bind(id, tokenHash, name, nameKey, now, now, round).run();
    if (insert.meta?.changes !== 1) return error(409, "The session was reset by the organisers.", { reset: true });
  } catch {
    return error(409, "This username is already taken. Please choose another one.");
  }
  return json({ id, token, round, name, finished: false });
}

async function answer(db, body) {
  const round = await currentRound(db);
  if (body.round !== round) return error(409, "The session was reset by the organisers.", { reset: true });
  const player = await authenticatedPlayer(db, body);
  if (!player) return error(401, "Player session not found. Enter your username again.");
  if (player.round !== round) return error(409, "The session was reset by the organisers.", { reset: true });
  const index = body.index;
  const elapsed = body.elapsedMs;
  const choice = body.choice;
  if (!Number.isInteger(index) || index < 0 || index >= TOTAL_CASES ||
      !Number.isFinite(elapsed) || elapsed < 0 || elapsed > 40_000 ||
      !(choice === true || choice === false || choice === null)) return error(400, "Invalid answer.");
  if (index === player.answered - 1) return json(answerResult(player));
  if (player.finished_at !== null) return error(409, "This run is already finished.");
  if (index !== player.answered) return error(409, "Answer out of order.");
  const correct = choice !== null && choice === ANSWERS[index];
  const earned = correct ? index === 0 ? 1000 : 500 + Math.round(500 * (1 - elapsed / 40_000)) : 0;
  const answered = index + 1;
  const now = Date.now();
  const update = await db.prepare("UPDATE players SET score = score + ?, correct = correct + ?, answered = ?, last_choice = ?, last_earned = ?, last_correct = ?, updated_at = ?, finished_at = ? WHERE id = ? AND round = ? AND answered = ? AND finished_at IS NULL AND round = (SELECT round FROM game_state WHERE id = 1)")
    .bind(earned, correct ? 1 : 0, answered, choice === null ? "late" : choice ? "grant" : "refuse", earned, correct ? 1 : 0, now, answered === TOTAL_CASES ? now : null, player.id, round, index).run();
  if (update.meta?.changes !== 1) {
    if (await currentRound(db) !== round) return error(409, "The session was reset by the organisers.", { reset: true });
    const latest = await authenticatedPlayer(db, body);
    if (latest?.answered === index + 1) return json(answerResult(latest));
    return error(409, "Answer out of order.");
  }
  return json({ correct, earned, score: player.score + earned, answered, correctCount: player.correct + (correct ? 1 : 0), finished: answered === TOTAL_CASES });
}

function answerResult(player) {
  return {
    correct: Boolean(player.last_correct), earned: player.last_earned,
    score: player.score, answered: player.answered, correctCount: player.correct,
    finished: player.finished_at !== null,
  };
}

async function me(db, body) {
  const player = await authenticatedPlayer(db, body);
  if (!player) return error(401, "Player session not found.");
  const round = await currentRound(db);
  if (player.round !== round) return error(409, "The session was reset by the organisers.", { reset: true });
  const ranked = await db.prepare("SELECT id FROM players WHERE round = ? ORDER BY score DESC, correct DESC, CASE WHEN finished_at IS NULL THEN 1 ELSE 0 END, finished_at ASC, joined_at ASC").bind(round).all();
  const rank = ranked.results.findIndex(row => row.id === player.id) + 1;
  return json({ rank, of: ranked.results.length });
}

async function board(db) {
  const round = await currentRound(db);
  const rows = await db.prepare("SELECT name, score, correct, answered, finished_at FROM players WHERE round = ? ORDER BY score DESC, correct DESC, CASE WHEN finished_at IS NULL THEN 1 ELSE 0 END, finished_at ASC, joined_at ASC").bind(round).all();
  return json({ round, total: TOTAL_CASES, players: rows.results.map((row, i) => ({
    rank: i + 1, name: row.name, score: row.score, correct: row.correct,
    answered: row.answered, finished: row.finished_at !== null,
  })) });
}

async function reset(db) {
  const result = await db.batch([
    db.prepare("UPDATE game_state SET round = round + 1 WHERE id = 1"),
    db.prepare("DELETE FROM players"),
  ]);
  if (result[0].meta?.changes !== 1) throw new Error("Game database is not initialized");
  return json({ ok: true, round: await currentRound(db) });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const path = url.pathname;
    const isAdmin = path === "/admin" || path === "/admin.html";
    if (path.startsWith("/api/")) {
      if (request.method !== "POST") return error(405, "POST required.");
      if (!env.GAME_DB) return error(503, "Game database is not configured.");
      if (path.startsWith("/api/admin/") && request.headers.get("Origin") !== url.origin) return error(403, "Invalid request origin.");
      const body = await readBody(request);
      if (!body) return error(400, "Invalid request body.");
      try {
        if (path === "/api/admin/login") return await login(env.GAME_DB, request, env, body);
        if (path === "/api/admin/logout") return await logout(env.GAME_DB, request);
        if (path.startsWith("/api/admin/") && !(await adminSession(env.GAME_DB, request))) return error(401, "Admin session required.");
        if (path === "/api/join") return await join(env.GAME_DB, body);
        if (path === "/api/answer") return await answer(env.GAME_DB, body);
        if (path === "/api/me") return await me(env.GAME_DB, body);
        if (path === "/api/admin/board") return await board(env.GAME_DB);
        if (path === "/api/admin/reset") return await reset(env.GAME_DB);
      } catch (reason) {
        console.error("Game API failed", reason);
        return error(503, "Results are temporarily unavailable.");
      }
      return error(404, "Unknown action.");
    }
    if (request.method !== "GET" && request.method !== "HEAD") return error(405, "Method not allowed.");
    if (!["/", "/index.html", "/game.css", "/game.js", "/i18n.js", "/admin", "/admin.html", "/admin.css", "/admin.js"].includes(path)) return error(404, "Not found.");
    const response = await env.ASSETS.fetch(request);
    const headers = new Headers(response.headers);
    for (const [key, value] of Object.entries(SECURITY_HEADERS)) headers.set(key, value);
    if (isAdmin) headers.set("Cache-Control", "no-store");
    return new Response(response.body, { status: response.status, headers });
  },
};
