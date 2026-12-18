{
// ================= Tiện ích =================
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const esc = v => String(v ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const LV = LEVELS.map(l => l.id);
const lvInfo = id => LEVELS.find(l => l.id === id);
const pad = n => String(n).padStart(2, "0");
const ymd = d => d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate());
const today = () => ymd(new Date());
const addDays = n => { const d = new Date(); d.setDate(d.getDate() + n); return ymd(d); };
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const wc = t => (String(t).trim().match(/\S+/g) || []).length;
const INTERVAL = [0, 1, 3, 7, 14, 30];

// Biểu tượng (nét vẽ đơn giản)
const ICON = {
  home: '<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V21h14V9.5"/><path d="M10 21v-6h4v6"/>',
  cards: '<rect x="3" y="6" width="14" height="15" rx="2"/><path d="M7 3h12a2 2 0 0 1 2 2v12"/>',
  book: '<path d="M4 4.5A2.5 2.5 0 0 1 6.5 2H20v17H6.5A2.5 2.5 0 0 0 4 21.5z"/><path d="M4 21.5V4.5"/><path d="M9 7h7M9 11h5"/>',
  mic: '<rect x="9" y="2" width="6" height="12" rx="3"/><path d="M5 11a7 7 0 0 0 14 0"/><path d="M12 18v4"/>',
  trophy: '<path d="M8 21h8M12 17v4"/><path d="M7 4h10v5a5 5 0 0 1-10 0z"/><path d="M17 5h3a3 3 0 0 1-3 4M7 5H4a3 3 0 0 0 3 4"/>',
  gear: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',
  flame: '<path d="M12 22c4 0 7-2.7 7-7 0-4-3-6.5-4-10-2 2-2.5 4-2.5 5.5C11 9 10 7.5 10 5c-3 2.5-5 6-5 10 0 4.3 3 7 7 7z"/>',
  check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
  speaker: '<path d="M11 5 6 9H3v6h3l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13"/>',
  send: '<path d="M22 2 11 13"/><path d="M22 2 15 22l-4-9-9-4z"/>',
  back: '<path d="M15 18l-6-6 6-6"/>',
  stop: '<rect x="6" y="6" width="12" height="12" rx="2"/>'
};
const ic = n => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${ICON[n]}</svg>`;

// ================= Lưu dữ liệu trên máy =================
const KEY = "ielts70-state-v1", SKEY = "ielts70-settings-v1";
const blank = () => ({ v: 1, level: null, placement: null, srs: {}, custom: {}, gram: {}, exams: [], days: {}, speak: [], goalReached: false, updated: 0 });
const defSettings = () => ({ apiKey: "", model: "claude-opus-5-5", newPerDay: 10, voice: "", rate: 1, autoRead: true });
let S = blank(), SET = defSettings();
try { const r = localStorage.getItem(KEY); if (r) S = Object.assign(blank(), JSON.parse(r)); } catch (e) {}
try { const r = localStorage.getItem(SKEY); if (r) SET = Object.assign(defSettings(), JSON.parse(r)); } catch (e) {}
function save() { S.updated = Date.now(); try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} }
function saveSet() { try { localStorage.setItem(SKEY, JSON.stringify(SET)); } catch (e) {} }
try { navigator.storage?.persist?.(); } catch (e) {}

function day() { const k = today(); if (!S.days[k]) S.days[k] = { words: 0, rev: 0, gram: 0, speak: 0 }; return S.days[k]; }
function streak() {
  const active = k => { const x = S.days[k]; return x && (x.words + x.rev + x.gram + x.speak) > 0; };
  const d = new Date(); let n = 0;
  if (!active(ymd(d))) d.setDate(d.getDate() - 1);
  while (active(ymd(d))) { n++; d.setDate(d.getDate() - 1); }
  return n;
}

// ================= AI (Claude, key riêng) =================
const MODELS = [
  { id: "claude-opus-5-5", t: "Claude Opus 5.5", d: "Chất lượng tốt nhất, chi phí cao nhất" },
  { id: "claude-sonnet-5-5", t: "Claude Sonnet 5.5", d: "Cân bằng giữa chất lượng và chi phí" },
  { id: "claude-haiku-5-5", t: "Claude Haiku 5.5", d: "Nhanh và rẻ nhất" }
];
const hasAI = () => !!SET.apiKey;
let aiMod = null;
async function ai(input, effort) {
  if (!hasAI()) throw { code: "no_key" };
  aiMod = aiMod || await import("./ai.js");
  return aiMod.json(input, { key: SET.apiKey, model: SET.model, effort: effort || "low" });
}
function aiErr(e) {
  const m = {
    no_key: `Chưa có API key. Vào <a href="#settings">Cài đặt</a> để thêm.`,
    bad_key: `API key không đúng hoặc đã hết hạn. Kiểm tra lại trong <a href="#settings">Cài đặt</a>.`,
    rate_limited: "Đang gửi quá nhiều yêu cầu. Đợi một lát rồi thử lại.",
    network: "Không có mạng. Phần AI cần kết nối internet.",
    bad_model: `Tài khoản chưa dùng được model này. Đổi model trong <a href="#settings">Cài đặt</a>.`,
    refusal: "AI từ chối trả lời yêu cầu này. Thử diễn đạt lại."
  };
  return m[e?.code] || "AI đang gặp lỗi. Thử lại sau ít phút." + (e?.message ? `<br><span class="small mut">${esc(e.message).slice(0, 200)}</span>` : "");
}
const noKeyNote = () => `<div class="note">Phần này dùng AI. Thêm API key Claude của bạn trong <a href="#settings">Cài đặt</a> để bật.</div>`;

// ================= Giọng đọc và mic của trình duyệt =================
const synth = window.speechSynthesis || null;
let voices = [];
function loadVoices() { if (synth) voices = synth.getVoices().filter(v => /^en[-_]/i.test(v.lang)); }
if (synth) { loadVoices(); synth.onvoiceschanged = loadVoices; }
function pickVoice() { return voices.find(v => v.name === SET.voice) || voices.find(v => /en-GB/i.test(v.lang)) || voices.find(v => /en-US/i.test(v.lang)) || voices[0]; }
function say(text) {
  if (!synth) return;
  synth.cancel();
  const u = new SpeechSynthesisUtterance(String(text));
  const v = pickVoice(); if (v) { u.voice = v; u.lang = v.lang; } else u.lang = "en-GB";
  u.rate = SET.rate || 1;
  synth.speak(u);
}
function stopSpeech() { try { synth && synth.cancel(); } catch (e) {} }
const Rec = window.SpeechRecognition || window.webkitSpeechRecognition;
let rec = null, micOn = false, micBase = "";
function toggleMic() {
  const b = $("#mic"), ta = $("#say-in"); if (!Rec || !b || !ta) return;
  if (micOn) { rec && rec.stop(); return; }
  rec = new Rec(); rec.lang = "en-US"; rec.interimResults = true; rec.continuous = true;
  micBase = ta.value ? ta.value.trimEnd() + " " : "";
  rec.onresult = ev => {
    let fin = "", part = "";
    for (let i = ev.resultIndex; i < ev.results.length; i++) { const r = ev.results[i]; if (r.isFinal) fin += r[0].transcript; else part += r[0].transcript; }
    if (fin) micBase += fin.trim() + " ";
    const t = $("#say-in"); if (t) t.value = micBase + part;
  };
  rec.onstart = () => { micOn = true; $("#mic")?.classList.add("live"); };
  rec.onend = rec.onerror = () => { micOn = false; $("#mic")?.classList.remove("live"); };
  try { rec.start(); } catch (e) {}
}

// ================= Từ vựng / lặp lại ngắt quãng =================
const words = lv => (VOCAB[lv] || []).concat(S.custom[lv] || []);
const wkey = (lv, w) => lv + ":" + w[0];
function levelStats(lv) {
  const ws = words(lv), base = VOCAB[lv].length;
  let learned = 0, baseLearned = 0;
  ws.forEach((w, i) => { const s = S.srs[wkey(lv, w)]; if (s && s.box >= 2) { learned++; if (i < base) baseLearned++; } });
  const gt = GRAMMAR[lv], gDone = gt.filter(g => (S.gram[g.id]?.best || 0) >= 3).length;
  return { total: ws.length, learned, base, baseLearned, gDone, gTotal: gt.length, vocabPct: baseLearned / base, gramPct: gDone / gt.length };
}
function dueCards() { const t = today(), out = []; LV.forEach(lv => words(lv).forEach(w => { const s = S.srs[wkey(lv, w)]; if (s && s.due <= t) out.push({ lv, w }); })); return out; }
function newCards(n) {
  const out = []; if (!S.level || n <= 0) return out;
  for (const lv of LV.slice(0, LV.indexOf(S.level) + 1)) for (const w of words(lv)) { if (!S.srs[wkey(lv, w)]) out.push({ lv, w }); if (out.length >= n) return out; }
  return out;
}
const canUnlockExam = lv => { const s = levelStats(lv); return s.vocabPct >= 0.7 && s.gDone === s.gTotal; };

// ================= Khung giao diện =================
const NAV = [["home", "home", "Lộ trình"], ["vocab", "cards", "Từ vựng"], ["grammar", "book", "Ngữ pháp"], ["speak", "mic", "Luyện nói"], ["exam", "trophy", "Thi level"]];
$("#tabbar").innerHTML = NAV.map(([r, i, t]) => `<a href="#${r}" data-r="${r}">${ic(i)}<span>${t}</span></a>`).join("");
$("#side").innerHTML = `<a class="brand" href="#home"><span class="mark">7.0</span>Lộ trình IELTS</a>` + NAV.concat([["test", "check", "Test trình độ"], ["settings", "gear", "Cài đặt"]]).map(([r, i, t]) => `<a class="nav" href="#${r}" data-r="${r}">${ic(i)}<span>${t}</span></a>`).join("") + `<div class="foot">Dữ liệu học lưu trên thiết bị này. Sao lưu trong Cài đặt.</div>`;
$("#gear").innerHTML = ic("gear");

const views = {};
let route = "home";
const go = r => { if (location.hash !== "#" + r) location.hash = r; else render(); };
const V = html => { $("#view").innerHTML = html; };
const on = (sel, ev, fn) => { const el = typeof sel === "string" ? $(sel) : sel; if (el) el.addEventListener(ev, fn); };
const bindGo = () => $$("[data-go]").forEach(b => on(b, "click", () => go(b.dataset.go)));
// Chặn rời trang khi đang làm dở việc quan trọng (ví dụ bài test): view gán guard = fn(target)
let guard = null, skipHash = false;
function render() {
  guard = null;
  route = (location.hash || "#home").slice(1);
  if (!views[route]) route = "home";
  if (!S.level && !["test", "settings"].includes(route)) route = "welcome";
  $$("[data-r]").forEach(a => a.classList.toggle("on", a.dataset.r === route));
  $("#pillLv").textContent = S.level ? (S.goalReached ? "Đạt 7.0" : "Level " + S.level) : "Chưa xếp level";
  $("#pillStreak").innerHTML = ic("flame") + streak();
  stopSpeech(); if (micOn && rec) rec.stop();
  views[route]();
  window.scrollTo(0, 0);
}
addEventListener("hashchange", () => {
  if (skipHash) { skipHash = false; return; }
  const target = (location.hash || "#home").slice(1);
  if (guard && target !== route) { skipHash = true; location.hash = route; guard(target); return; }
  render();
});
addEventListener("beforeunload", e => { if (guard) { e.preventDefault(); e.returnValue = ""; } });
// Hộp thoại xác nhận trong app
function confirmBox(title, text, okLabel, cancelLabel) {
  return new Promise(res => {
    const m = document.createElement("div");
    m.className = "modal";
    m.innerHTML = `<div class="box" role="dialog" aria-modal="true" aria-labelledby="mt"><h3 id="mt">${esc(title)}</h3><p class="mut">${esc(text)}</p><div class="btns"><button class="red" data-a="1">${esc(cancelLabel)}</button><button class="ghost" data-a="0">${esc(okLabel)}</button></div></div>`;
    const key = e => { if (e.key === "Escape") close(false); };
    const close = v => { m.parentNode && m.parentNode.removeChild(m); removeEventListener("keydown", key); res(v); };
    m.addEventListener("click", e => { if (e.target === m) return close(false); const b = e.target.closest("[data-a]"); if (b) close(b.dataset.a === "0"); });
    addEventListener("keydown", key);
    document.body.appendChild(m);
    m.querySelector("[data-a='1']").focus();
  });
}

// Minh họa: con đường leo núi 5 chặng tới đỉnh 7.0
function mountain() {
  const cur = S.level ? LV.indexOf(S.level) : -1;
  const pts = [[40, 200], [120, 168], [190, 128], [262, 92], [330, 48]];
  const node = (p, i) => {
    const done = S.goalReached || i < cur, now = !S.goalReached && i === cur;
    const fill = done ? "#0b4f5c" : now ? "#ffc93c" : "#ffffff";
    const r = now ? 17 : 14;
    return `<g>${now ? `<circle cx="${p[0]}" cy="${p[1]}" r="26" fill="#ffc93c" opacity=".28"/>` : ""}
      <circle cx="${p[0]}" cy="${p[1]}" r="${r}" fill="${fill}" stroke="#fff" stroke-width="3"/>
      <text x="${p[0]}" y="${p[1] + 5}" text-anchor="middle" font-size="12" font-weight="800" fill="${done ? "#fff" : "#14181d"}">${LV[i]}</text></g>`;
  };
  return `<svg class="mount" viewBox="0 0 400 240" role="img" aria-label="Con đường 5 level từ A1 tới đỉnh C1, IELTS 7.0">
    <polygon points="0,240 120,120 175,160 300,30 400,140 400,240" fill="#c22a2e"/>
    <polygon points="250,240 330,140 400,190 400,240" fill="#b0232a"/>
    <polygon points="300,30 322,58 308,52 296,64 284,56" fill="#ffe1e2"/>
    <polyline points="${pts.map(p => p.join(",")).join(" ")}" fill="none" stroke="#fff" stroke-width="4" stroke-dasharray="2 10" stroke-linecap="round" opacity=".85"/>
    <line x1="330" y1="48" x2="330" y2="6" stroke="#fff" stroke-width="3"/>
    <path d="M330 6 h40 l-8 9 8 9 h-40z" fill="#ffc93c"/><text x="348" y="20" text-anchor="middle" font-size="11" font-weight="800" fill="#14181d">7.0</text>
    ${pts.map(node).join("")}
  </svg>`;
}

