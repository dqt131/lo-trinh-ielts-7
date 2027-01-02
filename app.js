{
// ================= Tiện ích =================
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const esc = v => String(v ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const LV = LEVELS.map(l => l.id);
const lvInfo = id => LEVELS.find(l => l.id === id);
const POS = { n: "danh từ", v: "động từ", adj: "tính từ", adv: "trạng từ", prep: "giới từ", conj: "liên từ", phr: "cụm từ", "phr v": "cụm động từ" };
const pos = p => POS[p] || String(p).split("/").map(x => POS[x] || x).join(", ");
const dmy = d => String(d).split("-").reverse().join("/");
const nm = id => lvInfo(id)?.name || id;
const TOP = LV.length - 1;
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
  next: '<path d="M9 6l6 6-6 6"/>',
  ear: '<path d="M4 14v-2a8 8 0 0 1 16 0v2"/><rect x="3" y="14" width="5" height="7" rx="2"/><rect x="16" y="14" width="5" height="7" rx="2"/>',
  spark: '<path d="M12 3l2 6 6 2-6 2-2 6-2-6-6-2 6-2z"/><path d="M19 3v4M17 5h4"/>',
  clock: '<circle cx="12" cy="13" r="8"/><path d="M12 9v4l3 2M9 2h6"/>',
  fix: '<path d="M4 12a8 8 0 0 1 14-5l2 2"/><path d="M20 4v5h-5"/><path d="M20 12a8 8 0 0 1-14 5l-2-2"/><path d="M4 20v-5h5"/>',
  close: '<path d="M6 6l12 12M18 6 6 18"/>',
  lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
  heart: '<path d="M12 20.5C5 15.5 3 12 3 8.700a4.700 4.700 0 0 1 9-2 4.700 4.700 0 0 1 9 2c0 3.300-2 6.800-9 11.800z"/>',
  bolt: '<path d="M13 2 5 13.500h6L10 22l9-12h-6.500z"/>',
  user: '<circle cx="12" cy="8" r="4.500"/><path d="M4 21c.8-4.500 4-6.500 8-6.500s7.200 2 8 6.500"/>',
  stop: '<rect x="6" y="6" width="12" height="12" rx="2"/>'
};
const ic = n => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${ICON[n]}</svg>`;

// ================= Lưu dữ liệu trên máy =================
const KEY = "ielts70-state-v1", SKEY = "ielts70-settings-v1";
const blank = () => ({ v: 1, level: null, placement: null, srs: {}, custom: {}, gram: {}, exams: [], days: {}, speak: [], goalReached: false, path: {}, miss: [], recent: [], best: {}, hearts: { n: 5, t: Date.now() }, updated: 0 });
const defSettings = () => ({ apiKey: "", model: "claude-opus-5-5", newPerDay: 10, voice: "", rate: 1, autoRead: true, goal: 30, hearts: true, sound: true });
let S = blank(), SET = defSettings();
try { const r = localStorage.getItem(KEY); if (r) S = Object.assign(blank(), JSON.parse(r)); } catch (e) {}
try { const r = localStorage.getItem(SKEY); if (r) SET = Object.assign(defSettings(), JSON.parse(r)); } catch (e) {}
function save() { S.updated = Date.now(); try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} }
function saveSet() { try { localStorage.setItem(SKEY, JSON.stringify(SET)); } catch (e) {} }
try { navigator.storage?.persist?.(); } catch (e) {}

function day() { const k = today(); if (!S.days[k]) S.days[k] = { words: 0, rev: 0, gram: 0, speak: 0 }; return S.days[k]; }
function streak() {
  const active = k => { const x = S.days[k]; return x && (x.words + x.rev + x.gram + x.speak + (x.xp || 0)) > 0; };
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
function say(text, rate) {
  if (!synth) return;
  synth.cancel();
  const u = new SpeechSynthesisUtterance(String(text));
  const v = pickVoice(); if (v) { u.voice = v; u.lang = v.lang; } else u.lang = "en-GB";
  u.rate = rate || SET.rate || 1;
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
const words = lv => (VOCAB[lv] || []).concat(EXTRA[lv] || [], S.custom[lv] || []);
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
const NAV = [["home", "home", "Lộ trình"], ["practice", "bolt", "Luyện tập"], ["speak", "mic", "Luyện nói"], ["exam", "trophy", "Thi bậc"], ["me", "user", "Hồ sơ"]];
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
  $$("[data-r]").forEach(a => a.classList.toggle("on", a.dataset.r === (["vocab", "grammar"].includes(route) ? "practice" : route)));
  $("#pillLv").textContent = S.level ? (S.goalReached ? "Đạt 7.0" : nm(S.level)) : "Chưa xếp bậc";
  $("#pillStreak").innerHTML = ic("flame") + streak();
  const hp = $("#pillHeart"); hp.hidden = !SET.hearts || !S.level; if (!hp.hidden) hp.innerHTML = ic("heart") + hearts();
  stopSpeech(); if (micOn && rec) rec.stop();
  document.documentElement.dataset.lv = S.level || "A1";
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

// ================= Chào mừng =================
views.welcome = () => {
  V(`<section class="hero">
    <div>
      <div class="kicker">App học tiếng Anh của riêng bạn</div>
      <h1>Leo từng bậc tới IELTS 7.0</h1>
      <p>Làm bài test ${PLACEMENT.length} câu, khoảng 12 phút. App xếp bạn vào 1 trong 6 bậc từ Beginner đến Advanced, rồi mọi bài từ vựng, ngữ pháp, luyện nói và bài thi đều theo đúng bậc đó.</p>
      <div class="btns"><button class="sun" id="start">Làm bài test đầu vào</button><button class="ghost" style="color:#fff;box-shadow:inset 0 0 0 2px rgba(255,255,255,.4)" id="manual">Tự chọn bậc</button></div>
      <div id="pick" class="hide" style="margin-top:14px"><select id="lvSel" style="background:#fff;color:#14181d">${LEVELS.map(l => `<option value="${l.id}">${l.name} · ${l.vi} (${l.id}, ${l.band})</option>`).join("")}</select><div class="btns"><button class="sun" id="pickOk">Bắt đầu ở bậc này</button></div></div>
    </div>
    <div class="art">${ART.scene("A1")}${ART.body("mung", "A1", 190)}</div>
  </section>
  <div class="grid" style="margin-top:18px">
    ${[["cards", "Từ vựng IELTS", "288 từ chia theo bậc, ôn lại đúng lúc sắp quên."], ["book", "30 chủ điểm ngữ pháp", "Lý thuyết ngắn bằng tiếng Việt, công thức, ví dụ và bài luyện."], ["mic", "Trợ lý luyện nói", "Thi thử Speaking Part 1, 2, 3, sửa lỗi từng câu, chấm band."], ["trophy", "Thi lên bậc", "Trắc nghiệm và bài viết do AI chấm. Đạt thì lên bậc."]].map(([i, t, d]) => `<div class="card"><div style="color:var(--red)">${ic(i)}</div><h3 style="margin-top:10px">${t}</h3><p class="small mut" style="margin:0">${d}</p></div>`).join("")}
  </div>`);
  on("#start", "click", () => go("test"));
  on("#manual", "click", () => $("#pick").classList.remove("hide"));
  on("#pickOk", "click", () => { S.level = $("#lvSel").value; save(); go("home"); });
};

// ================= Nhân vật: bạn nghé Mộc =================
function nghe(mood = "vui", size = 96) {
  const eye = mood === "buon" ? '<path d="M41 56q4-4 8 0M71 56q4-4 8 0" stroke="#1d2733" stroke-width="3.5" fill="none" stroke-linecap="round"/>'
    : mood === "mung" ? '<path d="M40 57q5-7 10 0M70 57q5-7 10 0" stroke="#1d2733" stroke-width="4" fill="none" stroke-linecap="round"/>'
    : '<ellipse cx="45" cy="55" rx="4.5" ry="5.5" fill="#1d2733"/><ellipse cx="75" cy="55" rx="4.5" ry="5.5" fill="#1d2733"/><circle cx="46.5" cy="53" r="1.6" fill="#fff"/><circle cx="76.5" cy="53" r="1.6" fill="#fff"/>';
  const mouth = mood === "buon" ? '<path d="M53 88q7-5 14 0" />' : mood === "mung" ? '<path d="M51 83q9 11 18 0z" fill="#8c2a35"/>' : '<path d="M52 84q8 6 16 0"/>';
  return `<svg class="nghe" width="${size}" height="${size}" viewBox="0 0 120 120" aria-hidden="true">
    <path d="M33 30C14 30 7 17 13 5c3 11 12 14 26 15zM87 30c19 0 26-13 20-25-3 11-12 14-26 15z" fill="#f3dfb4"/>
    <path d="M28 42C14 36 6 42 4 50c10 6 19 4 26 0zM92 42c14-6 22 0 24 8-10 6-19 4-26 0z" fill="#56697c"/>
    <path d="M60 16c24 0 35 15 34 36-1 27-12 48-34 48S27 79 26 52c-1-21 10-36 34-36z" fill="#6d8296"/>
    <path d="M48 17q6 12 3 18 8-3 9-12 3 9 11 11-4-8 1-17-12-6-24 0z" fill="#3c4b5a"/>
    ${eye}<ellipse cx="60" cy="81" rx="23" ry="17" fill="#c9d3dc"/><circle cx="52" cy="75" r="2.6" fill="#56697c"/><circle cx="68" cy="75" r="2.6" fill="#56697c"/>
    <g stroke="#1d2733" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round">${mouth}</g>
    <path d="M35 97q25 12 50 0l3 11q-28 12-56 0z" fill="#e5383b"/><path d="M74 105l12 13-16-2z" fill="#c22a2e"/></svg>`;
}

// ================= Dữ liệu trò chơi (thêm vào tiến độ cũ, không xóa gì) =================
const HMAX = 5, HMIN = 20;
function hearts() {
  if (!SET.hearts) return Infinity;
  const h = S.hearts, add = Math.floor((Date.now() - h.t) / (HMIN * 60000));
  if (h.n >= HMAX) h.t = Date.now(); else if (add > 0) { h.n = Math.min(HMAX, h.n + add); h.t += add * HMIN * 60000; }
  return h.n;
}
const totalXP = () => Object.values(S.days).reduce((a, d) => a + (d.xp || 0), 0);
const allWords = lv => words(lv);
const CH = { A1: ["Chân ruộng", "Bờ mương", "Lối đất đỏ", "Cầu tre", "Cổng làng"], A2: ["Bến đò", "Chợ sớm", "Vườn chè", "Dốc gió", "Quán nước"], "A2+": ["Ngõ hoa đào", "Hiên nhà gỗ", "Chợ phiên", "Dốc hoa", "Sân đình"], B1: ["Rừng thông", "Suối đá", "Nương ngô", "Đèo mây", "Bản nhỏ"], B2: ["Vách núi", "Thác bạc", "Đồi sim", "Hang gió", "Trạm dừng"], C1: ["Sống lưng rồng", "Biển mây", "Mỏm đá", "Cột mốc", "Đỉnh 7.0"] };
const STEPS = [["w0", "Từ mới", "cards"], ["g", "Ngữ pháp", "book"], ["w1", "Từ mới tiếp theo", "cards"], ["s", "Nghe, dịch, đối đáp", "speaker"], ["x", "Chốt chặng", "trophy"]];
const unitWords = (lv, u) => VOCAB[lv].concat(EXTRA[lv]).filter((_, i) => i % 5 === u);
const nid = (lv, u, k) => lv + "-" + u + "-" + k;
const nodeDone = (lv, u, k) => {
  if (S.path[nid(lv, u, k)] || S.path[nid(lv, u, "x")]) return true;
  // Nhận lại tiến độ từ bản cũ
  if (k === "g") return (S.gram[GRAMMAR[lv][u].id]?.best || 0) >= 3;
  if (k[0] === "w") { const ws = unitWords(lv, u), h = Math.ceil(ws.length / 2); return (k === "w0" ? ws.slice(0, h) : ws.slice(h)).every(w => S.srs[wkey(lv, w)]?.box >= 2); }
  return false;
};
const curNode = lv => { for (let u = 0; u < 5; u++) for (const [k] of STEPS) if (!nodeDone(lv, u, k)) return [u, k]; return [4, "x"]; };

// ================= Nhiệm vụ trong ngày =================
const QUESTS = [
  ["xp", 40, "Kiếm 40 XP"], ["xp", 70, "Kiếm 70 XP"], ["les", 2, "Hoàn thành 2 bài"], ["les", 3, "Hoàn thành 3 bài"], ["combo", 8, "Đúng liên tiếp 8 câu"],
  ["combo", 12, "Đúng liên tiếp 12 câu"], ["clean", 1, "Xong 1 bài không sai câu nào"], ["ear", 6, "Nghe đúng 6 câu", 1], ["fixd", 4, "Sửa 4 lỗi cũ", 2], ["words", 8, "Học 8 từ mới"]
];
function quests() {
  const seed = [...today()].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7), d = day(), out = [];
  const bag = QUESTS.map((q, i) => [Math.imul(seed ^ (i * 2654435761), 1597334677) >>> 0, q]).sort((a, b) => a[0] - b[0]).map(x => x[1]);
  for (const q of bag) { if (out.length === 3) break; if (q[3] === 1 && !env().audio) continue; if (q[3] === 2 && S.miss.length < 4 && !d.fixd) continue; if (!out.some(x => x[0] === q[0])) out.push(q); }
  return out.map(q => ({ t: q[2], n: Math.min(q[1], d[q[0]] || 0), max: q[1] }));
}

// ================= Âm thanh tự tổng hợp =================
let ac = null;
function tone(ok) {
  if (!SET.sound) return;
  try {
    ac = ac || new (window.AudioContext || window.webkitAudioContext)();
    (ok === "end" ? [392, 440, 587, 659] : ok ? [440, 659] : [233, 196]).forEach((f, i) => {
      const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime + i * .1;
      o.type = "triangle"; o.frequency.value = f; g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(.16, t + .015); g.gain.exponentialRampToValueAtTime(.0001, t + .3);
      o.connect(g).connect(ac.destination); o.start(t); o.stop(t + .32);
    });
  } catch (e) {}
}
let muteUntil = 0, noMicUntil = 0;
const env = lv => ({ words: lv ? allWords(lv) : [], audio: !!synth && voices.length > 0 && Date.now() > muteUntil, mic: !!Rec && Date.now() > noMicUntil });

// ================= Soạn bài: mỗi lượt một bộ câu khác =================
const PROD = ["type", "spell", "cloze", "order", "dictate", "speak"], RECO = ["en2vi", "vi2en", "hear", "judge", "cloze"];
function seenSet() { return new Set(S.recent); }
const tagW = (q, lv, w) => q && Object.assign(q, { tgt: { k: "w", lv, id: w[0] } });
const tagG = (q, lv, id) => q && Object.assign(q, { tgt: { k: "g", lv, id } });
const mkW = (lv, w, only, seen) => tagW(GEN.word(w, env(lv), only, seen) || GEN.word(w, env(lv), RECO, seen), lv, w);
const mkG = (lv, id, only, seen) => tagG(GEN.grammar(id, env(lv), only, seen), lv, id);
function compose(lv, u, k) {
  const seen = seenSet(), E = env(lv), ws = unitWords(lv, u), h = Math.ceil(ws.length / 2), g = GRAMMAR[lv][u], out = [];
  const add = q => { if (q) { out.push(q); if (q.sig) seen.add(q.sig); } };
  if (k[0] === "w") {
    const mine = k === "w0" ? ws.slice(0, h) : ws.slice(h);
    mix3(mine).forEach(grp => { grp.forEach(w => { if (!S.srs[wkey(lv, w)]) add({ ui: "card", w, lv }); }); shuffle(grp).forEach(w => add(mkW(lv, w, RECO, seen))); });
    add(GEN.match(mine)); shuffle(mine).forEach(w => add(mkW(lv, w, PROD, seen)));
    add(mkG(lv, (GRAMMAR[lv][Math.max(0, u - 1)]).id, null, seen)); add(GEN.pair(PAIRS[lv], seen));
  } else if (k === "g") {
    add({ ui: "tip", g }); ["gap", "gap"].forEach(t => add(mkG(lv, g.id, [t], seen)));
    const p = GEN.R(g.p); add(tagG({ ask: "Chọn đáp án đúng", text: p.q, o: p.o, a: p.a, ui: "pick", full: p.q.replace("___", p.o[p.a]), sig: "gap|" + p.q, kind: "gap" }, lv, g.id));
    for (let i = 0; i < 8; i++) add(mkG(lv, g.id, null, seen));
  } else if (k === "s") {
    for (let i = 0; i < 3; i++) add(GEN.pair(PAIRS[lv], seen));
    for (let i = 0; i < 3; i++) add(GEN.dialog(DIALOGS[lv], E, seen));
    shuffle(ws).slice(0, 4).forEach(w => add(mkW(lv, w, ["dictate", "hear", "speak", "order", "cloze"], seen)));
    const s = shuffle(out); GEN.read(GEN.R(READS[lv])).forEach(q => s.push(q)); return s;
  } else {
    shuffle(ws).slice(0, 6).forEach(w => add(mkW(lv, w, PROD, seen)));
    for (let i = 0; i < 4; i++) add(mkG(lv, g.id, null, seen));
    if (u) add(mkG(lv, GRAMMAR[lv][Math.floor(Math.random() * u)].id, null, seen));
    add(GEN.pair(PAIRS[lv], seen)); add(GEN.pair(PAIRS[lv], seen)); add(GEN.dialog(DIALOGS[lv], E, seen)); add(GEN.match(ws));
    return shuffle(out);
  }
  return out;
}
const mix3 = a => { const o = []; for (let i = 0; i < a.length; i += 3) o.push(a.slice(i, i + 3)); return o; };
// Câu khác cùng mục tiêu, dùng khi trả lời sai
function again(q) {
  const t = q.tgt; if (!t) return q.kind === "read" ? null : Object.assign({}, q, q.tiles ? { tiles: shuffle(q.tiles) } : {});
  if (t.k === "g") return mkG(t.lv, t.id, null, seenSet());
  const w = allWords(t.lv).find(x => x[0] === t.id); return w && mkW(t.lv, w, null, seenSet());
}
function reached() { const i = LV.indexOf(S.level), [u] = curNode(S.level), out = []; LV.slice(Math.max(0, i - 1), i + 1).forEach(lv => { for (let k = 0; k < 5; k++) if (lv !== S.level || k <= u) out.push([lv, k]); }); return out; }
function mixed(n, only) {
  const seen = seenSet(), us = reached(), out = [];
  for (let i = 0; i < n; i++) { const [lv, u] = GEN.R(us), r = Math.random(); let q;
    if (only === "ear") q = r < .3 ? GEN.dialog(DIALOGS[lv], env(lv), seen) : mkW(lv, GEN.R(unitWords(lv, u)), ["hear", "dictate"], seen);
    else if (only === "pick") q = r < .5 ? mkW(lv, GEN.R(unitWords(lv, u)), ["en2vi", "vi2en", "judge", "cloze"], seen) : mkG(lv, GRAMMAR[lv][u].id, ["gap"], seen);
    else if (only === "gram") q = mkG(lv, GRAMMAR[lv][u].id, null, seen);
    else q = r < .45 ? mkW(lv, GEN.R(unitWords(lv, u)), null, seen) : r < .8 ? mkG(lv, GRAMMAR[lv][u].id, null, seen) : r < .92 ? GEN.pair(PAIRS[lv], seen) : GEN.dialog(DIALOGS[lv], env(lv), seen);
    if (q) { out.push(q); seen.add(q.sig); } }
  return out;
}

// ================= Màn làm bài =================
let P = null;
const lv0 = l => l || S.level || "A1";
// o: { title, qs, hearts, onEnd(stat), secs }
function play(o) {
  if (o.hearts && hearts() <= 0) return noHearts();
  P = { o, q: o.qs.slice(), i: 0, total: o.qs.length, ok: 0, bad: 0, combo: 0, top: 0, wrong: new Set(), right: new Set(), ear: 0, fixd: 0, t0: Date.now(), state: "ask" };
  const el = document.createElement("div"); el.id = "play"; if (o.secs) el.className = "rush"; document.body.appendChild(el); document.body.classList.add("playing");
  el.innerHTML = `<div class="ptop"><button class="iconbtn" id="pquit" aria-label="Thoát bài">${ic("close")}</button><div class="bar" role="progressbar" aria-label="Tiến độ bài"><i></i></div><span class="phs" id="phs"></span></div><div class="pbody" id="pbody"></div><div class="pfoot" id="pfoot"></div>`;
  const ask = () => confirmBox("Dừng bài này?", "Kết quả của bài đang làm sẽ không được tính.", "Dừng bài", "Học tiếp");
  on("#pquit", "click", () => ask().then(ok => ok && closePlay()));
  guard = target => ask().then(ok => { if (ok) { closePlay(true); go(target); } });
  addEventListener("keydown", pkey);
  if (o.secs) { P.end = Date.now() + o.secs * 1000; P.iv = setInterval(() => { if (!P) return; if (Date.now() >= P.end) finishPlay(); else phud(); }, 250); }
  pnext();
}
function closePlay(quiet) { if (!P) return; clearInterval(P.iv); P = null; guard = null; stopSpeech(); stopRec(); removeEventListener("keydown", pkey); $("#play")?.remove(); document.body.classList.remove("playing"); if (!quiet) render(); }
function phud() {
  const b = $("#play .bar i"); if (!b) return;
  b.style.width = P.o.secs ? Math.max(0, (P.end - Date.now()) / P.o.secs / 10) + "%" : Math.min(100, P.i / P.q.length * 100) + "%";
  $("#phs").innerHTML = P.o.secs ? `${ic("bolt")}${P.ok}` : P.o.hearts && SET.hearts ? `${ic("heart")}${hearts()}` : P.combo > 2 ? `${ic("bolt")}${P.combo}` : `${Math.min(P.i + 1, P.q.length)}/${P.q.length}`;
  $("#phs").className = "phs " + (P.o.hearts && SET.hearts && !P.o.secs ? "h" : "");
}
const foot = (txt, off) => { $("#pfoot").className = "pfoot"; $("#pfoot").innerHTML = `<button class="red" id="pgo" ${off ? "disabled" : ""}>${txt}</button>`; on("#pgo", "click", pgo); };
const ready = v => { const b = $("#pgo"); if (b) b.disabled = !v; };
function pkey(e) {
  if (!P || $(".modal")) return;
  if (e.key === "Enter" && !(e.target.tagName === "BUTTON" && e.target.id !== "pgo")) { e.preventDefault(); const b = $("#pgo"); b && !b.disabled && b.click(); }
  else if (/^[1-9]$/.test(e.key) && e.target.tagName !== "INPUT" && e.target.tagName !== "TEXTAREA") $$("#pbody [data-k]")[+e.key - 1]?.click();
}
function pnext() {
  stopSpeech(); stopRec();
  if (P.i >= P.q.length) { if (P.o.secs) P.q.push(...mixed(10, "pick")); else return finishPlay(); }
  const q = P.q[P.i]; P.state = "ask"; P.ans = null; phud();
  const B = $("#pbody"); B.scrollTop = 0;
  $("#play").dataset.hue = q.ui === "card" ? "word" : q.ui === "tip" ? "gram" : q.audio ? "ear" : q.passage ? "read" : q.ui === "match" ? "match" : q.ui === "speak" || q.kind === "dialog" ? "talk" : q.ui === "tiles" ? "build" : q.tgt?.k === "g" ? "gram" : "word";
  const spk = t => synth ? `<button class="spk" data-say="${esc(t)}" aria-label="Nghe">${ic("speaker")}</button>` : "";
  if (q.ui === "card") {
    const w = q.w; B.innerHTML = `<div class="pin"><p class="pask">Từ mới</p><div class="newcard">${ART.PIC[w[0]] ? `<span class="pic">${ART.PIC[w[0]]}</span>` : ART.scene(lv0(q.lv), "60 60 420 200", "cardbg")}<div class="row"><b class="nw">${esc(w[0])}</b>${spk(w[0])}</div><span class="mut">${esc(pos(w[1]))}</span><div class="nm">${esc(w[2])}</div><div class="nx">${esc(w[3])} ${spk(w[3])}</div></div></div>`;
    foot("Đã xem"); bindSay(); if (env().audio) say(w[0]); return;
  }
  if (q.ui === "tip") {
    const g = q.g; B.innerHTML = `<div class="pin"><p class="pask">${esc(g.t)}</p><div class="tipr">${nghe("vui", 84)}<p>${esc(g.ex)}</p></div><div class="formula">${esc(g.f)}</div><div class="eg">${g.eg.map(e => `<p>${esc(e)}</p>`).join("")}</div></div>`;
    foot("Vào bài"); return;
  }
  const gap = t => esc(t).replace("___", `<span class="gap"></span>`);
  const sc = q.big || q.audio || q.text;
  let h = `<div class="pin"><div class="qst-stage ${sc ? "" : "bare"}"><p class="pask">${esc(q.ask)}</p>`;
  if (q.passage) h += `<div class="passage">${esc(q.passage)}</div>`;
  if (q.audio) h += `<div class="aud"><button class="sun" data-say="${esc(q.audio)}">${ic("speaker")} Nghe</button><button class="sec" data-say="${esc(q.audio)}" data-slow="1">Nghe chậm</button></div>`;
  if (q.big) h += `<div class="pbig">${esc(q.big)} ${q.say ? spk(q.say) : ""}</div>`;
  if (q.text) h += `<div class="ptext">${gap(q.text)}</div>`;
  if (q.hint) h += `<p class="phint">Gợi ý: ${esc(q.hint)}</p>`;
  h += `${sc ? `<span class="qm">${nghe("vui", 74)}</span>` : ""}</div>`;
  if (q.ui === "pick") h += `<div class="picks ${q.o.length === 2 ? "two" : ""}">${q.o.map((o, k) => `<button data-k="${k}"><kbd>${"ABCD"[k]}</kbd><span>${esc(o)}</span></button>`).join("")}</div>`;
  if (q.ui === "type") h += `<textarea id="ptype" rows="${q.audio ? 2 : 1}" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" aria-label="Câu trả lời" placeholder="Gõ tiếng Anh ở đây"></textarea>`;
  if (q.ui === "tiles") h += `<div class="lay ${q.join ? "" : "let"}" id="lay" aria-live="polite"></div><div class="tiles ${q.join ? "" : "let"}">${q.tiles.map((t, k) => `<button data-k="${k}">${esc(t)}</button>`).join("")}</div>`;
  if (q.ui === "tap") h += `<div class="taps">${q.words.map((w, k) => `<button data-k="${k}">${esc(w)}</button>`).join("")}</div>`;
  if (q.ui === "match") { const r = shuffle(q.pairs.map(p => p[1])); h += `<div class="mat"><div>${shuffle(q.pairs.map(p => p[0])).map(x => `<button data-l="${esc(x)}">${esc(x)}</button>`).join("")}</div><div>${r.map(x => `<button data-r="${esc(x)}">${esc(x)}</button>`).join("")}</div></div>`; }
  if (q.ui === "speak") h += `<div class="spkbox"><button class="micb" id="pmic" aria-label="Bấm để nói">${ic("mic")}</button><p class="mut" id="pheard">Bấm mic rồi đọc câu trên</p></div>`;
  if (q.audio) h += `<button class="plain" id="pskip">Hiện không nghe được</button>`;
  if (q.ui === "speak") h += `<button class="plain" id="pskip">Hiện không nói được</button>`;
  B.innerHTML = h + "</div>";
  foot("Kiểm tra", true); bindSay();
  if (env().audio && (q.audio || q.kind === "en2vi")) say(q.audio || q.say);
  on("#pskip", "click", () => { if (q.audio) muteUntil = Date.now() + 9e5; else noMicUntil = Date.now() + 9e5;
    for (let j = P.i; j < P.q.length; j++) if (P.q[j].audio || P.q[j].ui === "speak") { const n = again(P.q[j]); P.q[j] = n && !n.audio && n.ui !== "speak" ? n : mixed(1, "pick")[0]; } pnext(); });
  if (q.ui === "pick" || q.ui === "tap") $$("#pbody [data-k]").forEach(b => on(b, "click", () => {
    if (P.state !== "ask") return; P.ans = +b.dataset.k; $$("#pbody [data-k]").forEach(x => x.classList.toggle("sel", x === b)); ready(true);
    if (q.sayOpt && env().audio && !P.o.secs) say(q.o[P.ans]); if (P.o.secs) pgo(); }));
  if (q.ui === "type") { const t = $("#ptype"); if (matchMedia("(hover:hover)").matches) t.focus(); on(t, "input", () => { P.ans = t.value; ready(!!t.value.trim()); }); }
  if (q.ui === "tiles") {
    const got = []; const draw = () => { $("#lay").innerHTML = got.map((k, i) => `<button data-i="${i}">${esc(q.tiles[k])}</button>`).join(""); $$(".tiles [data-k]").forEach(b => b.classList.toggle("used", got.includes(+b.dataset.k)));
      $$("#lay button").forEach(b => on(b, "click", () => { if (P.state === "ask") { got.splice(+b.dataset.i, 1); draw(); } })); P.ans = got.map(k => q.tiles[k]).join(q.join); ready(got.length > 0); };
    $$(".tiles [data-k]").forEach(b => on(b, "click", () => { const k = +b.dataset.k; if (P.state === "ask" && !got.includes(k)) { got.push(k); draw(); } })); }
  if (q.ui === "match") { let l = null, r = null, left = q.pairs.length; P.slip = 0;
    const tap = b => { if (b.disabled) return; const side = b.dataset.l != null ? "l" : "r"; $$(`.mat [data-${side}]`).forEach(x => x.classList.toggle("sel", x === b)); if (side === "l") { l = b; env().audio && say(b.dataset.l); } else r = b;
      if (l && r) { const ok = q.pairs.some(p => p[0] === l.dataset.l && p[1] === r.dataset.r), a = [l, r]; l = r = null; a.forEach(x => { x.classList.remove("sel"); x.classList.add(ok ? "good" : "no"); if (ok) x.disabled = true; else setTimeout(() => x.classList.remove("no"), 400); });
        if (ok) { if (!--left) { P.ans = true; pgo(); } } else { P.slip++; tone(false); } } };
    $$(".mat button").forEach(b => on(b, "click", () => tap(b))); }
  if (q.ui === "speak") on("#pmic", "click", () => listen(q));
}
const bindSay = () => $$("#pbody [data-say]").forEach(b => on(b, "click", e => { e.stopPropagation(); say(b.dataset.say, b.dataset.slow ? .6 : 0); }));
let prec = null;
function stopRec() { try { prec && prec.abort(); } catch (e) {} prec = null; }
function listen(q) {
  if (prec) { prec.stop(); return; }
  stopSpeech(); prec = new Rec(); prec.lang = "en-US"; prec.interimResults = true;
  prec.onresult = e => { const t = [...e.results].map(r => r[0].transcript).join(" "); if (!P || P.state !== "ask") return; P.ans = t; $("#pheard").textContent = t; ready(true); };
  prec.onerror = e => { const p = $("#pheard"); if (p && e.error !== "aborted") p.textContent = e.error === "not-allowed" ? "App chưa được phép dùng mic. Bạn có thể bỏ qua câu này." : "Chưa nghe rõ, bấm mic để thử lại."; };
  prec.onend = () => { prec = null; $("#pmic")?.classList.remove("live"); };
  try { prec.start(); $("#pmic").classList.add("live"); } catch (e) { prec = null; }
}
function grade(q) {
  if (q.ui === "pick" || q.ui === "tap") return P.ans === q.a ? "ok" : "no";
  if (q.ui === "match") return P.slip > 2 ? "near" : "ok";
  if (q.ui === "speak") { const a = GEN.norm(q.accept[0]).split(" "), b = GEN.norm(P.ans).split(" "); return a.filter(x => b.includes(x)).length / a.length >= .7 ? "ok" : "no"; }
  return GEN.check(P.ans, q.accept, q.ui === "type" && q.kind !== "write");
}
const GOOD = ["Chuẩn rồi!", "Đúng rồi!", "Chắc tay lắm!", "Ngon lành!", "Quá ổn!"], HOLD = ["Chưa đúng", "Suýt nữa", "Xem lại chỗ này nhé"];
function pgo() {
  const q = P.q[P.i];
  if (P.state === "done" || q.ui === "card" || q.ui === "tip") { if (P.dead) { closePlay(true); return noHearts(); } P.i++; return pnext(); }
  P.state = "done"; stopRec();
  const g = grade(q), ok = g !== "no", key = q.tgt ? q.tgt.k + "|" + q.tgt.lv + "|" + q.tgt.id : q.sig;
  if (q.sig) { S.recent.push(q.sig); if (S.recent.length > 400) S.recent = S.recent.slice(-400); }
  if (ok) {
    P.ok++; P.combo++; P.top = Math.max(P.top, P.combo); P.right.add(key); if (q.audio) P.ear++;
    const m = S.miss.findIndex(x => x.key === key); if (m >= 0 && P.o.fix) { S.miss.splice(m, 1); P.fixd++; }
  } else {
    P.bad++; P.combo = 0; P.wrong.add(key);
    if (q.tgt && !S.miss.some(x => x.key === key)) { S.miss.push({ key, ...q.tgt }); if (S.miss.length > 60) S.miss.shift(); }
    if (P.o.hearts && SET.hearts) { hearts(); if (S.hearts.n === HMAX) S.hearts.t = Date.now(); S.hearts.n = Math.max(0, S.hearts.n - 1); if (!S.hearts.n) P.dead = true; }
    if (!P.o.secs && !q.retry) { const n = again(q); if (n) { n.retry = true; P.q.push(n); } }
  }
  save(); tone(ok); phud(); if (ok && P.combo % 5 === 0) ART.party(26);
  $$("#pbody .picks button, #pbody .taps button").forEach((b, k) => { b.disabled = true; if (k === q.a) b.classList.add("good"); else if (k === P.ans) b.classList.add("no"); });
  const ta = $("#ptype"); if (ta) ta.readOnly = true; $("#pskip")?.remove();
  if (P.o.secs) { setTimeout(() => { if (P && P.q[P.i] === q) { P.i++; pnext(); } }, ok ? 260 : 900); return; }
  const right = q.ui === "match" ? "" : q.full || q.reveal || (q.accept ? q.accept[0] : q.o[q.a]);
  const head = g === "near" && q.ui !== "match" ? "Đúng, nhưng xem lại chính tả" : P.combo > 0 && P.combo % 5 === 0 ? `${P.combo} câu đúng liên tiếp!` : GEN.R(ok ? GOOD : HOLD);
  const f = $("#pfoot"); f.className = "pfoot " + (ok ? "ok" : "no");
  f.innerHTML = `<div class="fbk" role="status">${nghe(ok ? (P.combo % 5 ? "vui" : "mung") : "buon", 64)}<div><b>${head}</b>${right && (!ok || g === "near" || q.audio || q.kind === "judge") ? `<div>${esc(right)}</div>` : ""}${q.why ? `<div class="small">${esc(q.why)}</div>` : ""}</div></div><button class="${ok ? "okb" : "red"}" id="pgo">Tiếp tục</button>`;
  on("#pgo", "click", pgo); $("#pgo").focus();
  if (env().audio && q.full && q.ui !== "pick" && ok) say(q.full);
}
function finishPlay() {
  clearInterval(P.iv); stopSpeech(); guard = null;
  const p = P, d = day(), n = p.ok + p.bad, acc = n ? p.ok / n : 0, clean = p.bad === 0 && n >= 5;
  // Cập nhật bộ nhớ từ (lặp lại ngắt quãng), một lần mỗi từ mỗi bài
  new Set([...p.right, ...p.wrong]).forEach(k => { const [t, lv, id] = k.split("|"); if (t !== "w" || !LV.includes(lv)) return;
    const sk = lv + ":" + id, isNew = !S.srs[sk], s = S.srs[sk] || { box: 0, due: today() };
    if (p.wrong.has(k)) { s.box = 1; s.due = today(); } else if (s.box < 2 || s.due <= today()) { s.box = Math.min(5, s.box + 1); s.due = addDays(INTERVAL[s.box]); }
    S.srs[sk] = s; isNew ? d.words++ : d.rev++; });
  const xp = p.o.secs ? p.ok : 10 + Math.min(10, Math.floor(p.top / 2)) + (clean ? 5 : 0);
  const before = d.xp || 0; d.xp = before + xp; d.les = (d.les || 0) + 1; d.combo = Math.max(d.combo || 0, p.top); d.ear = (d.ear || 0) + p.ear; d.fixd = (d.fixd || 0) + p.fixd; if (clean) d.clean = (d.clean || 0) + 1;
  if (p.o.heal && SET.hearts) { hearts(); S.hearts.n = Math.min(HMAX, S.hearts.n + 1); }
  const note = p.o.onEnd ? p.o.onEnd({ acc, ok: p.ok, n, p }) : ""; save(); tone("end");
  P.state = "over"; $("#play").className = ""; const mins = Math.max(1, Math.round((Date.now() - p.t0) / 60000)), hit = before < SET.goal && d.xp >= SET.goal;
  $("#play").innerHTML = `<div class="pend"><div><div class="endart">${ART.scene(S.level)}${ART.body(acc >= .6 ? "mung" : "vui", S.level, 190)}</div><h1>${p.o.secs ? `${p.ok} câu đúng trong ${p.o.secs} giây` : clean ? "Không sai câu nào!" : acc >= .8 ? "Làm tốt lắm!" : "Xong một bài!"}</h1>
    <p class="mut">${note || (hit ? "Bạn vừa đạt mục tiêu hôm nay." : "Lần sau vào lại, bài này sẽ có bộ câu hỏi khác.")}</p>
    <dl class="sum"><div><dt>XP</dt><dd>+${xp}</dd></div><div><dt>Độ chính xác</dt><dd>${Math.round(acc * 100)}%</dd></div><div><dt>Chuỗi đúng</dt><dd>${p.top}</dd></div><div><dt>Thời gian</dt><dd>${mins} phút</dd></div></dl>
    ${quests().map(q => `<div class="qst"><span>${esc(q.t)}</span><div class="bar"><i style="width:${q.n / q.max * 100}%"></i></div><b>${q.n}/${q.max}</b></div>`).join("")}</div></div><div class="pfoot"><button class="red" id="pgo">Xong</button></div>`;
  on("#pgo", "click", () => closePlay()); if (acc >= .6) ART.party(60);
}
function noHearts() {
  const m = document.createElement("div"); m.className = "modal"; const wait = Math.max(1, Math.ceil((HMIN * 60000 - (Date.now() - S.hearts.t)) / 60000));
  m.innerHTML = `<div class="box" role="dialog" aria-modal="true" style="text-align:center">${nghe("buon", 110)}<h3>Hết tim rồi</h3><p class="mut">Tim tiếp theo về sau ${wait} phút. Ôn một bài ngắn để nhận lại 1 tim ngay.</p><div class="btns"><button class="red" data-a="p">Ôn để nhận tim</button><button class="sec" data-a="o">Tắt tim, học không giới hạn</button><button class="ghost" data-a="c">Để sau</button></div></div>`;
  on(m, "click", e => { const a = e.target.closest("[data-a]")?.dataset.a; if (!a) return; m.remove(); if (a === "o") { SET.hearts = false; saveSet(); render(); } else if (a === "p") play({ title: "Ôn nhận tim", qs: mixed(8), heal: true, onEnd: () => "Bạn nhận lại 1 tim." }); else render(); });
  document.body.appendChild(m); m.querySelector("button").focus();
}
function startNode(lv, u, k) {
  const g = GRAMMAR[lv][u];
  play({ title: CH[lv][u], qs: compose(lv, u, k), hearts: true, onEnd: ({ acc }) => {
    const id = nid(lv, u, k); if (k === "x" && acc < .75) return "Cần đúng từ 75% để qua chặng. Thử lại nhé, đề sẽ khác.";
    S.path[id] = Math.min(3, (S.path[id] || 0) + 1);
    if (k === "g") { const c = S.gram[g.id] || {}; c.best = Math.max(c.best || 0, acc >= .75 ? Math.max(3, Math.round(acc * 4)) : Math.floor(acc * 4)); c.date = today(); S.gram[g.id] = c; day().gram++; }
    return k === "x" ? `Bạn đã qua chặng ${CH[lv][u]}.` : ""; } });
}

