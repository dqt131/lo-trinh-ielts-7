// Tranh minh họa vẽ riêng cho app: 5 khung cảnh theo level, bạn nghé Mộc, hiệu ứng ăn mừng.
window.ART = (() => {
  const TH = {
    A1: { sky: ["#ff9f80", "#ffe9b5"], sun: "#fff4c9", hill: ["#ef9f8c", "#cf6f74", "#8c4562"], cloud: "#fff3e0" },
    A2: { sky: ["#3aaee6", "#d2f4ff"], sun: "#fff3b8", hill: ["#8fd0df", "#4aa3b5", "#1f6d80"], cloud: "#ffffff" },
    B1: { sky: ["#f2604c", "#ffc978"], sun: "#ffe694", hill: ["#d2605a", "#8a3c58", "#4c2646"], cloud: "#ffdcae" },
    B2: { sky: ["#5363dc", "#d3c4ff"], sun: "#fff0fb", hill: ["#9a92e8", "#6858c4", "#3d3190"], cloud: "#efe9ff" },
    C1: { sky: ["#10143f", "#5558b5"], sun: "#fdf3c8", hill: ["#454d9f", "#2d3580", "#191f58"], cloud: "#8287d6" }
  };
  let uid = 0;
  const cloud = (x, y, s, c, d) => `<g class="cl" style="animation-duration:${d}s"><path transform="translate(${x} ${y}) scale(${s})" d="M0 24c-14 0-16-18-2-20C2-10 24-12 30 0c14-6 28 4 24 14 10 2 8 10 0 10z" fill="${c}" opacity=".85"/></g>`;
  const pine = (x, y, s, c) => `<path transform="translate(${x} ${y}) scale(${s})" d="M0-70 18-38H9L26-12H12L32 14H4V26H-4V14H-32L-12-12H-26L-9-38H-18z" fill="${c}"/>`;
  const bamboo = (x, y, s, c) => `<g transform="translate(${x} ${y}) scale(${s})" stroke="${c}" stroke-width="5" fill="none" stroke-linecap="round"><path d="M0 0Q-4-60 14-120M14 0Q16-50 36-96M-12 0Q-22-50-16-92"/><path d="M14-120q20-2 30 14M10-100q-20-2-28 12M36-96q16 0 22 14M-16-92q-14 0-20 12M-18-66q14-6 24 2M5-70q18-4 26 8" stroke-width="7"/></g>`;
  const house = (x, y, s, w, r, l) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-30 0v-16M-10 0v-16M12 0v-16M32 0v-16" stroke="${r}" stroke-width="4"/><path d="M-36-16h74v-26h-74z" fill="${w}"/><path d="M-50-40Q-20-50-10-76H14Q24-50 52-40z" fill="${r}"/><path d="M-22-34h14v18h-14zM12-34h14v12h-14z" fill="${l}"/></g>`;
  const boat = (x, y, s) => `<g class="bob"><g transform="translate(${x} ${y}) scale(${s})"><path d="M-48-6Q0 14 52-8 40 16 0 16T-48-6z" fill="#6b3226"/><path d="M-20-4Q-18-30 4-30T26-5z" fill="#f2b84b"/><path d="M-10-5v-22M4-3v-27M17-4v-20" stroke="#c98724" stroke-width="2"/></g></g>`;
  const birds = c => `<g class="brd" stroke="${c}" stroke-width="3" fill="none" stroke-linecap="round"><path d="M300 74q9-9 16 0 8-9 17 0M350 54q7-7 12 0 6-7 13 0M276 48q6-6 10 0 5-6 11 0"/></g>`;
  // Dải tranh 800x360; thẻ chặng dùng lại dải này, cắt ở các đoạn khác nhau
  function scene(lv, vb = "0 0 800 360", cls = "") {
    const t = TH[lv], id = "sk" + ++uid, [a, b, c] = t.hill, moon = lv === "C1";
    const extra = {
      A1: house(520, 262, 1, "#ffe3b3", "#7a2f3e", "#ffb84a") + house(620, 276, .7, "#ffd79c", "#8a3a45", "#fff0b8") + bamboo(730, 330, 1.1, "#5d2b4c") + bamboo(46, 334, 1, "#5d2b4c") + `<path d="M210 318q60-44 120 0" stroke="#f3c07a" stroke-width="9" fill="none"/><path d="M222 310v20M250 299v30M290 299v30M318 310v20" stroke="#f3c07a" stroke-width="4"/>`,
      A2: `<path d="M0 288q200-22 400 0t400-6v78H0z" fill="#e6fbff" opacity=".55"/><path d="M0 304q200-16 400 2t400-6v60H0z" fill="#5cc0d6"/><path d="M60 326h70M240 342h90M470 326h60M640 344h90" stroke="#d9f8ff" stroke-width="4" stroke-linecap="round"/>` + boat(300, 312, 1.1) + boat(560, 322, .8) + house(690, 290, .9, "#fff1d0", "#c8473f", "#57b8cc") + bamboo(40, 320, 1, "#17576a"),
      "A2+": [[90, 300, 1], [250, 318, .8], [700, 300, 1.1], [560, 322, .7]].map(([x, y, k]) => `<g transform="translate(${x} ${y}) scale(${k})"><path d="M0 0Q-6-40 4-70M0-34l-24-24M2-46l26-22" stroke="#5a2c4f" stroke-width="8" fill="none" stroke-linecap="round"/><g fill="#ffd3e2"><circle cx="4" cy="-84" r="26"/><circle cx="-26" cy="-66" r="20"/><circle cx="32" cy="-74" r="22"/></g><g fill="#ff9dbd"><circle cx="-8" cy="-76" r="9"/><circle cx="20" cy="-90" r="8"/><circle cx="34" cy="-66" r="7"/></g></g>`).join("") + house(410, 300, .95, "#fff0e0", "#8d3c63", "#ffcf6b"),
      B1: [30, 86, 130, 196, 560, 616, 668, 730, 780].map((x, i) => pine(x, 306 + (i % 3) * 12, 1 + (i % 2) * .35, i % 2 ? "#351a36" : "#5f2c4b")).join("") + house(400, 292, .85, "#ffd596", "#3c1d3a", "#fff1a8"),
      B2: `<path d="M560 130l120-20 60 130v120H540z" fill="#5547b3"/><path class="fall" d="M618 122h40l14 190h-66z" fill="#eef3ff"/><path d="M628 130v170M646 130v176" stroke="#b9c4ff" stroke-width="4" stroke-dasharray="26 14" class="flow"/><ellipse cx="640" cy="318" rx="84" ry="16" fill="#dfe6ff"/>` + [60, 120, 210, 470, 770].map((x, i) => pine(x, 316 + (i % 2) * 10, 1 + (i % 2) * .2, "#2d2473")).join(""),
      C1: [[60, 40], [130, 90], [220, 34], [300, 110], [380, 52], [470, 88], [610, 30], [690, 96], [760, 50], [180, 130], [540, 132]].map(([x, y], i) => `<path class="tw" style="animation-delay:${i * .3}s" d="M${x} ${y - 7}l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" fill="#fff3c0"/>`).join("") + `<path d="M330 170 400 70l70 100z" fill="#6a71cc"/><path d="M400 70l24 34-14-4-10 12-12-10-12 2z" fill="#fff"/><path d="M400 70V34" stroke="#fff" stroke-width="4"/><path d="M400 34h34l-8 9 8 9h-34z" fill="#ff5a4f"/>` + [0, 180, 380, 600].map((x, i) => `<path d="M${x - 30} 320q30-44 80-24 30-36 84-4 50-18 70 28v60H${x - 30}z" fill="#a9aef0" opacity="${.35 + i % 2 * .2}"/>`).join("")
    }[lv];
    return `<svg class="scn ${cls}" viewBox="${vb}" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop stop-color="${t.sky[0]}"/><stop offset="1" stop-color="${t.sky[1]}"/></linearGradient></defs>
      <rect width="800" height="360" fill="url(#${id})"/><circle cx="160" cy="104" r="76" fill="${t.sun}" opacity=".22"/>${moon ? `<path d="M176 60a46 46 0 1 0 30 62 40 40 0 1 1-30-62z" fill="${t.sun}"/>` : `<circle cx="160" cy="104" r="46" fill="${t.sun}"/>` + birds(c)}
      ${cloud(60, 60, 1.3, t.cloud, 19)}${cloud(430, 44, 1.6, t.cloud, 26)}${cloud(660, 84, 1.1, t.cloud, 22)}
      <path d="M0 232 90 168l70 46 96-92 110 98 80-52 104 74 96-104 80 66 74-40v196H0z" fill="${a}"/>
      <path d="M0 272q90-62 190-18t200-20 190 26 220-42v142H0z" fill="${b}"/><path d="M40 282q70-34 140-6M240 282q80-40 160-8M470 292q90-34 170 0" stroke="${a}" stroke-width="4" fill="none" opacity=".6" stroke-linecap="round"/>
      ${lv === "A2" ? "" : `<path d="M0 322q130-46 290-14t300-10 210 4v58H0z" fill="${c}"/>`}${extra}</svg>`;
  }
  // Nghé Mộc đứng cả người
  function body(mood = "vui", lv = "A1", size = 170) {
    const eye = mood === "mung" ? '<path d="M82 74q6-8 12 0M118 74q6-8 12 0" stroke="#1d2733" stroke-width="4.5" fill="none" stroke-linecap="round"/>' : '<g class="blk"><ellipse cx="88" cy="72" rx="5.5" ry="7" fill="#1d2733"/><ellipse cx="124" cy="72" rx="5.5" ry="7" fill="#1d2733"/><circle cx="90" cy="69" r="2" fill="#fff"/><circle cx="126" cy="69" r="2" fill="#fff"/></g>';
    const gear = { A1: '<path d="M50 46Q106-26 162 46q-56 16-112 0z" fill="#ffe2a0"/><path d="M50 46q56 16 112 0" stroke="#d99a3d" stroke-width="5" fill="none"/><path d="M106 10 80 50M106 10l26 40" stroke="#eab95f" stroke-width="2.5"/>', A2: '<path d="M64 42q42-30 84 0l8 12q-50-14-100 0z" fill="#ff7a5c"/>', "A2+": '<g fill="#ff8fb5"><circle cx="136" cy="34" r="7"/><circle cx="148" cy="28" r="7"/><circle cx="152" cy="41" r="7"/><circle cx="141" cy="46" r="7"/></g><circle cx="144" cy="37" r="6" fill="#ffd24a"/>', B1: '<path d="M72 40q34-34 68 0v8q-34-10-68 0z" fill="#3aa6a0"/><circle cx="106" cy="20" r="8" fill="#fff"/>', B2: '<path d="M76 62h28v16H80zM110 62h28l-4 16h-24z" fill="none" stroke="#ffd24a" stroke-width="5"/>', C1: '<path d="M78 40l6-28 14 16 8-22 8 22 14-16 6 28q-28-8-56 0z" fill="#ffd24a"/>' }[lv] || "";
    return `<svg class="mbody" width="${size}" height="${size}" viewBox="0 0 220 220" aria-hidden="true"><ellipse cx="116" cy="210" rx="78" ry="9" fill="#000" opacity=".16"/>
      <path class="tail" d="M184 138q28 6 22 40" stroke="#566b80" stroke-width="8" fill="none" stroke-linecap="round"/><path d="M70 120q50-22 104 4 20 12 16 50l-4 32h-24l-4-26h-50l-4 26H80l-8-34z" fill="#6f869b"/><path d="M80 196h24v12H80zM162 196h24v12h-24z" fill="#3c4b5a"/>
      <g class="hd"><path d="M70 46C46 46 36 30 44 12c6 14 16 18 34 20zM142 46c24 0 34-16 26-34-6 14-16 18-34 20z" fill="#f6e3b9"/><path d="M64 60c-18-8-28-2-32 10 14 8 24 6 34 0zM148 60c18-8 28-2 32 10-14 8-24 6-34 0z" fill="#566b80"/><path d="M106 26c32 0 46 20 44 46-2 34-16 60-44 60s-42-26-44-60c-2-26 12-46 44-46z" fill="#7d95ab"/>
      ${eye}<circle cx="74" cy="90" r="8" fill="#ff9c8c" opacity=".55"/><circle cx="138" cy="90" r="8" fill="#ff9c8c" opacity=".55"/><ellipse cx="106" cy="104" rx="30" ry="22" fill="#dbe3ea"/><circle cx="96" cy="97" r="3.4" fill="#566b80"/><circle cx="116" cy="97" r="3.4" fill="#566b80"/><path d="M95 109q11 ${mood === "mung" ? "15" : "8"} 22 0${mood === "mung" ? "z" : ""}" stroke="#1d2733" stroke-width="3.5" fill="${mood === "mung" ? "#b93a45" : "none"}" stroke-linejoin="round" stroke-linecap="round"/>
      <path d="M72 124q34 18 68 0l4 14q-38 16-76 0z" fill="#e5383b"/><path d="M126 134l16 20-22-4z" fill="#b92a2e"/>${gear}</g></svg>`;
  }
  // Mưa cánh hoa và hạt lúa
  function party(n = 44) {
    if (matchMedia("(prefers-reduced-motion:reduce)").matches) return;
    const w = document.createElement("div"); w.className = "party"; w.setAttribute("aria-hidden", "true");
    const cs = ["#ffc93c", "#ff6b57", "#2fb5c7", "#a78bfa", "#ff9ecb", "#fff0b8"];
    w.innerHTML = [...Array(n)].map((_, i) => `<i style="left:${Math.random() * 100}%;background:${cs[i % 6]};--dx:${Math.random() * 160 - 80}px;--r:${Math.random() * 900 - 450}deg;animation-delay:${Math.random() * .5}s;animation-duration:${1.6 + Math.random() * 1.4}s"></i>`).join("");
    document.body.appendChild(w); setTimeout(() => w.remove(), 3800);
  }
  // Hình cho từ cụ thể ở level thấp
  const PIC = { family: "👨‍👩‍👧", breakfast: "🍳", kitchen: "🍽️", weather: "🌦️", tired: "😪", hungry: "😋", hospital: "🏥", market: "🧺", ticket: "🎫", buy: "🛍️", cook: "👩‍🍳", clothes: "👕", bridge: "🌉", rice: "🍚", umbrella: "☂️", window: "🪟", station: "🚉", teacher: "👩‍🏫", thirsty: "🥤", clean: "🧹", slow: "🐢", quiet: "🤫", heavy: "🏋️", happy: "😄", swim: "🏊", drive: "🚗", listen: "🎧", learn: "📖", river: "🏞️", birthday: "🎂", hobby: "🎣", early: "🌅", crowded: "👥", delicious: "🍜", environment: "🌍", journey: "🧭", noisy: "📢", receipt: "🧾", souvenir: "🎁", healthy: "🥗", exhausted: "🥵", pollution: "🏭", "traffic jam": "🚦", dangerous: "⚠️", luggage: "🧳", weight: "⚖️", festival: "🏮", boring: "🥱", spicy: "🌶️", modern: "🏙️", lazy: "🦥", save: "🐷", repair: "🔧", passenger: "💺" };
  return { TH, scene, body, party, PIC };
})();