// ================= Chào mừng =================
views.welcome = () => {
  V(`<section class="hero">
    <div>
      <div class="kicker">App học tiếng Anh của riêng bạn</div>
      <h1>Leo từng bậc tới IELTS 7.0</h1>
      <p>Làm bài test 30 câu, khoảng 10 phút. App xếp bạn vào 1 trong 5 level, rồi mọi bài từ vựng, ngữ pháp, luyện nói và bài thi đều theo đúng level đó.</p>
      <div class="btns"><button class="sun" id="start">Làm bài test đầu vào</button><button class="ghost" style="color:#fff;box-shadow:inset 0 0 0 2px rgba(255,255,255,.4)" id="manual">Tự chọn level</button></div>
      <div id="pick" class="hide" style="margin-top:14px"><select id="lvSel" style="background:#fff;color:#14181d">${LEVELS.map(l => `<option value="${l.id}">${l.id} · ${l.vi} (${l.band})</option>`).join("")}</select><div class="btns"><button class="sun" id="pickOk">Bắt đầu ở level này</button></div></div>
    </div>
    <div class="art">${mountain()}</div>
  </section>
  <div class="grid" style="margin-top:18px">
    ${[["cards", "Từ vựng IELTS", "120 từ chia theo level, flashcard ôn lại đúng lúc sắp quên."], ["book", "25 chủ điểm ngữ pháp", "Lý thuyết ngắn bằng tiếng Việt, công thức, ví dụ và bài luyện."], ["mic", "Trợ lý luyện nói", "Thi thử Speaking Part 1, 2, 3, sửa lỗi từng câu, chấm band."], ["trophy", "Thi lên level", "Trắc nghiệm và bài viết do AI chấm. Đạt thì lên level."]].map(([i, t, d]) => `<div class="card"><div style="color:var(--red)">${ic(i)}</div><h3 style="margin-top:10px">${t}</h3><p class="small mut" style="margin:0">${d}</p></div>`).join("")}
  </div>`);
  on("#start", "click", () => go("test"));
  on("#manual", "click", () => $("#pick").classList.remove("hide"));
  on("#pickOk", "click", () => { S.level = $("#lvSel").value; save(); go("home"); });
};