// ================= Trang lộ trình: đồi ruộng bậc thang =================
let openU = null, viewLv = null;
views.home = () => {
  viewLv = viewLv || S.level; const lv = viewLv, ci = LV.indexOf(S.level), vi = LV.indexOf(lv), info = lvInfo(lv), [cu, ck] = vi === ci ? curNode(lv) : [-1, ""];
  if (openU == null) openU = Math.max(0, cu);
  const d = day(), xp = d.xp || 0, locked = vi > ci && !S.goalReached, due = dueCards().length;
  const hill = u => STEPS.map(([k, t, i], n) => {
    const done = nodeDone(lv, u, k), now = u === cu && k === ck, can = !locked && (done || now || vi < ci || k === "x"), sub = k === "g" ? GRAMMAR[lv][u].t : k === "x" && !done && !now ? "Học vượt: qua bài này là xong chặng" : t, lab = k === "g" ? "Ngữ pháp" : t;
    return `<button class="ter t${n} ${done ? "done" : now ? "now" : ""}" data-n="${u},${k}" ${can ? "" : "disabled"}><svg class="edge" viewBox="0 0 400 26" preserveAspectRatio="none" aria-hidden="true"><path d="${["M0 12Q110-6 220 9T400 7V26H0z", "M0 6Q90 20 200 8T400 12V26H0z", "M0 14Q130-4 260 10T400 4V26H0z", "M0 5Q120 18 230 7T400 14V26H0z", "M0 16Q90-8 210 6T400 12V26H0z"][n]}"/></svg>${now ? `<span class="on-ter">${ART.body("vui", lv, 64)}</span>` : ""}<span class="ti">${ic(done ? "check" : can ? i : "lock")}</span><span class="tt"><b>${lab}</b>${sub !== lab ? `<small>${esc(sub)}</small>` : ""}</span>${S.path[nid(lv, u, k)] ? `<span class="rice" aria-label="Đã học ${S.path[nid(lv, u, k)]} lần">${"●".repeat(S.path[nid(lv, u, k)])}</span>` : ""}</button>`; }).reverse().join("");
  document.documentElement.dataset.lv = lv;
  V(`<div class="homegrid"><div>
    <section class="stage">${ART.scene(lv)}<div class="stt"><span>Bậc ${vi + 1}/${LV.length} · ${info.vi}</span><h1>${info.name}</h1><span>${info.band}</span></div><div class="stm">${ART.body(xp >= SET.goal ? "mung" : "vui", lv)}</div></section>
    <div class="lvnav" role="group" aria-label="Chọn bậc"><button class="iconbtn" id="lvP" aria-label="Bậc trước" ${vi ? "" : "disabled"}>${ic("back")}</button><div class="lvs">${LV.map((l, n) => `<button data-l="${l}" class="${l === lv ? "on" : ""} ${n < ci || S.goalReached ? "past" : n === ci ? "cur" : ""}" aria-label="${nm(l)}" aria-pressed="${l === lv}" title="${nm(l)}"></button>`).join("")}</div><button class="iconbtn" id="lvN" aria-label="Bậc sau" ${vi < TOP ? "" : "disabled"}>${ic("next")}</button></div>
    ${vi === ci ? (() => { const [k, t] = STEPS.find(x => x[0] === ck), allDone = nodeDone(lv, cu, ck); return `<section class="cont"><div class="grow"><small>${allDone ? "Đã đi hết bậc này" : `Chặng ${cu + 1}, ${CH[lv][cu]}`}</small><h2>${allDone ? "Sẵn sàng thi lên bậc" : k === "g" ? esc(GRAMMAR[lv][cu].t) : t}</h2><div class="gl"><div class="bar"><i style="width:${Math.min(100, xp / SET.goal * 100)}%"></i></div><small>${xp >= SET.goal ? `Đạt mục tiêu, ${xp} XP` : `${xp}/${SET.goal} XP hôm nay`}</small></div></div><button class="red" id="cont">${allDone ? "Vào thi" : "Học tiếp"}</button></section>`; })() : `<p class="mut lvp">${esc(info.goal)}</p>`}
    ${CH[lv].map((name, u) => { const dn = STEPS.filter(([k]) => nodeDone(lv, u, k)).length; return `<section class="chang ${u === openU ? "open" : ""}"><button class="chh" data-u="${u}" aria-expanded="${u === openU}"><span class="num">${dn === 5 ? ic("check") : u + 1}</span><span class="grow"><b>${name}</b><small>${esc(GRAMMAR[lv][u].t)}</small></span><span class="badge ${dn === 5 ? "ok" : ""}">${dn}/5</span></button>${u === openU ? `<div class="hill">${ART.scene(lv, `${u * 90} 0 420 250`, "bg")}${hill(u)}</div>` : ""}</section>`; }).join("")}
    ${locked ? `<p class="note">Bậc ${nm(lv)} mở khi bạn thi đạt ${nm(LV[vi - 1])}.</p>` : vi === ci ? `<section class="chang"><button class="chh gate" data-go="exam"><span class="num">${ic("trophy")}</span><span class="grow"><b>Thi lên bậc</b><small>${canUnlockExam(lv) ? "Bạn đã đủ điều kiện thi" : "Xem điều kiện mở bài thi"}</small></span></button></section>` : ""}
  </div><aside class="sidecol">
    <div class="card white"><h3>Nhiệm vụ hôm nay</h3>${quests().map(q => `<div class="qst"><span>${esc(q.t)}</span><div class="bar"><i style="width:${q.n / q.max * 100}%"></i></div><b>${q.n}/${q.max}</b></div>`).join("")}</div>
    ${due ? `<button class="item linky" data-go="vocab"><span class="num">${due}</span><span class="grow"><b>Từ cần ôn hôm nay</b></span></button>` : ""}
    ${S.miss.length ? `<button class="item linky" id="hfix"><span class="num">${S.miss.length}</span><span class="grow"><b>Lỗi sai chờ sửa</b></span></button>` : ""}
  </aside></div>`);
  on("#lvP", "click", () => { viewLv = LV[vi - 1]; openU = null; views.home(); }); on("#lvN", "click", () => { viewLv = LV[vi + 1]; openU = null; views.home(); });
  on("#cont", "click", () => { if (nodeDone(lv, cu, ck)) return go("exam"); openU = null; startNode(lv, cu, ck); });
  const tab = $(".seg .on"); if (tab) tab.parentNode.scrollLeft = tab.offsetLeft - tab.parentNode.offsetLeft - 40;
  $$("[data-l]").forEach(b => on(b, "click", () => { viewLv = b.dataset.l; openU = null; views.home(); }));
  $$("[data-u]").forEach(b => on(b, "click", () => { openU = openU === +b.dataset.u ? -1 : +b.dataset.u; views.home(); }));
  $$("[data-n]").forEach(b => on(b, "click", () => { const [u, k] = b.dataset.n.split(","); openU = null; startNode(lv, +u, k); }));
  on("#hfix", "click", fixMiss); bindGo();
};
function fixMiss() {
  const qs = shuffle(S.miss).slice(0, 10).map(m => again({ tgt: m })).filter(Boolean);
  if (qs.length) play({ title: "Sửa lỗi sai", qs, fix: true, heal: true, onEnd: () => `Còn ${S.miss.length} lỗi trong danh sách.` });
}

