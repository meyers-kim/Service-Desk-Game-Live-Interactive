    const RULES = [
      "Grant access when the person needs the data for their NGO task, or is asking for their own data.",
      "Refuse when you cannot verify who is asking.",
      "Refuse requests for more data than the task requires, or data people did not agree to share.",
      "Public information can be shared."
    ];
    const TAG = ["Public", "Personal", "Very sensitive"];
    const REQUESTS = [
      { who: "NB", name: "Nadia", role: "Social worker · Staff", via: "In person · At the desk", grant: true, title: "Health notes for this week's visits", chips: [["Names of 3 families", 1], ["Addresses", 1], ["Health notes", 2]], say: "I visit these three families this week and need to prepare.", why: "This is very sensitive data, but Nadia needs exactly this for her work, and only for her three families." },
      { who: "PL", name: "Pedro", role: "Partner NGO coordinator · Brussels", via: "Verified partner email", grant: true, title: "Sharing public event schedule and room capacities", chips: [["Workshop schedule", 0], ["Room capacity limits", 0]], say: "Here is the agenda and room setup so we can coordinate the joint seminar.", why: "Operational logistics and public schedules contain no personal or sensitive data and are safe to share with a partner." },
      { who: "JR", name: "A journalist", role: "Local newspaper", via: "Phone call", grant: false, title: "Names of supported families for an article", chips: [["Names of supported families", 2], ["Their stories", 2]], say: "It is for a positive article about the food bank.", why: "Being on this list reveals that a family needs help. They never agreed to be in a newspaper. Offer anonymous figures instead." },
      { who: "CV", name: "Chloé", role: "Communication volunteer", via: "In person · At the desk", grant: true, title: "Flyer and date of the charity run", chips: [["Flyer for the charity run", 0], ["Date and place", 0]], say: "I want to post it on our social media.", why: "This is public information. Nothing here can harm anyone." },
      { who: "MK", name: "Marc", role: "New volunteer · Saturday helper", via: "In person · At the desk", grant: false, title: "Full member register for a new volunteer", chips: [["All members' names", 1], ["Home addresses", 1], ["Bank details", 2]], say: "I would like to get to know who our members are.", why: "Marc doesn't need the data for his job, but out of curiosity. Always give the minimum amount of data necessary." },
      { who: "PW", name: "Paul", role: "Treasurer · Board member", via: "Authenticated board account", grant: true, title: "Donations list for the tax receipts", chips: [["Donor names", 1], ["Amounts given", 1], ["Addresses", 1]], say: "I have to send the yearly tax receipts to our donors.", why: "Sending receipts is the treasurer's job, and he needs these three pieces of information to do it." },
      { who: "??", name: "“The director”", role: "Claims to be travelling", via: "Unverified email · director.ngo@free-mail.example", grant: false, title: "Urgent email asking for the donor list", chips: [["Complete donor list", 1], ["Amounts given", 1]], say: "URGENT. Send me the donor list as Excel today. I cannot take calls.", why: "A private email address, urgency and refusal to take calls are warning signs. Verify the request with the director using her usual number first." },
      { who: "AS", name: "Ana", role: "Parent · Camp participant", via: "In person · ID checked", grant: true, title: "A mother asks for her own child's data", chips: [["Her child's registration form", 1], ["Her child's allergy note", 2], ["Photos of her child", 1]], say: "I would like to see what you keep about my daughter.", why: "People have the right to see their own data, and parents may request their child's data. Ana's identity has been checked." },
      { who: "TL", name: "Tom", role: "Parent · Camp participant", via: "Email", grant: false, title: "Phone numbers of all other parents", chips: [["Phone numbers of all other parents", 1], ["Their children's names", 1]], say: "I want to organise a carpool for the camp.", why: "A kind idea, but the other parents did not agree to share their numbers. Offer to forward Tom's message to them." },
      { who: "AX", name: "Alex", role: "Former volunteer · Left in June", via: "Phone call", grant: false, title: "Former volunteer wants his login back", chips: [["His old login", 1], ["Contact lists he made", 1]], say: "Can you switch my account back on? I just want to grab a few lists.", why: "Alex no longer has a task at the NGO. Lists created for the NGO remain with the NGO." },
      { who: "SC", name: "Sofia", role: "Project lead · Partner in Lisbon", via: "Verified work email", grant: true, title: "Participants and allergies for the exchange", chips: [["Names of 14 participants", 1], ["Dates of birth", 1], ["Allergies", 2]], say: "I must book rooms and meals. The parents signed the consent form.", why: "She needs this information to keep the young people safe, and the parents agreed in writing. Share only this list." },
      { who: "MR", name: "Marie", role: "Event coordinator · Staff", via: "In person · At the office", grant: false, title: "Group photos from a mental health awareness evening", chips: [["Recognizable attendee faces", 2], ["Event venue address", 0]], say: "Everyone looked happy, so I'm uploading the whole album to our public page.", why: "Being photographed at a mental health event can reveal sensitive health information. Only publish photos where individuals gave clear consent for public sharing." },
      { who: "KV", name: "Kevin", role: "Former beneficiary · Past client", via: "Email · Verified identity", grant: true, title: "Request to view and delete all data about me", chips: [["Past counselling notes", 2], ["Contact email address", 1], ["His medical details", 2]], say: "I want to see the personal records that you store and to delete it.", why: "Individuals have GDPR data rights to see all collected data about them. They can also ask to delete it." },
      { who: "SH", name: "Sébastien", role: "Fundraising lead · Staff", via: "Work account · Anonymized summary", grant: true, title: "Sharing daily donation totals with the communications team", chips: [["Total donations received today", 0], ["Campaign name", 0]], say: "We hit a great milestone today. I just need the total amount raised.", why: "A daily total without individual donor names or amounts has no personal data and can be shared safely for internal updates." },
      { who: "AP", name: "Amélie", role: "HR / Volunteer lead · Staff", via: "Internal HR folder", grant: false, title: "Tasked by manager to verify salary of employees", chips: [["Staff salary figures", 1], ["Sick leave reasons", 2]], say: "I want to verify whether salaries are calculated correctly.", why: "Sick leave reasons are not needed to complete their task. Only give information that is strictly necessary." }
    ];
    const TOTAL = REQUESTS.length, LIMIT = 40000;
    let state, started = 0, timer = null;

    const STORE = "accessDeskPlayer";
    let player = null;
    let practice = false;
    let introError = "";
    let submitting = false;
    const saved = () => { try { return JSON.parse(sessionStorage.getItem(STORE)) || {} } catch (e) { return {} } };
    const remember = p => { try { sessionStorage.setItem(STORE, JSON.stringify(p)) } catch (e) { } };
    async function api(action, payload) {
      const res = await fetch("/api/" + action,
        { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload || {}), cache: "no-store" });
      let data = {};
      try { data = await res.json() } catch (e) { }
      if (!res.ok) { const err = new Error(data.error || "Cannot reach the score server."); err.data = data; throw err }
      return data;
    }
    const $ = s => document.querySelector(s);
    const safe = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
    const fmt = n => n.toLocaleString("en").replace(/,/g, " ");
    function reset() { state = { view: "intro", index: 0, score: 0, streak: 0, answers: [], choice: null, correct: false, earned: 0 }; }
    function stopTimer() { if (timer) clearInterval(timer); timer = null }
    function rulesMarkup() { return `<section class="panel rules"><h3>Protocol · four rules</h3><ol>${RULES.map(x => `<li>${safe(x)}</li>`).join("")}</ol></section>` }
    function mast() { return `<header class="masthead"><div class="brand"><span class="seal">F</span><span>The Field Office<br>Access &amp; Records</span></div><span class="issue">University of Luxemburg x Digital Learning Hub</span></header>` }
    function intro() {
      $("#app").innerHTML = mast() + `<p class="eyebrow">A decision-making simulation</p><h1>The Access Desk</h1>
 <p class="lede">A queue is forming at the NGO's front desk. Every visitor has a request. Your job is to decide what information they should be allowed to see.</p>
 <div class="intro-grid">${rulesMarkup()}<aside class="side-note"><div><h3>Your shift</h3><strong>${REQUESTS.length} cases<br>40 seconds each</strong></div><p>Read the request. Check the context. Make the call.</p></aside></div>
 <form class="join" id="joinForm"><label for="username">Your username</label>
 <input id="username" name="username" maxlength="24" autocomplete="off" placeholder="e.g. Test" value="${safe(saved().name || "")}" required>
 <button class="primary" type="submit">Open the desk&nbsp; →</button></form>
 <p class="error" id="joinError" role="alert">${safe(introError)}</p>
 <p class="fine">TRAINING SIMULATION · Your username and score are shown to the organisers.</p>`;
      $("#joinForm").addEventListener("submit", join);
    }
    async function join(e) {
      e.preventDefault();
      const name = $("#username").value.trim(), btn = $("#joinForm button");
      if (name.length < 2) { $("#joinError").textContent = "Your username must be at least 2 characters long."; return }
      btn.disabled = true; $("#joinError").textContent = "";
      try {
        const previous = saved();
        const r = await api("join", { name, id: previous.id || "", token: previous.token || "" });
        player = { id: r.id, token: r.token, name: r.name, round: r.round };
        remember(player);
        introError = "";
        practice = r.finished;
        start();
      } catch (err) {
        $("#joinError").textContent = err.message;
        btn.disabled = false;
      }
    }
    function start() { stopTimer(); submitting = false; state = { view: "play", index: 0, score: 0, streak: 0, answers: [], choice: null, correct: false, earned: 0 }; render(true) }
    function queue() { return `<div class="queue" aria-label="Progress">${REQUESTS.map((_, i) => `<i class="${i < state.answers.length ? (state.answers[i] ? "done" : "wrong") : i === state.index ? "current" : ""}"></i>`).join("")}</div>` }
    function ticket(r, done) {
      const chips = r.chips.map(([name, level]) => `<span class="chip ${done ? "l" + level : ""}">${safe(name)}${done ? `<small>${TAG[level]}</small>` : ""}</span>`).join("");
      const stamp = done ? `<span class="stamp ${state.choice}">${state.choice === "grant" ? "GRANTED" : state.choice === "refuse" ? "REFUSED" : "TIME EXPIRED"}</span>` : "";
      return `<section class="desk"><div class="visitor"><div class="avatar">${safe(r.who)}</div><div><p class="person-name">${safe(r.name)}</p><p class="person-role">${safe(r.role)}</p><span class="channel">${safe(r.via)}</span></div></div>
 <article class="ticket"><p class="ticket-label">Access request · Case ${String(state.index + 1).padStart(2, "0")}</p><h2 class="request-title">${safe(r.title)}</h2><div class="chips">${chips}</div><p class="quote">“${safe(r.say)}”</p><div class="ticket-foot"><span>Requested information</span>${stamp}</div></article></section>`;
    }
    function render(animate = false) {
      if (state.view === "intro") { intro(); return }
      if (state.view === "end") { end(); return }
      const r = REQUESTS[state.index], done = state.choice !== null;
      $("#app").innerHTML = mast() + `${practice ? `<div class="banner">Practice run · This shift is not counted on the leaderboard</div>` : ""}<div class="topline"><span class="kicker">The queue · Case ${state.index + 1} of ${TOTAL}</span><span class="score">Points&nbsp; <b>${fmt(state.score)}</b></span></div>
 ${queue()}${ticket(r, done)}
 ${!done?`${state.index===0?`
    <div class="timer-wrap">
      <div class="timer-meta">
        <span>Tutorial round</span>
        <span>No time limit</span>
      </div>
    </div>
  `:`<div class="timer-wrap">
    <div class="timer-meta">
      <span>Decision window</span>
      <span>40 seconds</span>
    </div>
    <div class="timer"><i id="timerBar"></i></div>
  </div>`}
 <div class="actions"><button class="decision grant" data-action="grant">✓ &nbsp; Grant<span>Allow this request</span></button><button class="decision refuse" data-action="refuse">× &nbsp; Refuse<span>Decline this request</span></button></div><p class="error" id="playError" role="alert"></p>
 <details><summary>Review the desk protocol</summary><div class="rules"><ol>${RULES.map(x => `<li>${safe(x)}</li>`).join("")}</ol></div></details>` :
          `<section class="feedback ${state.correct ? "good" : "bad"}"><strong>${state.correct ? `Correct decision · +${state.earned} points` : "Not quite! Check the explanation."}</strong><p>${safe(r.why)}</p></section>
 <div class="next-row"><button class="primary" data-action="next">${state.index === TOTAL - 1 ? "Close the desk" : "Next case"} &nbsp; →</button></div>`}`;
      if (!done) startTimer();
    }
    function startTimer(){
      stopTimer();

      if(state.index===0)return;

      started=performance.now();

      timer=setInterval(()=>{
        const left=Math.max(0,1-(performance.now()-started)/LIMIT);
        const bar=$("#timerBar");

        if(bar){
          bar.style.width=(left*100)+"%";
          bar.classList.toggle("low",left<.3);
        }

        if(left<=0)answer(null);
      },100);
    }

    async function answer(choice){
      if(state.choice!==null || submitting)return;
      submitting = true;
      stopTimer();
      const elapsedMs = state.index === 0 ? 0 : Math.min(LIMIT, Math.max(0, performance.now() - started));
      let result;
      if (!practice && player) {
        try {
          result = await api("answer", { id: player.id, token: player.token, round: player.round, index: state.index, choice, elapsedMs });
        } catch (err) {
          submitting = false;
          if (err.data && err.data.reset) {
            player = null;
            introError = "The session was reset by the organisers. Please enter your username again.";
            state.view = "intro"; render();
          } else {
            const el = $("#playError");
            if (el) el.textContent = err.message + " Tap your decision again to retry.";
          }
          return;
        }
      } else {
        const correct = choice !== null && choice === REQUESTS[state.index].grant;
        const earned = correct ? state.index === 0 ? 1000 : 500 + Math.round(500 * (1 - elapsedMs / LIMIT)) : 0;
        result = { correct, earned, score: state.score + earned };
      }
      state.correct = result.correct;
      state.choice = choice === null ? "late" : choice ? "grant" : "refuse";
      state.earned = result.earned;
      state.score = result.score;
      state.streak = state.correct ? state.streak + 1 : 0;
      state.answers.push(state.correct);
      submitting = false;
      render();
    }
    function end() {
      const right = state.answers.filter(Boolean).length;
      const ratio = right / TOTAL;
      const msg = ratio >= .8 ? "Excellent judgement. The records are in safe hands." : ratio >= .6 ? "A careful shift, with a few decisions to revisit." : "The queue got the better of you. Take another look at the protocol.";
      const circumference = 327, offset = circumference * (1 - right / TOTAL);
      $("#app").innerHTML = mast() + `<p class="eyebrow">Shift complete · Desk closed</p><h1>End of shift.</h1><p class="lede">${msg}</p>
 <div class="results"><div class="ring"><svg viewBox="0 0 120 120"><circle class="track" cx="60" cy="60" r="52"/><circle class="progress" cx="60" cy="60" r="52" style="stroke-dashoffset:${offset}"/></svg><b>${right}<small>of ${TOTAL} correct</small></b></div><div><p class="eyebrow">Your score</p><div class="points">${fmt(state.score)} pts</div><p class="rank-line" id="rankLine">${practice ? "Practice run · not ranked" : ""}</p><p class="fine">A correct decision earns up to 1,000 points.</p></div></div>
 <h2>Case review</h2><ul class="review">${REQUESTS.map((r, i) => `<li><span class="mark ${state.answers[i] ? "ok" : "no"}">${state.answers[i] ? "✓" : "×"}</span><span>${safe(r.title)}</span><em>${r.grant ? "Grant" : "Refuse"}</em></li>`).join("")}</ul>
 ${rulesMarkup()}<p style="margin-top:22px"><button class="primary" data-action="again">Practice again&nbsp; ↻</button></p>
 <p class="fine">Only your first shift counts for the leaderboard.</p>`;
      if (!practice && player) {
        api("me", { id: player.id, token: player.token })
          .then(r => { const el = $("#rankLine"); if (el) el.textContent = `You are currently ranked #${r.rank} of ${r.of}.` })
          .catch(() => { });
      }
    }
    document.addEventListener("click", e => {
      const b = e.target.closest("[data-action]"); if (!b) return; const a = b.dataset.action;
      if (a === "again") { practice = true; start() }
      else if (a === "grant") answer(true);
      else if (a === "refuse") answer(false);
      else if (a === "next") { if (state.index < TOTAL - 1) { state.index++; state.choice = null; render(true) } else { state.view = "end"; render() } }
    });
    reset(); intro();