// ================= Trang chủ =================
views.home = () => {
  const lv = S.level, info = lvInfo(lv), st = levelStats(lv), d = day(), N = SET.newPerDay;
  const due = dueCards().length, unlock = canUnlockExam(lv);
  const nextG = GRAMMAR[lv].find(g => (S.gram[g.id]?.best || 0) < 3);
  const totalLearned = Object.values(S.srs).filter(s => s.box >= 2).length;
  const last = S.speak[S.speak.length - 1];
  const hour = new Date().getHours(), hi = hour < 11 ? "Chào buổi sáng" : hour < 18 ? "Chào buổi chiều" : "Chào buổi tối";
  const task = (done, title, sub, btn, href) => `<div class="task"><span class="tick ${done ? "on" : ""}">${done ? ic("check") : ""}</span><div class="grow"><b>${title}</b><div class="small mut">${sub}</div></div>${btn ? `<button class="sec" data-go="${href}">${btn}</button>` : ""}</div>`;
  const doneCount = [due === 0, d.words >= N, d.gram > 0, d.speak > 0].filter(Boolean).length;
  V(`<section class="hero">
    <div>
      <div class="kicker">${hi}, Quang</div>
      <h1>${S.goalReached ? "Bạn đã chạm mốc 7.0" : `Level ${lv} · ${info.vi}`}</h1>
      <p>${esc(info.goal)} Tương đương ${info.band}.</p>
      <div class="prog">
        <div class="row"><span class="grow">Từ vựng ${lv}</span><b>${st.baseLearned}/${Math.ceil(st.base * 0.7)}</b></div>
        <div class="bar"><i style="width:${Math.min(100, st.vocabPct / 0.7 * 100)}%"></i></div>
        <div class="row" style="margin-top:12px"><span class="grow">Ngữ pháp ${lv}</span><b>${st.gDone}/${st.gTotal}</b></div>
        <div class="bar"><i style="width:${st.gramPct * 100}%"></i></div>
      </div>
      <button class="${unlock ? "sun" : "ghost"}" ${unlock ? "" : 'style="color:#fff;box-shadow:inset 0 0 0 2px rgba(255,255,255,.4)"'} data-go="exam">${unlock ? "Thi lên level ngay" : "Điều kiện thi lên level"}</button>
    </div>
    <div class="art">${mountain()}</div>
  </section>
  <div class="grid" style="margin-top:18px;grid-template-columns:repeat(auto-fit,minmax(min(100%,300px),1fr))">
    <div class="card white">
      <div class="row" style="margin-bottom:6px"><h2 class="grow" style="margin:0">Hôm nay</h2><span class="badge ${doneCount === 4 ? "ok" : "red"}">${doneCount}/4 việc</span></div>
      ${task(due === 0, "Ôn từ đến hạn", due ? due + " thẻ đang chờ" : "Đã ôn hết", due ? "Ôn ngay" : "", "vocab")}
      ${task(d.words >= N, `Học ${N} từ mới`, `${Math.min(d.words, N)}/${N} từ`, d.words < N ? "Học từ" : "", "vocab")}
      ${task(d.gram > 0, nextG ? nextG.t : "Ôn lại ngữ pháp " + lv, d.gram ? "Đã luyện " + d.gram + " bài" : "Lý thuyết và 4 câu luyện", d.gram ? "" : "Học", "grammar")}
      ${task(d.speak > 0, "Luyện nói 10 phút", d.speak ? "Đã luyện " + d.speak + " phiên" : "Trò chuyện hoặc thi thử Speaking", d.speak ? "" : "Luyện nói", "speak")}
    </div>
    <div class="grid" style="grid-template-columns:repeat(2,minmax(0,1fr));align-content:start">
      <div class="card stat"><div class="lbl">Chuỗi ngày học</div><div class="big">${streak()}</div><div class="small mut">ngày liên tiếp</div></div>
      <div class="card stat"><div class="lbl">Từ đã nhớ</div><div class="big">${totalLearned}</div><div class="small mut">trên mọi level</div></div>
      <div class="card stat"><div class="lbl">Band nói gần nhất</div><div class="big">${last ? esc(last.band) : "–"}</div><div class="small mut">${last ? esc(last.date) : "chưa luyện"}</div></div>
      <div class="card stat"><div class="lbl">Bài thi đã đạt</div><div class="big">${S.exams.filter(e => e.pass).length}</div><div class="small mut">trên 5 level</div></div>
    </div>
  </div>
  <div class="section-title"><h2>Lộ trình 5 level</h2><a href="#test" class="small">Làm lại test</a></div>
  <div class="list">${LEVELS.map((l, i) => {
    const s = levelStats(l.id), cur = LV.indexOf(lv), done = S.goalReached || i < cur;
    const tag = done ? `<span class="badge ok">Đã qua</span>` : i === cur ? `<span class="badge red">Đang học</span>` : `<span class="badge">Chưa mở</span>`;
    return `<div class="item lv-row ${done ? "done" : i === cur ? "cur" : ""}"><span class="lv">${l.id}</span><div class="grow"><b>${l.vi}</b> <span class="small mut">· ${l.band}</span><div class="small mut">${esc(l.goal)}</div><div class="small mut">${s.learned}/${s.total} từ · ${s.gDone}/${s.gTotal} ngữ pháp</div></div>${tag}</div>`;
  }).join("")}</div>`);
  bindGo();
};

// ================= Bài test đầu vào =================
const TKEY = "ielts70-test-progress";
const loadTest = () => { try { const t = JSON.parse(localStorage.getItem(TKEY)); if (t && Array.isArray(t.ans)) return t; } catch (e) {} return null; };
const saveTest = t => { try { localStorage.setItem(TKEY, JSON.stringify(t)); } catch (e) {} };
const clearTest = () => { try { localStorage.removeItem(TKEY); } catch (e) {} };
views.test = () => {
  const qs = PLACEMENT, saved = loadTest();
  // t.ans[i]: chỉ số đáp án đã chọn, -1 = "Tôi không biết", null = chưa trả lời
  let t = null;
  const begin = st => {
    t = st || { i: 0, ans: qs.map(() => null), started: today() };
    if (t.i >= qs.length) t.i = qs.length - 1;
    guard = target => confirmBox("Rời bài test?", `Bạn đang làm câu ${t.i + 1}/${qs.length}. Bài làm đã được lưu, khi quay lại bạn sẽ tiếp tục đúng câu này.`, "Rời khỏi", "Ở lại làm tiếp")
      .then(ok => { if (ok) { guard = null; go(target); } });
    draw();
  };
  const draw = () => {
    if (t.i >= qs.length) return finish();
    saveTest(t);
    const q = qs[t.i], sel = t.ans[t.i];
    V(`<div class="center"><div class="qhead"><span>Bài test trình độ</span><span>${t.i + 1}/${qs.length}</span></div>
      <div class="bar" style="margin-bottom:26px"><i style="width:${t.i / qs.length * 100}%"></i></div>
      <div class="q">${esc(q.q)}</div>
      <div class="opts" role="radiogroup">${q.o.map((o, k) => `<button class="opt ${sel === k ? "sel" : ""}" role="radio" aria-checked="${sel === k}" data-k="${k}">${esc(o)}</button>`).join("")}
        <button class="opt idk ${sel === -1 ? "sel" : ""}" role="radio" aria-checked="${sel === -1}" data-k="-1">Tôi không biết</button></div>
      <div class="testnav"><button class="sec" id="prev" ${t.i === 0 ? "disabled" : ""}>${ic("back")} Câu trước</button><button class="red" id="next" ${sel == null ? "disabled" : ""}>${t.i + 1 < qs.length ? "Câu tiếp" : "Nộp bài"}</button></div>
      <p class="small mut" style="margin-top:18px">Đừng đoán bừa. Chọn "Tôi không biết" giúp kết quả sát hơn. Bài làm tự lưu sau mỗi câu.</p></div>`);
    $$(".opt").forEach(b => on(b, "click", () => {
      t.ans[t.i] = +b.dataset.k; saveTest(t);
      $$(".opt").forEach(x => { const me = x === b; x.classList.toggle("sel", me); x.setAttribute("aria-checked", me); });
      $("#next").disabled = false;
    }));
    on("#prev", "click", () => { if (t.i > 0) { t.i--; draw(); } });
    on("#next", "click", () => { if (t.ans[t.i] != null) { t.i++; draw(); } });
  };
  const finish = () => {
    guard = null; clearTest();
    const correct = {}; LV.forEach(l => correct[l] = 0);
    qs.forEach((q, k) => { if (t.ans[k] === q.a) correct[q.lv]++; });
    let place = "A1";
    for (const l of LV) { if (correct[l] >= 4) place = LV[Math.min(LV.indexOf(l) + 1, 4)]; else break; }
    const total = Object.values(correct).reduce((a, b) => a + b, 0);
    S.placement = { date: today(), correct, total, level: place }; S.level = place; save();
    V(`<div class="center"><div class="kicker small mut">Kết quả bài test</div>
      <h1>Bạn bắt đầu ở level ${place}</h1>
      <p>Đúng <b>${total}/30</b> câu. Trình độ ước tính: <b>${lvInfo(place).vi}, ${lvInfo(place).band}</b>.</p>
      <div class="list" style="margin:18px 0">${LV.map(l => `<div class="item"><span class="num">${l}</span><div class="grow"><div class="bar teal"><i style="width:${correct[l] / 6 * 100}%"></i></div></div><b>${correct[l]}/6</b></div>`).join("")}</div>
      <p class="mut small">Bạn được xếp vào level đầu tiên mà bạn trả lời đúng dưới 4/6 câu, để học chắc nền trước khi lên cao.</p>
      <div class="btns"><button class="red" data-go="home">Xem lộ trình của tôi</button></div></div>`);
    bindGo(); $("#pillLv").textContent = "Level " + place;
  };
  if (saved) begin(saved); // quay lại đúng câu gần nhất của lần làm trước
  else if (S.level) {
    V(`<div class="center"><h1>Làm lại bài test?</h1><p class="mut">Level hiện tại là ${S.level}. Làm lại sẽ xếp lại level nhưng giữ nguyên từ vựng và bài đã học.</p><div class="btns"><button class="red" id="go">Làm lại test</button><button class="sec" data-go="home">Quay lại</button></div></div>`);
    on("#go", "click", () => begin()); bindGo();
  } else begin();
};