// ================= Luyện tập =================
views.practice = () => {
  const due = dueCards().length, au = env().audio, M = [
    ["mix", "bolt", "Trộn nhanh 12 câu", "Mọi dạng bài, lấy từ những chặng bạn đã tới."], ["fix", "fix", "Sửa lỗi sai", S.miss.length ? `${S.miss.length} lỗi đang chờ, mỗi lỗi hỏi lại bằng câu khác.` : "Chưa có lỗi nào. Làm sai ở đâu, app sẽ ghi lại ở đây."],
    ["rush", "clock", "60 giây chạy nước rút", S.best.rush ? `Kỷ lục của bạn: ${S.best.rush} câu đúng.` : "Trả lời đúng nhiều nhất có thể."], ["ear", "ear", "Luyện nghe", au ? "Nghe chọn nghĩa, chép chính tả, đối đáp." : "Trình duyệt này chưa có giọng đọc tiếng Anh."],
    ["gram", "book", "Ngữ pháp tổng hợp", "Câu mới ghép ngẫu nhiên từ các chủ điểm đã học."], ["read", "cards", "Đọc hiểu", "Bài đọc ngắn kèm câu hỏi kiểu True, False, Not given."], ["ai", "spark", "Đề mới từ AI", hasAI() ? `10 câu viết riêng cho bậc ${nm(S.level)}.` : "Thêm API key Claude trong Cài đặt để bật."]];
  V(`<section class="stage slim">${ART.scene(S.level)}<div class="stm">${ART.body("vui", S.level, 130)}</div><div class="stt"><h1>Luyện tập</h1><span>Các bài ở đây không trừ tim</span></div></section><div class="prac">${M.map(([id, i, t, sub], n) => { const off = (id === "fix" && !S.miss.length) || (id === "ear" && !au); return `<button class="pc-${id} ${n < 2 ? "feat" : ""}" data-p="${id}" ${off ? "disabled" : ""}>${n < 2 ? ART.scene(S.level, n ? "420 90 380 200" : "0 60 420 220") : ""}<span class="ti">${ic(i)}</span><span class="tx"><b>${t}</b><small>${sub}</small></span>${n < 2 || off ? "" : ic("next")}</button>`; }).join("")}</div>
    <h2 style="margin-top:28px">Kho học</h2><div class="list"><button class="item linky" data-go="vocab"><span class="num">${ic("cards")}</span><span class="grow"><b>Thẻ từ và sổ từ</b><small>${due ? due + " từ đến hạn ôn" : "Xem, tìm và thêm từ"}</small></span></button><button class="item linky" data-go="grammar"><span class="num">${ic("book")}</span><span class="grow"><b>Sổ tay ngữ pháp</b><small>30 chủ điểm, công thức và ví dụ</small></span></button></div><div id="pout"></div>`);
  bindGo();
  $$("[data-p]").forEach(b => on(b, "click", async () => { const p = b.dataset.p;
    if (p === "mix") play({ qs: mixed(12), heal: true }); if (p === "fix") fixMiss(); if (p === "ear") play({ qs: mixed(10, "ear"), heal: true }); if (p === "gram") play({ qs: mixed(12, "gram"), heal: true, onEnd: () => { day().gram++; return ""; } });
    if (p === "read") play({ qs: shuffle(READS[S.level]).flatMap(GEN.read), heal: true });
    if (p === "rush") play({ qs: mixed(15, "pick"), secs: 60, onEnd: ({ ok }) => { const old = S.best.rush || 0; S.best.rush = Math.max(old, ok); return ok > old ? "Kỷ lục mới của bạn!" : `Kỷ lục của bạn là ${old} câu.`; } });
    if (p === "ai" && !hasAI()) return go("settings");
    if (p === "ai") { b.disabled = true; $("#pout").innerHTML = `<p style="margin-top:14px"><span class="spin"></span>AI đang viết đề…</p>`;
      try { const g = shuffle(GRAMMAR[S.level]).slice(0, 3).map(x => x.t).join("; "), t = GEN.R(TOPICS), qs = await genQuestions(`a mix of vocabulary and these grammar points: ${g}. Set the sentences in the topic "${t}"`, S.level, 10); if (!qs.length) throw { code: "bad_output" }; if (route === "practice" && !P) play({ qs: qs.map(q => ({ ask: "Chọn đáp án đúng", text: q.q, o: q.o, a: q.a, why: q.why, ui: "pick", kind: "ai", sig: "ai|" + q.q, full: q.q.replace("___", q.o[q.a]) })), heal: true }); }
      catch (e) { if ($("#pout")) $("#pout").innerHTML = `<div class="note" style="margin-top:14px">${aiErr(e)}</div>`; b.disabled = false; } } }));
};

