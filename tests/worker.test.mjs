import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { DatabaseSync } from "node:sqlite";
import test from "node:test";
import worker from "../src/worker.mjs";

function d1() {
  const sqlite = new DatabaseSync(":memory:");
  sqlite.exec(readFileSync(new URL("../schema.sql", import.meta.url), "utf8"));
  const wrap = (sql, args = []) => ({
    bind: (...values) => wrap(sql, values),
    first: async () => sqlite.prepare(sql).get(...args) || null,
    all: async () => ({ results: sqlite.prepare(sql).all(...args) }),
    run: async () => ({ meta: { changes: sqlite.prepare(sql).run(...args).changes } }),
  });
  return {
    prepare: sql => wrap(sql),
    batch: async statements => {
      sqlite.exec("BEGIN");
      try {
        const result = await Promise.all(statements.map(statement => statement.run()));
        sqlite.exec("COMMIT");
        return result;
      } catch (error) {
        sqlite.exec("ROLLBACK");
        throw error;
      }
    },
  };
}

const origin = "https://game.example";
function request(path, body = {}, options = {}) {
  return new Request(origin + path, {
    method: "POST",
    headers: { "Content-Type": "application/json", ...(options.admin ? { Origin: origin } : {}), ...(options.cookie ? { Cookie: options.cookie } : {}) },
    body: JSON.stringify(body),
  });
}

async function call(env, path, body, options) {
  const response = await worker.fetch(request(path, body, options), env);
  return { response, data: await response.json() };
}

test("player answers, retry, protected live board and reset", async () => {
  const env = { GAME_DB: d1(), ADMIN_PASSWORD: "a-long-event-password", ADMIN_SESSION_KEY: "a-32-character-secret-for-the-game-session" };
  const first = await call(env, "/api/join", { name: "Alex" });
  assert.equal(first.response.status, 200);
  assert.equal(first.data.round, 1);
  assert.equal(first.data.token.length, 64);
  assert.equal((await call(env, "/api/join", { name: "alex" })).response.status, 409);
  const identity = { id: first.data.id, token: first.data.token, round: 1 };
  assert.equal((await call(env, "/api/answer", { ...identity, index: 0, choice: true, elapsedMs: 0 })).data.score, 1000);
  assert.equal((await call(env, "/api/answer", { ...identity, index: 0, choice: true, elapsedMs: 0 })).data.score, 1000);
  assert.equal((await call(env, "/api/answer", { ...identity, index: 2, choice: false, elapsedMs: 100 })).response.status, 409);
  assert.equal((await call(env, "/api/answer", { ...identity, token: "a".repeat(64), index: 1, choice: true, elapsedMs: 0 })).response.status, 401);
  assert.equal((await call(env, "/api/admin/board", {}, { admin: true })).response.status, 401);
  assert.equal((await call(env, "/api/admin/login", { password: "wrong" }, { admin: true })).response.status, 401);
  const login = await call(env, "/api/admin/login", { password: env.ADMIN_PASSWORD }, { admin: true });
  assert.equal(login.response.status, 200);
  const cookie = login.response.headers.get("set-cookie").split(";")[0];
  assert.match(login.response.headers.get("set-cookie"), /HttpOnly; SameSite=Strict/);
  const board = await call(env, "/api/admin/board", {}, { admin: true, cookie });
  assert.deepEqual(board.data.players.map(p => [p.name, p.score, p.answered]), [["Alex", 1000, 1]]);
  assert.equal((await call(env, "/api/admin/reset", {}, { cookie })).response.status, 403);
  assert.equal((await call(env, "/api/admin/reset", {}, { admin: true, cookie })).data.round, 2);
  assert.equal((await call(env, "/api/answer", { ...identity, index: 1, choice: true, elapsedMs: 0 })).data.reset, true);
  assert.deepEqual((await call(env, "/api/admin/board", {}, { admin: true, cookie })).data.players, []);
  await call(env, "/api/admin/logout", {}, { admin: true, cookie });
  assert.equal((await call(env, "/api/admin/board", {}, { admin: true, cookie })).response.status, 401);
});

test("login attempt limit and missing secrets fail closed", async () => {
  const env = { GAME_DB: d1(), ADMIN_PASSWORD: "a-long-event-password", ADMIN_SESSION_KEY: "a-32-character-secret-for-the-game-session" };
  assert.equal((await call({ GAME_DB: d1() }, "/api/admin/login", { password: "anything" }, { admin: true })).response.status, 503);
  for (let i = 0; i < 5; i++) assert.equal((await call(env, "/api/admin/login", { password: "wrong" }, { admin: true })).response.status, 401);
  assert.equal((await call(env, "/api/admin/login", { password: env.ADMIN_PASSWORD }, { admin: true })).response.status, 429);
});