// ================= Từ vựng =================
let vocabTab = "study";
views.vocab = () => {
  const due = dueCards(), fresh = newCards(SET.newPerDay - day().words);
  V(`<h1>Từ vựng</h1>
    <div class="seg"><button data-t="study" class="${vocabTab === "study" ? "on" : ""}">Học hôm nay · ${due.length + fresh.length}</button><button data-t="list" class="${vocabTab === "list" ? "on" : ""}">Sổ từ</button><button data-t="ai" class="${vocabTab === "ai" ? "on" : ""}">Thêm từ</button></div>
    <div id="vbody"></div>`);
  $$(".seg button").forEach(b => on(b, "click", () => { vocabTab = b.dataset.t; views.vocab(); }));
  if (vocabTab === "study") vocabStudy(due, fresh); else if (vocabTab === "list") vocabList(); else vocabAI();
};
function vocabStudy(due, fresh) {
  const deck = shuffle(due).concat(fresh.map(c => Object.assign({ isNew: true }, c)));
  let i = 0, shown = false;
  const box = $("#vbody");
  const draw = () => {
    if (i >= deck.length) {
      box.innerHTML = `<div class="card center" style="text-align:center;padding:40px 20px"><div style="color:var(--ok);display:inline-grid">${ic("check")}</div><h2 style="margin-top:8px">Xong phần từ vựng hôm nay</h2><p class="mut">Hôm nay bạn học ${day().words} từ mới và ôn ${day().rev} thẻ.</p><div class="btns" style="justify-content:center"><button class="sec" id="more">Học thêm 5 từ</button><button class="red" data-go="grammar">Sang ngữ pháp</button></div></div>`;
      on("#more", "click", () => { const extra = newCards(5).map(c => Object.assign({ isNew: true }, c)); if (!extra.length) { $("#more").textContent = "Đã học hết từ của level"; return; } deck.push(...extra); draw(); });
      bindGo(); return;
    }
    const c = deck[i], w = c.w;
    box.innerHTML = `<div class="center" style="max-width:560px">
      <div class="qhead"><span>${c.isNew ? "Từ mới" : "Ôn tập"} · ${c.lv}</span><span>${i + 1}/${deck.length}</span></div>
      <div class="bar teal" style="margin-bottom:16px"><i style="width:${i / deck.length * 100}%"></i></div>
      <div class="flash" id="card" role="button" tabindex="0" aria-label="Lật thẻ">
        ${synth ? `<button class="say" id="say" aria-label="Nghe phát âm">${ic("speaker")}</button>` : ""}
        <div class="w">${esc(w[0])}</div><div class="pos">${esc(w[1])}</div>
        ${shown ? `<div class="m">${esc(w[2])}</div><div class="ex">${esc(w[3])}</div>` : `<div class="small" style="opacity:.75;margin-top:14px">Nhớ nghĩa trong đầu, rồi chạm để lật</div>`}
      </div>
      ${shown ? `<div class="rate"><button class="sec" data-r="0">Quên<small>ôn lại ngay</small></button><button class="sec" data-r="1">Khó<small>ngày mai</small></button><button class="red" data-r="2">Nhớ rồi<small>${INTERVAL[Math.min(5, (S.srs[wkey(c.lv, w)]?.box || 0) + 1)]} ngày nữa</small></button></div>` : `<div class="btns" style="justify-content:center"><button class="red" id="flip" style="min-width:200px">Lật thẻ</button></div>`}
    </div>`;
    const flip = () => { if (!shown) { shown = true; draw(); } };
    on("#flip", "click", flip); on("#card", "click", flip);
    on("#card", "keydown", e => { if (e.key === " " || e.key === "Enter") { e.preventDefault(); flip(); } });
    on("#say", "click", e => { e.stopPropagation(); say(w[0] + ". " + w[3]); });
    $$("[data-r]").forEach(b => on(b, "click", () => rate(c, +b.dataset.r)));
  };
  const rate = (c, r) => {
    const k = wkey(c.lv, c.w), s = S.srs[k] || { box: 0 };
    if (r === 0) { s.box = 1; s.due = today(); deck.push(Object.assign({}, c, { isNew: false })); }
    else if (r === 1) { s.box = Math.max(1, s.box); s.due = addDays(1); }
    else { s.box = Math.min(5, s.box + 1); s.due = addDays(INTERVAL[s.box]); }
    S.srs[k] = s; if (c.isNew) day().words++; else day().rev++; c.isNew = false;
    save(); i++; shown = false; draw();
  };
  if (!deck.length) { box.innerHTML = `<div class="card">Không còn thẻ nào hôm nay. Bạn có thể thêm từ theo chủ đề ở tab bên cạnh.</div>`; return; }
  draw();
}
function vocabList() {
  let lv = S.level, q = "";
  const box = $("#vbody");
  box.innerHTML = `<div class="seg" id="lvs">${LV.map(l => `<button data-l="${l}" class="${l === lv ? "on" : ""}">${l}</button>`).join("")}</div><input id="find" placeholder="Tìm từ hoặc nghĩa…" style="margin-bottom:14px"><div class="list" id="wl"></div>`;
  const draw = () => {
    const ws = words(lv).filter(w => !q || (w[0] + " " + w[2]).toLowerCase().includes(q));
    $("#wl").innerHTML = ws.map(w => { const s = S.srs[wkey(lv, w)]; const tag = !s ? `<span class="badge">Chưa học</span>` : s.box >= 2 ? `<span class="badge ok">Đã nhớ</span>` : `<span class="badge red">Đang học</span>`;
      return `<div class="item"><div class="grow"><b>${esc(w[0])}</b> <span class="small mut">${esc(w[1])}</span> · ${esc(w[2])}<div class="small mut">${esc(w[3])}</div></div>${tag}</div>`; }).join("") || `<p class="mut">Không tìm thấy từ nào.</p>`;
  };
  $$("#lvs button").forEach(b => on(b, "click", () => { lv = b.dataset.l; $$("#lvs button").forEach(x => x.classList.toggle("on", x === b)); draw(); }));
  on("#find", "input", e => { q = e.target.value.trim().toLowerCase(); draw(); });
  draw();
}
function vocabAI() {
  const box = $("#vbody");
  if (!hasAI()) { box.innerHTML = noKeyNote(); return; }
  box.innerHTML = `<div class="card white" style="max-width:680px">
    <h3>Tạo thêm từ IELTS theo chủ đề</h3>
    <p class="small mut">AI chọn 8 từ hoặc cụm từ hợp level ${S.level} và thêm vào bộ thẻ của bạn.</p>
    <select id="topic">${TOPICS.map(t => `<option>${t}</option>`).join("")}</select>
    <div class="btns"><button class="red" id="gen">Tạo 8 từ mới</button></div><div id="out" style="margin-top:14px"></div></div>`;
  on("#gen", "click", async () => {
    const t = $("#topic").value, out = $("#out"), lv = S.level;
    out.innerHTML = `<p><span class="spin"></span>Đang chọn từ…</p>`; $("#gen").disabled = true;
    try {
      const r = await ai(`You are an IELTS vocabulary teacher for a Vietnamese learner at CEFR ${lv} aiming for IELTS 7.0. Give 8 useful English words or collocations for the IELTS topic "${t}" at level ${lv}. Avoid these: ${words(lv).map(w => w[0]).join(", ")}. JSON: {"words":[{"word":"...","pos":"n|v|adj|adv|phr","vi":"nghĩa tiếng Việt ngắn","example":"one natural example sentence"}]}`);
      const list = (r?.words || []).filter(w => w && w.word && w.vi).slice(0, 8);
      S.custom[lv] = (S.custom[lv] || []).concat(list.map(w => [String(w.word), String(w.pos || ""), String(w.vi), String(w.example || "")])); save();
      out.innerHTML = `<p><b>Đã thêm ${list.length} từ vào level ${lv}.</b> Chúng sẽ xuất hiện trong "Học hôm nay".</p><div class="list">${list.map(w => `<div class="item"><div class="grow"><b>${esc(w.word)}</b> · ${esc(w.vi)}<div class="small mut">${esc(w.example)}</div></div></div>`).join("")}</div>`;
    } catch (e) { out.innerHTML = `<div class="note">${aiErr(e)}</div>`; }
    $("#gen") && ($("#gen").disabled = false);
  });
}