// ================= Hồ sơ =================
views.me = () => {
  const days = [...Array(7)].map((_, i) => { const k = addDays(i - 6), x = S.days[k] || {}; return { k, xp: x.xp || 0 }; }), mx = Math.max(SET.goal, ...days.map(x => x.xp)), T = totalXP(), D = Object.values(S.days), learned = Object.values(S.srs).filter(s => s.box >= 2).length, gates = LV.reduce((a, l) => a + CH[l].filter((_, u) => S.path[nid(l, u, "x")]).length, 0);
  const wd = ["CN", "T2", "T3", "T4", "T5", "T6", "T7"], BD = [["Bén rễ", "Giữ chuỗi 7 ngày", streak(), 7], ["Cây cổ thụ", "Giữ chuỗi 30 ngày", streak(), 30], ["Túi khôn", "Nhớ 100 từ", learned, 100], ["Từ điển sống", "Nhớ 240 từ", learned, 240], ["Người mở đường", "Qua 5 chặng", gates, 5], ["Vững tay", "Đúng liên tiếp 15 câu", Math.max(0, ...D.map(x => x.combo || 0)), 15], ["Nước rút", "25 câu đúng trong 60 giây", S.best.rush || 0, 25], ["Nghìn bước", "Đạt 1000 XP", T, 1000]];
  V(`<section class="stage slim">${ART.scene(S.level)}<div class="stm">${ART.body("mung", S.level, 140)}</div><div class="stt"><h1>Quang</h1><span>${nm(S.level)} · đích 7.0</span></div></section>
    <dl class="sum"><div><dt>Chuỗi ngày</dt><dd>${streak()}</dd></div><div><dt>Tổng XP</dt><dd>${T}</dd></div><div><dt>Từ đã nhớ</dt><dd>${learned}</dd></div><div><dt>Chặng đã qua</dt><dd>${gates}/${LV.length * 5}</dd></div></dl>
    <div class="card white"><h3>7 ngày qua</h3><div class="wk">${days.map(x => `<div><span>${x.xp || ""}</span><i class="${x.xp >= SET.goal ? "hit" : ""}" style="height:${Math.max(4, x.xp / mx * 96)}px"></i><small>${wd[new Date(x.k + "T12:00").getDay()]}</small></div>`).join("")}</div><p class="small mut">Cột đậm là ngày đạt mục tiêu ${SET.goal} XP.</p></div>
    <h2 style="margin-top:26px">Dấu mốc</h2><div class="bdg">${BD.map(([t, s, n, m]) => `<div class="${n >= m ? "got" : ""}"><span class="ti">${n >= m ? ic("trophy") : `${Math.min(n, m)}<em>/${m}</em>`}</span><div><b>${t}</b><small>${s}</small>${n >= m ? "" : `<div class="bar"><i style="width:${n / m * 100}%"></i></div>`}</div></div>`).join("")}</div>
    <div class="btns"><button class="sec" data-go="test">Làm lại bài test trình độ</button></div>`);
  bindGo();
};

