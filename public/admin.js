    const $ = s => document.querySelector(s);
    const safe = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
    const fmt = n => n.toLocaleString("en").replace(/,/g, " ");
    let poll = null, armedTimer = null, lastError = "";

    const mast = () => `<header class="masthead"><div class="brand"><span class="seal">F</span><span>The Field Office<br>Admin · Results</span></div><span class="mono">Live leaderboard</span></header>`;

    async function api(action, payload = {}) {
      const res = await fetch("/api/admin/" + action, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload), cache: "no-store" });
      let data = {}; try { data = await res.json() } catch (e) { }
      if (!res.ok) { const err = new Error(data.error || "Cannot reach the server."); err.status = res.status; throw err }
      return data;
    }

    function loginView(msg = "") {
      clearInterval(poll);
      $("#app").innerHTML = mast() + `<h1>Admin access</h1><p class="mono">Results of the Access Desk game</p>
        <form class="login" id="login"><label class="mono" for="pw">Admin password</label>
        <input id="pw" type="password" autocomplete="current-password" required>
        <button class="primary" type="submit">Show results →</button>
        <p class="error" role="alert">${safe(msg)}</p></form>`;
      $("#pw").focus();
      $("#login").addEventListener("submit", async e => {
        e.preventDefault();
        const password = $("#pw").value;
        const button = $("#login button");
        button.disabled = true;
        try { await api("login", { password }); refresh(true) }
        catch (err) { loginView(err.message) }
      });
    }

    async function refresh(first = false) {
      try {
        const data = await api("board");
        lastError = "";
        boardView(data);
        if (first) { clearInterval(poll); poll = setInterval(refresh, 3000) }
      } catch (err) {
        if (err.status === 401) { loginView(); return }
        lastError = err.message;
        if (first) loginView(err.message);
        else { const el = $("#status"); if (el) el.textContent = "Connection problem · retrying…" }
      }
    }

    function podiumStep(p, place) {
      return `<div class="step p${place} ${p ? "" : "empty"}">
        <div class="who">${p ? safe(p.name) : "—"}</div>
        <div class="pts">${p ? fmt(p.score) + " pts · " + p.correct + " correct" : "&nbsp;"}</div>
        <div class="block">${place}</div></div>`;
    }

    function boardView(d) {
      const ps = d.players, n = ps.length;
      const finished = ps.filter(p => p.finished).length;
      const done = ps.filter(p => p.finished);
      const avg = done.length ? Math.round(done.reduce((s, p) => s + p.score, 0) / done.length) : 0;
      const avgOk = done.length ? (done.reduce((s, p) => s + p.correct, 0) / done.length).toFixed(1) : "0";
      const armed = $("#reset") && $("#reset").classList.contains("armed");

      const rows = n ? ps.map(p => `<tr>
          <td class="rank">#${p.rank}</td>
          <td class="name">${safe(p.name)}</td>
          <td class="num">${fmt(p.score)}</td>
          <td class="num">${p.correct}/${d.total}</td>
          <td class="hide-sm"><div class="prog"><i style="width:${Math.round(p.answered / d.total * 100)}%"></i></div></td>
          <td>${p.finished ? `<span class="tag done">Finished</span>` : `<span class="tag play">Playing · ${p.answered}/${d.total}</span>`}</td>
        </tr>`).join("") : `<tr><td colspan="6" class="empty-msg">No players yet. Ask everyone to open the game and enter a username.</td></tr>`;

      $("#app").innerHTML = mast() + `<div class="bar"><div><h1>Results</h1><p class="mono" id="status">Session ${d.round} · Updated ${new Date().toLocaleTimeString("en-GB")}</p></div>
        <div><button class="danger ${armed ? "armed" : ""}" id="reset">${armed ? "Click again to confirm" : "Reset session"}</button>
        <button class="primary" id="logout" style="margin-left:8px">Log out</button></div></div>
        <p class="guest-link"><span class="mono">Guest link</span> <a href="/" id="guestLink">${safe(location.origin + "/")}</a> <button type="button" id="copyLink">Copy link</button><span id="copyStatus" role="status"></span></p>
        <div class="stats">
          <div class="stat"><span class="mono">Players</span><b>${n}</b></div>
          <div class="stat"><span class="mono">Finished</span><b>${finished}/${n}</b></div>
          <div class="stat"><span class="mono">Average score</span><b>${fmt(avg)}</b></div>
          <div class="stat"><span class="mono">Avg. correct</span><b>${avgOk}/${d.total}</b></div>
        </div>
        <h2>Podium</h2>
        <div class="podium">${podiumStep(ps[1], 2)}${podiumStep(ps[0], 1)}${podiumStep(ps[2], 3)}</div>
        <h2>Full ranking</h2>
        <table><thead><tr><th>Rank</th><th>Username</th><th class="num">Points</th><th class="num">Correct</th><th class="hide-sm">Progress</th><th>Status</th></tr></thead>
        <tbody>${rows}</tbody></table>`;

      $("#reset").addEventListener("click", resetClick);
      $("#copyLink").addEventListener("click", async () => {
        try { await navigator.clipboard.writeText(location.origin + "/"); $("#copyStatus").textContent = "Copied" }
        catch { $("#copyStatus").textContent = "Copy failed. Select the link above." }
      });
      $("#logout").addEventListener("click", async () => {
        try { await api("logout"); loginView() }
        catch (err) { const status = $("#status"); if (status) status.textContent = err.message }
      });
    }

    async function resetClick() {
      const btn = $("#reset");
      if (!btn.classList.contains("armed")) {
        btn.classList.add("armed"); btn.textContent = "Click again to confirm";
        clearTimeout(armedTimer);
        armedTimer = setTimeout(() => { const b = $("#reset"); if (b) { b.classList.remove("armed"); b.textContent = "Reset session" } }, 4000);
        return;
      }
      clearTimeout(armedTimer);
      try { await api("reset"); refresh() } catch (err) { const s = $("#status"); if (s) s.textContent = err.message }
    }

    refresh(true);