// ================= Ngữ pháp =================
let gramLv = null;
views.grammar = () => {
  gramLv = gramLv || S.level;
  V(`<h1>Ngữ pháp</h1><p class="mut">Đúng từ 3/4 câu là đạt chủ điểm. Đạt hết chủ điểm của level là một điều kiện thi lên level.</p>
  <div class="seg">${LV.map(l => `<button data-l="${l}" class="${l === gramLv ? "on" : ""}">${l}</button>`).join("")}</div>
  <div class="list">${GRAMMAR[gramLv].map((g, i) => { const b = S.gram[g.id]?.best; const tag = b == null ? `<span class="badge">Chưa học</span>` : b >= 3 ? `<span class="badge ok">Đạt ${b}/4</span>` : `<span class="badge red">${b}/4</span>`;
    return `<button class="item" style="text-align:left;color:var(--ink);font-weight:500;width:100%" data-g="${g.id}"><span class="num">${i + 1}</span><div class="grow"><b>${esc(g.t)}</b><div class="small mut">${esc(g.f)}</div></div>${tag}</button>`; }).join("")}</div>`);
  $$("[data-l]").forEach(b => on(b, "click", () => { gramLv = b.dataset.l; views.grammar(); }));
  $$("[data-g]").forEach(b => on(b, "click", () => lesson(GRAMMAR[gramLv].find(g => g.id === b.dataset.g))));
};
function lesson(g) {
  V(`<button class="sec" id="back" style="padding:8px 14px">${ic("back")} Chủ điểm</button>
  <div class="center" style="margin-top:18px">
    <div class="small mut" style="font-weight:600">${gramLv} · Ngữ pháp</div>
    <h1>${esc(g.t)}</h1><p>${esc(g.ex)}</p>
    <div class="formula">${esc(g.f)}</div>
    <div class="card eg"><h3>Ví dụ</h3>${g.eg.map(e => `<p>• ${esc(e)}</p>`).join("")}</div>
    <h2 style="margin-top:28px">Luyện tập</h2><div id="quiz"></div>
    <div class="card white" style="margin-top:22px"><h3>Luyện thêm với AI</h3><p class="small mut">5 câu mới cùng chủ điểm, có giải thích bằng tiếng Việt.</p><button class="sec" id="more">Tạo 5 câu mới</button><div id="more-out"></div></div>
  </div>`);
  on("#back", "click", () => views.grammar());
  runQuiz($("#quiz"), g.p, score => { const c = S.gram[g.id] || {}; c.best = Math.max(c.best ?? 0, score); c.date = today(); S.gram[g.id] = c; day().gram++; save(); });
  on("#more", "click", async () => {
    const out = $("#more-out");
    if (!hasAI()) { out.innerHTML = noKeyNote(); return; }
    out.innerHTML = `<p style="margin-top:12px"><span class="spin"></span>Đang tạo câu hỏi…</p>`;
    try { const qs = await genQuestions(`the grammar point "${g.t}" (${g.f})`, gramLv, 5); out.innerHTML = `<div id="q2" style="margin-top:14px"></div>`; runQuiz($("#q2"), qs, () => { day().gram++; save(); }); }
    catch (e) { out.innerHTML = `<div class="note" style="margin-top:12px">${aiErr(e)}</div>`; }
  });
}
async function genQuestions(what, lv, n) {
  const r = await ai(`You write English test questions for a Vietnamese learner at CEFR ${lv} preparing for IELTS. Write ${n} new multiple-choice gap-fill questions about ${what}. Each has 3 or 4 options and exactly one correct answer. JSON: {"questions":[{"q":"sentence with ___","o":["...","...","..."],"a":0,"why":"giải thích ngắn bằng tiếng Việt"}]}`);
  return (r?.questions || []).filter(q => q && q.q && Array.isArray(q.o) && q.o.length >= 2 && Number.isInteger(q.a) && q.a >= 0 && q.a < q.o.length).slice(0, n);
}
function runQuiz(box, qs, onDone) {
  let i = 0, score = 0;
  const draw = () => {
    if (i >= qs.length) {
      const good = score / qs.length >= 0.75;
      box.innerHTML = `<div class="card"><h3>Kết quả: ${score}/${qs.length}</h3><p class="mut">${good ? "Rất tốt, bạn đã nắm chủ điểm này." : "Đọc lại lý thuyết rồi thử lại để đạt từ 75%."}</p><button class="sec" id="again">Làm lại</button></div>`;
      onDone && onDone(score); on(box.querySelector("#again"), "click", () => { i = 0; score = 0; draw(); }); return;
    }
    const q = qs[i];
    box.innerHTML = `<div class="card"><div class="qhead"><span>Câu ${i + 1}/${qs.length}</span></div><div class="q">${esc(q.q)}</div>
      <div class="opts">${q.o.map((o, k) => `<button class="opt" data-k="${k}">${esc(o)}</button>`).join("")}</div><div class="fb"></div></div>`;
    box.querySelectorAll(".opt").forEach(b => on(b, "click", () => {
      const ok = +b.dataset.k === q.a; if (ok) score++;
      box.querySelectorAll(".opt").forEach(x => { x.disabled = true; x.style.opacity = 1; if (+x.dataset.k === q.a) x.classList.add("right"); });
      if (!ok) b.classList.add("wrong");
      box.querySelector(".fb").innerHTML = `<p style="margin-top:14px"><b style="color:${ok ? "var(--ok)" : "var(--bad)"}">${ok ? "Chính xác!" : "Chưa đúng."}</b> ${q.why ? esc(q.why) : ""}</p><button id="nx">${i + 1 < qs.length ? "Câu tiếp" : "Xem kết quả"}</button>`;
      on(box.querySelector("#nx"), "click", () => { i++; draw(); });
    }));
  };
  draw();
}