// ================= Bài test đầu vào =================
const TKEY = "ielts70-test-progress";
const loadTest = () => { try { const t = JSON.parse(localStorage.getItem(TKEY)); if (t && Array.isArray(t.ans) && t.ans.length === PLACEMENT.length) return t; } catch (e) {} return null; };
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
      <div class="q">${esc(q.q).replace("___", '<span class="gap"></span>')}</div>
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
    for (const l of LV) { if (correct[l] >= 4) place = LV[Math.min(LV.indexOf(l) + 1, TOP)]; else break; }
    const total = Object.values(correct).reduce((a, b) => a + b, 0);
    S.placement = { date: today(), correct, total, level: place }; S.level = place; viewLv = openU = null; save();
    V(`<div class="center"><div class="kicker small mut">Kết quả bài test</div>
      <h1>Bạn bắt đầu ở ${nm(place)}</h1>
      <p>Đúng <b>${total}/${qs.length}</b> câu. Trình độ ước tính: <b>${lvInfo(place).vi}, ${lvInfo(place).band}</b>.</p>
      <div class="list" style="margin:18px 0">${LV.map(l => `<div class="item"><div class="grow"><b class="small">${nm(l)}</b><div class="bar teal"><i style="width:${correct[l] / 6 * 100}%"></i></div></div><b>${correct[l]}/6</b></div>`).join("")}</div>
      <p class="mut small">Bạn được xếp vào bậc đầu tiên mà bạn trả lời đúng dưới 4/6 câu, để học chắc nền trước khi lên cao.</p>
      <div class="btns"><button class="red" data-go="home">Xem lộ trình của tôi</button></div></div>`);
    bindGo(); $("#pillLv").textContent = nm(place);
  };
  if (saved) begin(saved); // quay lại đúng câu gần nhất của lần làm trước
  else if (S.level) {
    V(`<div class="center"><h1>Làm lại bài test?</h1><p class="mut">Bậc hiện tại là ${nm(S.level)}. Làm lại sẽ xếp lại bậc nhưng giữ nguyên từ vựng và bài đã học.</p><div class="btns"><button class="red" id="go">Làm lại test</button><button class="sec" data-go="home">Quay lại</button></div></div>`);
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
      on("#more", "click", () => { const extra = newCards(5).map(c => Object.assign({ isNew: true }, c)); if (!extra.length) { $("#more").textContent = "Đã học hết từ của bậc"; return; } deck.push(...extra); draw(); });
      bindGo(); return;
    }
    const c = deck[i], w = c.w;
    box.innerHTML = `<div class="center" style="max-width:560px">
      <div class="qhead"><span>${c.isNew ? "Từ mới" : "Ôn tập"} · ${nm(c.lv)}</span><span>${i + 1}/${deck.length}</span></div>
      <div class="bar teal" style="margin-bottom:16px"><i style="width:${i / deck.length * 100}%"></i></div>
      <div class="flash" id="card" role="button" tabindex="0" aria-label="Lật thẻ">
        ${synth ? `<button class="say" id="say" aria-label="Nghe phát âm">${ic("speaker")}</button>` : ""}
        <div class="w">${esc(w[0])}</div><div class="pos">${esc(pos(w[1]))}</div>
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
  box.innerHTML = `<div class="seg" id="lvs">${LV.map(l => `<button data-l="${l}" class="${l === lv ? "on" : ""}">${nm(l)}</button>`).join("")}</div><input id="find" placeholder="Tìm từ hoặc nghĩa…" style="margin-bottom:14px"><div class="list" id="wl"></div>`;
  const draw = () => {
    const ws = words(lv).filter(w => !q || (w[0] + " " + w[2]).toLowerCase().includes(q));
    $("#wl").innerHTML = ws.map(w => { const s = S.srs[wkey(lv, w)]; const tag = !s ? `<span class="badge">Chưa học</span>` : s.box >= 2 ? `<span class="badge ok">Đã nhớ</span>` : `<span class="badge red">Đang học</span>`;
      return `<div class="item"><div class="grow"><b>${esc(w[0])}</b> <span class="small mut">${esc(pos(w[1]))}</span> · ${esc(w[2])}<div class="small mut">${esc(w[3])}</div></div>${tag}</div>`; }).join("") || `<p class="mut">Không tìm thấy từ nào.</p>`;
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
    <p class="small mut">AI chọn 8 từ hoặc cụm từ hợp bậc ${nm(S.level)} và thêm vào bộ thẻ của bạn.</p>
    <select id="topic">${TOPICS.map(t => `<option>${t}</option>`).join("")}</select>
    <div class="btns"><button class="red" id="gen">Tạo 8 từ mới</button></div><div id="out" style="margin-top:14px"></div></div>`;
  on("#gen", "click", async () => {
    const t = $("#topic").value, out = $("#out"), lv = S.level;
    out.innerHTML = `<p><span class="spin"></span>Đang chọn từ…</p>`; $("#gen").disabled = true;
    try {
      const r = await ai(`You are an IELTS vocabulary teacher for a Vietnamese learner at CEFR ${lv} aiming for IELTS 7.0. Give 8 useful English words or collocations for the IELTS topic "${t}" at level ${lv}. Avoid these: ${words(lv).map(w => w[0]).join(", ")}. JSON: {"words":[{"word":"...","pos":"n|v|adj|adv|phr","vi":"nghĩa tiếng Việt ngắn","example":"one natural example sentence"}]}`);
      const list = (r?.words || []).filter(w => w && w.word && w.vi).slice(0, 8);
      S.custom[lv] = (S.custom[lv] || []).concat(list.map(w => [String(w.word), String(w.pos || ""), String(w.vi), String(w.example || "")])); save();
      out.innerHTML = `<p><b>Đã thêm ${list.length} từ vào bậc ${nm(lv)}.</b> Chúng sẽ xuất hiện trong "Học hôm nay".</p><div class="list">${list.map(w => `<div class="item"><div class="grow"><b>${esc(w.word)}</b> · ${esc(w.vi)}<div class="small mut">${esc(w.example)}</div></div></div>`).join("")}</div>`;
    } catch (e) { out.innerHTML = `<div class="note">${aiErr(e)}</div>`; }
    $("#gen") && ($("#gen").disabled = false);
  });
}