// ================= Luyện nói =================
let chat = { mode: null, msgs: [], fb: [], busy: false };
views.speak = () => {
  if (!chat.mode) {
    V(`<h1>Luyện nói</h1>
    <p class="mut">Trợ lý nói theo level ${S.level} của bạn, sửa lỗi sau mỗi câu và chấm band khi kết thúc. ${Rec ? "Bấm mic để nói." : "Dùng nút mic trên bàn phím điện thoại để nói thay vì gõ."}</p>
    ${hasAI() ? "" : noKeyNote() + "<br>"}
    <div class="modes">${SPEAK_MODES.map(m => `<button class="mode ${m.id === "p1" ? "main" : ""}" data-m="${m.id}" ${hasAI() ? "" : "disabled"}><b>${m.t}</b><span class="small ${m.id === "p1" ? "" : "mut"}">${m.d}</span></button>`).join("")}</div>
    ${S.speak.length ? `<div class="section-title"><h2>Phiên gần đây</h2></div><div class="list">${S.speak.slice(-6).reverse().map(s => `<div class="item"><div class="grow"><b>${esc(s.mode)}</b> <span class="small mut">· ${esc(s.date)}</span><div class="small mut">${esc(s.note || "")}</div></div><span class="badge red">Band ${esc(s.band)}</span></div>`).join("")}</div>` : ""}`);
    $$("[data-m]").forEach(b => on(b, "click", () => { chat = { mode: b.dataset.m, msgs: [], fb: [], busy: false }; views.speak(); aiTurn(); }));
    return;
  }
  const m = SPEAK_MODES.find(x => x.id === chat.mode);
  V(`<div class="chatwrap center" style="max-width:820px">
    <div class="chathead"><button class="iconbtn" id="quit" aria-label="Thoát">${ic("back")}</button><div class="grow"><b>${m.t}</b><div class="small mut">Level ${S.level}</div></div>
      ${synth ? `<label class="small" style="margin:0;display:flex;gap:8px;align-items:center;font-weight:600"><input type="checkbox" id="auto" style="width:20px;min-height:20px" ${SET.autoRead ? "checked" : ""}> Tự đọc</label>` : ""}
      <button class="sun" id="end" style="min-height:40px;padding:8px 14px;font-size:14px">Chấm điểm</button></div>
    <div class="chat" id="chat"></div>
    <div class="composer">
      ${Rec ? `<button class="iconbtn" id="mic" aria-label="Nói">${ic("mic")}</button>` : ""}
      <textarea id="say-in" rows="1" placeholder="Trả lời bằng tiếng Anh…"></textarea>
      <button class="iconbtn send" id="send" aria-label="Gửi">${ic("send")}</button>
    </div></div>`);
  drawChat();
  on("#auto", "change", e => { SET.autoRead = e.target.checked; saveSet(); });
  on("#send", "click", send);
  on("#say-in", "keydown", e => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); send(); } });
  on("#quit", "click", () => { stopSpeech(); chat.mode = null; views.speak(); });
  on("#end", "click", endSession);
  on("#mic", "click", toggleMic);
};
function drawChat(extra) {
  const box = $("#chat"); if (!box) return;
  box.innerHTML = chat.msgs.map((m, i) => {
    if (m.role === "user") return `<div class="msg me">${esc(m.content)}</div>`;
    const f = chat.fb[i];
    const fixes = f && (f.corrections?.length || f.tip) ? `<div class="fix">${(f.corrections || []).map(c => `<div><s>${esc(c.original)}</s> → <ins>${esc(c.better)}</ins> <span class="mut">${esc(c.note || "")}</span></div>`).join("")}${f.tip ? `<div class="mut">Mẹo: ${esc(f.tip)}</div>` : ""}</div>` : "";
    return `<div class="msg ai">${esc(m.content)}${synth ? `<br><button class="sayb" data-i="${i}">${ic("speaker")} Nghe</button>` : ""}${fixes}</div>`;
  }).join("") + (chat.busy ? `<div class="msg ai"><span class="spin"></span>Đang trả lời…</div>` : "") + (extra || "");
  box.querySelectorAll(".sayb").forEach(b => on(b, "click", () => say(chat.msgs[+b.dataset.i].content)));
  box.scrollTop = box.scrollHeight;
}
function modeBrief(mode, lv) {
  const base = `You are a friendly English speaking coach for a Vietnamese learner at CEFR ${lv} (${lvInfo(lv).band}) whose goal is IELTS 7.0. Use vocabulary and sentences suited to ${lv}, slightly above it to stretch them. Keep each turn short (1-3 sentences, max 60 words) and end with one question.`;
  const modes = {
    chat: "Have a natural casual conversation. Start by greeting them and asking about their day or interests.",
    p1: "Act as an IELTS examiner for Speaking Part 1. Ask one short question at a time on familiar topics (home, work or study, hobbies, daily routine), 2-3 questions per topic. Start by introducing yourself and asking their name.",
    p2: "Act as an IELTS examiner for Speaking Part 2. First give a cue card: a topic, 'You should say:' and 3-4 bullet points; tell them to prepare 1 minute and speak 1-2 minutes. After their long turn, ask 1-2 rounding-off questions, then offer a new cue card.",
    p3: "Act as an IELTS examiner for Speaking Part 3. Ask abstract discussion questions on a social topic (education, technology, environment, cities, work). Follow up, ask them to justify, compare and speculate.",
    role: "Run a realistic role-play. Propose a scenario suited to their level (ordering food, job interview, asking directions, seeing a doctor, hotel complaint) and play the other person."
  };
  return base + " " + modes[mode];
}
const merge = arr => { const out = []; arr.forEach(m => { const l = out[out.length - 1]; if (l && l.role === m.role) l.content += "\n\n" + m.content; else out.push({ role: m.role, content: m.content }); }); return out; };
async function aiTurn() {
  chat.busy = true; drawChat();
  const hasUser = chat.msgs.some(m => m.role === "user");
  const instr = modeBrief(chat.mode, S.level) + `\n\nJSON: {"reply":"your next turn in English","corrections":[{"original":"exact wrong phrase from the learner's LAST message","better":"corrected natural phrase","note":"giải thích ngắn bằng tiếng Việt"}],"tip":"one short tip in Vietnamese to sound more natural or score higher, or empty"}. At most 3 corrections, only real errors or clearly unnatural wording in the learner's last message; empty if none or no learner message yet.\n\n(Start the session now.)`;
  const input = merge([{ role: "user", content: instr }].concat(chat.msgs.map(m => ({ role: m.role, content: m.content }))));
  if (input[input.length - 1].role !== "user") input.push({ role: "user", content: "(continue)" });
  try {
    const r = await ai(input, "low");
    const reply = String(r?.reply || "").trim() || "Could you say that again?";
    chat.msgs.push({ role: "assistant", content: reply });
    chat.fb[chat.msgs.length - 1] = { corrections: Array.isArray(r?.corrections) ? r.corrections.slice(0, 3) : [], tip: hasUser ? String(r?.tip || "") : "" };
    chat.busy = false; drawChat();
    if (SET.autoRead) say(reply);
  } catch (e) { chat.busy = false; drawChat(`<div class="note">${aiErr(e)}</div>`); }
}
function send() {
  const ta = $("#say-in"); const t = ta.value.trim();
  if (!t || chat.busy) return;
  if (micOn && rec) rec.stop();
  ta.value = ""; micBase = ""; chat.msgs.push({ role: "user", content: t }); aiTurn();
}
async function endSession() {
  if (chat.msgs.filter(m => m.role === "user").length < 2) { drawChat(`<div class="note">Trả lời ít nhất 2 lượt để trợ lý có đủ dữ liệu chấm điểm.</div>`); return; }
  stopSpeech(); drawChat(`<div class="msg ai"><span class="spin"></span>Đang chấm điểm…</div>`);
  const transcript = chat.msgs.map(m => (m.role === "user" ? "LEARNER: " : "COACH: ") + m.content).join("\n");
  try {
    const r = await ai(`You are a certified IELTS Speaking examiner. Assess the LEARNER in this practice transcript (typed or dictated, so pronunciation cannot be judged). Learner is CEFR ${S.level}, targeting IELTS 7.0.\n\n${transcript}\n\nJSON: {"band":6.0,"fluency":6.0,"lexical":6.0,"grammar":6.0,"strengths":["tiếng Việt"],"improve":["tiếng Việt, cụ thể, có ví dụ sửa"],"phrases":["3-5 useful English phrases to use next time"],"summary":"1-2 câu nhận xét chung bằng tiếng Việt"}. Bands in 0.5 steps.`, "medium");
    const band = Number(r?.band) || 0;
    S.speak.push({ date: today(), mode: SPEAK_MODES.find(x => x.id === chat.mode).t, band, note: String(r?.summary || "").slice(0, 200) });
    if (S.speak.length > 60) S.speak = S.speak.slice(-60);
    day().speak++; save();
    const li = a => (Array.isArray(a) ? a : []).map(x => `<li>${esc(x)}</li>`).join("");
    drawChat(`<div class="card white" style="margin-top:6px"><div class="small mut" style="font-weight:600">Kết quả phiên luyện nói</div><h2>Band ước tính ${esc(band)}</h2><p>${esc(r?.summary || "")}</p>
      <div class="score"><div><div class="small mut">Fluency</div><b>${esc(r?.fluency ?? "–")}</b></div><div><div class="small mut">Lexical</div><b>${esc(r?.lexical ?? "–")}</b></div><div><div class="small mut">Grammar</div><b>${esc(r?.grammar ?? "–")}</b></div></div>
      <h3>Điểm mạnh</h3><ul>${li(r?.strengths)}</ul><h3>Cần cải thiện</h3><ul>${li(r?.improve)}</ul><h3>Cụm từ nên dùng</h3><ul>${li(r?.phrases)}</ul>
      <p class="small mut">Phát âm chưa được chấm vì trợ lý chỉ nhận chữ.</p></div>`);
  } catch (e) { drawChat(`<div class="note">${aiErr(e)}</div>`); }
}

// ================= Thi lên level =================
const WRITING = {
  A1: "Write 50-70 words about your family and your daily routine.",
  A2: "Write 70-100 words about your last holiday: where you went, what you did and how you felt.",
  B1: "Write 120-150 words: Some people prefer to live in a big city, others in the countryside. Which do you prefer and why?",
  B2: "IELTS Task 2 style (180-220 words): Many people believe that social media does more harm than good. To what extent do you agree or disagree?",
  C1: "IELTS Task 2 (250+ words): Some argue that governments should invest in public transport rather than building new roads. Discuss both views and give your own opinion."
};
views.exam = () => {
  const lv = S.level, st = levelStats(lv), ok = canUnlockExam(lv), next = LV[LV.indexOf(lv) + 1];
  const hist = S.exams.filter(e => e.lv === lv);
  const row = (done, t, s) => `<div class="task"><span class="tick ${done ? "on" : ""}">${done ? ic("check") : ""}</span><div class="grow"><b>${t}</b><div class="small mut">${s}</div></div></div>`;
  V(`<div class="center">
    <h1>Thi lên level</h1>
    <p class="mut">${S.goalReached ? "Bạn đã qua bài thi C1. Có thể thi lại bất cứ lúc nào để kiểm tra phong độ." : `${lv} → ${next || "mục tiêu 7.0"}`}. Bài thi có 20 câu trắc nghiệm (10 ngữ pháp, 10 từ vựng) và 1 bài viết do AI chấm. Đạt khi trắc nghiệm từ 15/20 và bài viết từ 60/100.</p>
    <div class="card white"><h3>Điều kiện mở bài thi</h3>
      ${row(st.vocabPct >= 0.7, `Nhớ 70% từ vựng ${lv}`, `${st.baseLearned}/${Math.ceil(st.base * 0.7)} từ`)}
      ${row(st.gDone === st.gTotal, `Đạt toàn bộ ngữ pháp ${lv}`, `${st.gDone}/${st.gTotal} chủ điểm`)}
      <div class="btns"><button class="red" id="go" ${ok ? "" : "disabled"}>Bắt đầu thi</button>${ok ? "" : `<button class="ghost" id="force">Thi thử luôn</button>`}</div>
      ${ok ? "" : `<p class="small mut" style="margin-top:10px">Thi thử vẫn được chấm và lên level nếu đạt.</p>`}
      ${hasAI() ? "" : `<p class="small mut" style="margin-top:10px">Chưa có API key nên bài thi chỉ gồm phần trắc nghiệm.</p>`}
    </div>
    ${hist.length ? `<div class="section-title"><h2>Lịch sử thi ${lv}</h2></div><div class="list">${hist.slice(-5).reverse().map(e => `<div class="item"><div class="grow"><b>${esc(e.date)}</b><div class="small mut">Trắc nghiệm ${e.mcq}/20 · Bài viết ${e.writing ?? "không chấm"}</div></div><span class="badge ${e.pass ? "ok" : "red"}">${e.pass ? "Đạt" : "Chưa đạt"}</span></div>`).join("")}</div>` : ""}
  </div>`);
  on("#go", "click", startExam); on("#force", "click", startExam);
};
async function startExam() {
  const lv = S.level;
  V(`<div class="center"><p><span class="spin"></span>Đang chuẩn bị đề thi ${lv}…</p></div>`);
  let gq = [];
  if (hasAI()) { try { gq = await genQuestions(`a mix of these grammar points: ${GRAMMAR[lv].map(g => g.t).join("; ")}`, lv, 10); } catch (e) {} }
  if (gq.length < 10) gq = gq.concat(shuffle(GRAMMAR[lv].flatMap(g => g.p))).slice(0, 10);
  const pool = words(lv);
  const vq = shuffle(VOCAB[lv]).slice(0, 10).map(w => { const o = shuffle([w[2], ...shuffle(pool.filter(x => x[2] !== w[2])).slice(0, 3).map(x => x[2])]); return { q: `"${w[0]}" (${w[1]}) nghĩa là:`, o, a: o.indexOf(w[2]) }; });
  const qs = shuffle(gq).concat(vq);
  let i = 0, score = 0;
  const draw = () => {
    if (i >= qs.length) return writing(score);
    const q = qs[i];
    V(`<div class="center"><div class="qhead"><span>Bài thi ${lv} · Trắc nghiệm</span><span>${i + 1}/${qs.length}</span></div><div class="bar" style="margin-bottom:24px"><i style="width:${i / qs.length * 100}%"></i></div><div class="q">${esc(q.q)}</div><div class="opts">${q.o.map((o, k) => `<button class="opt" data-k="${k}">${esc(o)}</button>`).join("")}</div></div>`);
    $$(".opt").forEach(b => on(b, "click", () => { if (+b.dataset.k === q.a) score++; i++; draw(); }));
  };
  draw();
}
function writing(mcq) {
  const lv = S.level;
  if (!hasAI()) return examResult(mcq, null, null);
  V(`<div class="center"><div class="qhead"><span>Bài thi ${lv} · Viết</span><span>Trắc nghiệm ${mcq}/20</span></div>
    <div class="card"><b>Đề bài</b><p style="margin:6px 0 0">${esc(WRITING[lv])}</p></div>
    <textarea id="essay" style="margin-top:12px;min-height:260px" placeholder="Viết bài bằng tiếng Anh…"></textarea>
    <div class="small mut" id="wc">0 từ</div>
    <div class="btns"><button class="red" id="submit">Nộp bài</button><button class="ghost" id="skip">Bỏ qua phần viết</button></div><div id="wout"></div></div>`);
  const draft = "ielts70-essay-" + lv;
  try { $("#essay").value = localStorage.getItem(draft) || ""; $("#wc").textContent = wc($("#essay").value) + " từ"; } catch (e) {}
  on("#essay", "input", e => { $("#wc").textContent = wc(e.target.value) + " từ"; try { localStorage.setItem(draft, e.target.value); } catch (x) {} });
  on("#skip", "click", () => examResult(mcq, 0, { feedback: "Bạn đã bỏ qua phần viết." }));
  on("#submit", "click", async () => {
    const text = $("#essay").value.trim();
    if (wc(text) < 30) { $("#wout").innerHTML = `<div class="note" style="margin-top:10px">Bài viết quá ngắn, hãy viết ít nhất 30 từ.</div>`; return; }
    $("#submit").disabled = true; $("#wout").innerHTML = `<p style="margin-top:12px"><span class="spin"></span>AI đang chấm bài…</p>`;
    try {
      const r = await ai(`You are a strict IELTS writing examiner. Grade this essay by a Vietnamese learner taking a CEFR ${lv} level-up exam.\nTask: ${WRITING[lv]}\nEssay:\n"""${text}"""\nScore 0-100 for how well it meets the ${lv} standard (60 = solid ${lv} pass; consider task response, coherence, vocabulary, grammar accuracy and range, length). Also estimate an IELTS writing band. JSON: {"score":0,"band":0,"feedback":"nhận xét 2-3 câu bằng tiếng Việt","errors":[{"original":"...","better":"...","note":"tiếng Việt"}]} with at most 5 errors.`, "medium");
      try { localStorage.removeItem(draft); } catch (x) {}
      examResult(mcq, Math.round(Number(r?.score) || 0), r);
    } catch (e) { $("#submit").disabled = false; $("#wout").innerHTML = `<div class="note" style="margin-top:10px">${aiErr(e)}</div>`; }
  });
}
function examResult(mcq, wScore, r) {
  const lv = S.level, i = LV.indexOf(lv);
  const pass = mcq >= 15 && (wScore == null || wScore >= 60);
  S.exams.push({ lv, date: today(), mcq, writing: wScore, pass });
  let msg;
  if (pass) {
    if (i < 4) { S.level = LV[i + 1]; msg = `Chúc mừng! Bạn đã lên level ${S.level}: ${lvInfo(S.level).vi} (${lvInfo(S.level).band}).`; }
    else { S.goalReached = true; msg = "Chúc mừng! Bạn đã vượt bài thi C1, tương đương IELTS 7.0. Tiếp tục luyện Speaking Part 2, 3 và Writing Task 2 để giữ phong độ."; }
  } else msg = `Chưa đạt lần này. Cần trắc nghiệm từ 15/20${wScore == null ? "" : " và bài viết từ 60/100"}. Ôn lại phần yếu và thi lại bất cứ lúc nào.`;
  save();
  V(`<div class="center">
    <section class="hero" style="grid-template-columns:minmax(0,1fr);${pass ? "" : "background:var(--teal)"}"><div><div class="kicker">Kết quả thi ${lv}</div><h1>${pass ? "Đạt rồi!" : "Chưa đạt"}</h1><p style="margin:0">${esc(msg)}</p></div></section>
    <div class="score"><div><div class="small mut">Trắc nghiệm</div><b>${mcq}/20</b></div><div><div class="small mut">Bài viết</div><b>${wScore == null ? "–" : wScore + "/100"}</b></div>${r?.band ? `<div><div class="small mut">Band viết ước tính</div><b>${esc(r.band)}</b></div>` : ""}</div>
    ${r?.feedback ? `<div class="card"><p>${esc(r.feedback)}</p>${(Array.isArray(r.errors) ? r.errors : []).map(c => `<div class="fix"><div><s>${esc(c.original)}</s> → <ins>${esc(c.better)}</ins> <span class="mut">${esc(c.note || "")}</span></div></div>`).join("")}</div>` : ""}
    <div class="btns"><button class="red" data-go="home">Về lộ trình</button></div></div>`);
  bindGo();
}