// ================= Ngữ pháp =================
let gramLv = null;
views.grammar = () => {
  gramLv = gramLv || S.level;
  V(`<h1>Ngữ pháp</h1><p class="mut">Đúng từ 3/4 câu là đạt chủ điểm. Đạt hết chủ điểm của bậc là một điều kiện thi lên bậc.</p>
  <div class="seg">${LV.map(l => `<button data-l="${l}" class="${l === gramLv ? "on" : ""}">${nm(l)}</button>`).join("")}</div>
  <div class="list">${GRAMMAR[gramLv].map((g, i) => { const b = S.gram[g.id]?.best; const tag = b == null ? `<span class="badge">Chưa học</span>` : b >= 3 ? `<span class="badge ok">Đạt ${b}/4</span>` : `<span class="badge red">${b}/4</span>`;
    return `<button class="item" style="text-align:left;color:var(--ink);font-weight:500;width:100%" data-g="${g.id}"><span class="num">${i + 1}</span><div class="grow"><b>${esc(g.t)}</b><div class="small mut">${esc(g.f)}</div></div>${tag}</button>`; }).join("")}</div>`);
  $$("[data-l]").forEach(b => on(b, "click", () => { gramLv = b.dataset.l; views.grammar(); }));
  $$("[data-g]").forEach(b => on(b, "click", () => lesson(GRAMMAR[gramLv].find(g => g.id === b.dataset.g))));
};
function lesson(g) {
  V(`<button class="sec" id="back" style="padding:8px 14px">${ic("back")} Chủ điểm</button>
  <div class="center" style="margin-top:18px">
    <div class="small mut" style="font-weight:600">${nm(gramLv)}</div>
    <h1>${esc(g.t)}</h1><p>${esc(g.ex)}</p>
    <div class="formula">${esc(g.f)}</div>
    <div class="card eg"><h3>Ví dụ</h3>${g.eg.map(e => `<p>${esc(e)}</p>`).join("")}</div>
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
    box.innerHTML = `<div class="card"><div class="qhead"><span>Câu ${i + 1}/${qs.length}</span></div><div class="q">${esc(q.q).replace("___", '<span class="gap"></span>')}</div>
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
    <p class="mut">Trợ lý nói theo bậc ${nm(S.level)} của bạn, sửa lỗi sau mỗi câu và chấm band khi kết thúc. ${Rec ? "Bấm mic để nói." : "Dùng nút mic trên bàn phím điện thoại để nói thay vì gõ."}</p>
    ${hasAI() ? "" : noKeyNote() + "<br>"}
    <div class="modes">${SPEAK_MODES.map(m => `<button class="mode ${m.id === "p1" ? "main" : ""}" data-m="${m.id}"><span class="ti">${ic({ chat: "mic", p1: "user", p2: "cards", p3: "book", role: "spark" }[m.id])}</span><b>${m.t}</b><span class="small ${m.id === "p1" ? "" : "mut"}">${m.d}</span></button>`).join("")}</div>
    ${S.speak.length ? `<div class="section-title"><h2>Phiên gần đây</h2></div><div class="list">${S.speak.slice(-6).reverse().map(s => `<div class="item"><div class="grow"><b>${esc(s.mode)}</b> <span class="small mut">· ${esc(dmy(s.date))}</span><div class="small mut">${esc(s.note || "")}</div></div><span class="badge red">Band ${esc(s.band)}</span></div>`).join("")}</div>` : ""}`);
    $$("[data-m]").forEach(b => on(b, "click", () => { if (!hasAI()) return go("settings"); chat = { mode: b.dataset.m, msgs: [], fb: [], busy: false }; views.speak(); aiTurn(); }));
    return;
  }
  const m = SPEAK_MODES.find(x => x.id === chat.mode);
  V(`<div class="chatwrap center" style="max-width:820px">
    <div class="chathead"><button class="iconbtn" id="quit" aria-label="Thoát">${ic("back")}</button><div class="grow"><b>${m.t}</b><div class="small mut">${nm(S.level)}</div></div>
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

// ================= Thi lên bậc =================
const WRITING = {
  A1: "Write 50-70 words about your family and your daily routine.",
  A2: "Write 70-100 words about your last holiday: where you went, what you did and how you felt.",
  "A2+": "Write 90-120 words about how your life has changed in the last ten years: what you used to do and what you do now.",
  B1: "Write 120-150 words: Some people prefer to live in a big city, others in the countryside. Which do you prefer and why?",
  B2: "IELTS Task 2 style (180-220 words): Many people believe that social media does more harm than good. To what extent do you agree or disagree?",
  C1: "IELTS Task 2 (250+ words): Some argue that governments should invest in public transport rather than building new roads. Discuss both views and give your own opinion."
};
views.exam = () => {
  const lv = S.level, st = levelStats(lv), ok = canUnlockExam(lv), next = LV[LV.indexOf(lv) + 1];
  const hist = S.exams.filter(e => e.lv === lv);
  const row = (done, t, s) => `<div class="task"><span class="tick ${done ? "on" : ""}">${done ? ic("check") : ""}</span><div class="grow"><b>${t}</b><div class="small mut">${s}</div></div></div>`;
  V(`<div class="center">
    <h1>Thi lên bậc</h1>
    <p class="mut">${S.goalReached ? "Bạn đã qua bài thi Advanced. Có thể thi lại bất cứ lúc nào để kiểm tra phong độ." : `${nm(lv)} → ${next ? nm(next) : "mục tiêu 7.0"}`}. Bài thi có 20 câu trắc nghiệm (10 ngữ pháp, 10 từ vựng) và 1 bài viết do AI chấm. Đạt khi trắc nghiệm từ 15/20 và bài viết từ 60/100.</p>
    <div class="card white"><h3>Điều kiện mở bài thi</h3>
      ${row(st.vocabPct >= 0.7, `Nhớ 70% từ vựng ${nm(lv)}`, `${st.baseLearned}/${Math.ceil(st.base * 0.7)} từ`)}
      ${row(st.gDone === st.gTotal, `Đạt toàn bộ ngữ pháp ${nm(lv)}`, `${st.gDone}/${st.gTotal} chủ điểm`)}
      <div class="btns"><button class="red" id="go" ${ok ? "" : "disabled"}>Bắt đầu thi</button>${ok ? "" : `<button class="ghost" id="force">Thi thử luôn</button>`}</div>
      ${ok ? "" : `<p class="small mut" style="margin-top:10px">Thi thử vẫn được chấm và lên bậc nếu đạt.</p>`}
      ${hasAI() ? "" : `<p class="small mut" style="margin-top:10px">Chưa có API key nên bài thi chỉ gồm phần trắc nghiệm.</p>`}
    </div>
    ${hist.length ? `<div class="section-title"><h2>Lịch sử thi ${nm(lv)}</h2></div><div class="list">${hist.slice(-5).reverse().map(e => `<div class="item"><div class="grow"><b>${esc(dmy(e.date))}</b><div class="small mut">Trắc nghiệm ${e.mcq}/20 · Bài viết ${e.writing ?? "không chấm"}</div></div><span class="badge ${e.pass ? "ok" : "red"}">${e.pass ? "Đạt" : "Chưa đạt"}</span></div>`).join("")}</div>` : ""}
  </div>`);
  on("#go", "click", startExam); on("#force", "click", startExam);
};
async function startExam() {
  const lv = S.level;
  V(`<div class="center"><p><span class="spin"></span>Đang chuẩn bị đề thi ${lv}…</p></div>`);
  let gq = [];
  if (hasAI()) { try { gq = await genQuestions(`a mix of these grammar points: ${GRAMMAR[lv].map(g => g.t).join("; ")}`, lv, 10); } catch (e) {} }
  if (gq.length < 10) { const ids = shuffle(GRAMMAR[lv].concat(GRAMMAR[lv])).map(g => g.id), seen = seenSet(); while (gq.length < 10) { const q = GEN.grammar(ids[gq.length], env(lv), ["gap"], seen); seen.add(q.sig); gq.push({ q: q.text, o: q.o, a: q.a }); } }
  const pool = words(lv);
  const vq = shuffle(pool).slice(0, 10).map(w => { const q = GEN.word(w, env(lv), ["en2vi", "vi2en", "cloze"]); return { q: q.kind === "en2vi" ? `"${w[0]}" nghĩa là:` : q.kind === "vi2en" ? `Từ nào nghĩa là "${w[2]}"?` : `${q.text} (${q.hint})`, o: q.o, a: q.a }; });
  const qs = shuffle(gq).concat(vq);
  let i = 0, score = 0;
  const draw = () => {
    if (i >= qs.length) return writing(score);
    const q = qs[i];
    V(`<div class="center"><div class="qhead"><span>Bài thi ${nm(lv)} · Trắc nghiệm</span><span>${i + 1}/${qs.length}</span></div><div class="bar" style="margin-bottom:24px"><i style="width:${i / qs.length * 100}%"></i></div><div class="q">${esc(q.q).replace("___", '<span class="gap"></span>')}</div><div class="opts">${q.o.map((o, k) => `<button class="opt" data-k="${k}">${esc(o)}</button>`).join("")}</div></div>`);
    $$(".opt").forEach(b => on(b, "click", () => { if (+b.dataset.k === q.a) score++; i++; draw(); }));
  };
  draw();
}
function writing(mcq) {
  const lv = S.level;
  if (!hasAI()) return examResult(mcq, null, null);
  V(`<div class="center"><div class="qhead"><span>Bài thi ${nm(lv)} · Viết</span><span>Trắc nghiệm ${mcq}/20</span></div>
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
    if (i < TOP) { S.level = LV[i + 1]; viewLv = openU = null; msg = `Chúc mừng! Bạn đã lên bậc ${nm(S.level)}: ${lvInfo(S.level).vi} (${lvInfo(S.level).band}).`; }
    else { S.goalReached = true; msg = "Chúc mừng! Bạn đã vượt bài thi Advanced, tương đương IELTS 7.0. Tiếp tục luyện Speaking Part 2, 3 và Writing Task 2 để giữ phong độ."; }
  } else msg = `Chưa đạt lần này. Cần trắc nghiệm từ 15/20${wScore == null ? "" : " và bài viết từ 60/100"}. Ôn lại phần yếu và thi lại bất cứ lúc nào.`;
  save();
  V(`<div class="center">
    <section class="hero" style="grid-template-columns:minmax(0,1fr);${pass ? "" : "background:var(--teal)"}"><div><div class="kicker">Kết quả thi ${nm(lv)}</div><h1>${pass ? "Đạt rồi!" : "Chưa đạt"}</h1><p style="margin:0">${esc(msg)}</p></div></section>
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
      <label for="goal">Mục tiêu mỗi ngày</label>
      <select id="goal">${[[15, "nhẹ nhàng"], [30, "đều đặn"], [50, "nghiêm túc"], [80, "tăng tốc"]].map(([n, t]) => `<option value="${n}" ${n === SET.goal ? "selected" : ""}>${n} XP, ${t}</option>`).join("")}</select>
      <label class="chk"><input type="checkbox" role="switch" id="hOn" ${SET.hearts ? "checked" : ""}> Dùng tim: sai 5 câu thì dừng để ôn lại</label>
      <label class="chk"><input type="checkbox" role="switch" id="sOn" ${SET.sound ? "checked" : ""}> Âm báo đúng, sai</label>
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
  on("#goal", "change", e => { SET.goal = +e.target.value; saveSet(); });
  on("#hOn", "change", e => { SET.hearts = e.target.checked; saveSet(); });
  on("#sOn", "change", e => { SET.sound = e.target.checked; saveSet(); });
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