// ================= Cài đặt =================
views.settings = () => {
  V(`<div class="center">
    <h1>Cài đặt</h1>
    <div class="card white">
      <h3>Trợ lý AI (Claude)</h3>
      <p class="small mut">Luyện nói, chấm bài viết, tạo từ và câu hỏi mới cần API key Claude của riêng bạn. Lấy key tại <a href="https://console.anthropic.com/settings/keys" target="_blank" rel="noopener">console.anthropic.com</a> (cần nạp tiền, tính phí theo mức dùng). Key chỉ lưu trên thiết bị này và chỉ gửi tới máy chủ của Anthropic.</p>
      <label for="key">API key</label>
      <div class="row"><input id="key" type="password" autocomplete="off" placeholder="sk-ant-…" value="${esc(SET.apiKey)}" class="grow"><button class="sec" id="showKey" style="flex:none">Hiện</button></div>
      <label for="model">Model</label>
      <select id="model">${MODELS.map(m => `<option value="${m.id}" ${m.id === SET.model ? "selected" : ""}>${m.t} · ${m.d}</option>`).join("")}</select>
      <div class="btns"><button class="red" id="saveKey">Lưu</button><button class="ghost" id="testKey">Kiểm tra key</button></div><div id="keyOut" style="margin-top:10px"></div>
    </div>
    <div class="card white" style="margin-top:14px">
      <h3>Học tập</h3>
      <label for="npd">Số từ mới mỗi ngày</label>
      <select id="npd">${[5, 10, 15, 20, 30].map(n => `<option ${n === SET.newPerDay ? "selected" : ""}>${n}</option>`).join("")}</select>
      ${synth ? `<label for="voice">Giọng đọc tiếng Anh</label><select id="voice"><option value="">Tự chọn (ưu tiên giọng Anh)</option>${voices.map(v => `<option ${v.name === SET.voice ? "selected" : ""} value="${esc(v.name)}">${esc(v.name)} · ${esc(v.lang)}</option>`).join("")}</select>
      <label for="rate">Tốc độ đọc: <span id="rateV">${SET.rate}</span>×</label><input id="rate" type="range" min="0.6" max="1.4" step="0.1" value="${SET.rate}" style="padding:0;border:0;min-height:30px">
      <div class="btns"><button class="sec" id="tryVoice">${ic("speaker")} Nghe thử</button></div>` : `<p class="small mut">Trình duyệt này không hỗ trợ đọc to.</p>`}
    </div>
    <div class="card white" style="margin-top:14px">
      <h3>Dữ liệu</h3>
      <p class="small mut">Tiến độ học lưu trên thiết bị này. Để chuyển sang máy khác, tải file sao lưu rồi mở trên máy kia và khôi phục. File sao lưu không chứa API key.</p>
      <div class="btns"><button class="sec" id="exp">Tải file sao lưu</button><button class="sec" id="impB">Khôi phục từ file</button><input type="file" id="imp" accept="application/json,.json" class="hide"></div>
      <div class="btns"><button class="ghost" id="test2" data-go="test">Làm lại bài test trình độ</button><button class="ghost" id="reset" style="color:var(--bad)">Xóa toàn bộ tiến độ</button></div>
      <div id="dataOut" style="margin-top:10px"></div>
    </div>
    <p class="small mut" style="margin-top:18px">Cài lên điện thoại: iPhone mở bằng Safari, bấm Chia sẻ rồi chọn "Thêm vào MH chính". Android mở bằng Chrome, bấm menu ⋮ rồi chọn "Cài đặt ứng dụng".</p>
  </div>`);
  bindGo();
  on("#showKey", "click", () => { const k = $("#key"); k.type = k.type === "password" ? "text" : "password"; $("#showKey").textContent = k.type === "password" ? "Hiện" : "Ẩn"; });
  const store = () => { SET.apiKey = $("#key").value.trim(); SET.model = $("#model").value; saveSet(); };
  on("#saveKey", "click", () => { store(); $("#keyOut").innerHTML = `<span class="badge ok">Đã lưu</span>`; });
  on("#testKey", "click", async () => {
    store(); $("#keyOut").innerHTML = `<span class="spin"></span>Đang kiểm tra…`;
    try { const r = await ai(`Reply with JSON {"ok":true,"hello":"a 5-word friendly English greeting"}`); $("#keyOut").innerHTML = `<span class="badge ok">Key hoạt động</span> <span class="small mut">${esc(r?.hello || "")}</span>`; }
    catch (e) { $("#keyOut").innerHTML = `<div class="note">${aiErr(e)}</div>`; }
  });
  on("#npd", "change", e => { SET.newPerDay = +e.target.value; saveSet(); });
  on("#voice", "change", e => { SET.voice = e.target.value; saveSet(); });
  on("#rate", "input", e => { SET.rate = +e.target.value; $("#rateV").textContent = SET.rate; saveSet(); });
  on("#tryVoice", "click", () => say("Hello! Let's practise English together. Your goal is IELTS seven point zero."));
  on("#exp", "click", () => {
    const blob = new Blob([JSON.stringify({ app: "ielts70", exported: new Date().toISOString(), state: S }, null, 1)], { type: "application/json" });
    const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = "lo-trinh-7.0-sao-luu-" + today() + ".json"; document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 4000);
  });
  on("#impB", "click", () => $("#imp").click());
  on("#imp", "change", async e => {
    const f = e.target.files[0]; if (!f) return;
    try {
      const data = JSON.parse(await f.text()); const st = data.state || data;
      if (!st || typeof st !== "object" || !("srs" in st)) throw 0;
      S = Object.assign(blank(), st); save();
      $("#dataOut").innerHTML = `<span class="badge ok">Đã khôi phục tiến độ</span>`;
    } catch (x) { $("#dataOut").innerHTML = `<div class="note">File không đúng định dạng sao lưu của app.</div>`; }
  });
  let armed = false;
  on("#reset", "click", () => {
    if (!armed) { armed = true; $("#reset").textContent = "Bấm lần nữa để xóa hẳn"; return; }
    S = blank(); save(); go("welcome");
  });
};

render();
}
