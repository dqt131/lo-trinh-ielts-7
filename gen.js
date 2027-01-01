// Bộ sinh câu hỏi: mỗi lần gọi ghép ra một câu mới, không dùng bộ đề cố định.
// Thuần dữ liệu (không đụng tới giao diện) để kiểm thử được bằng Node.
window.GEN = (() => {
  const R = a => a[Math.floor(Math.random() * a.length)];
  const mix = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const uniq = a => [...new Set(a)];
  const up = s => s[0].toUpperCase() + s.slice(1);

  // ---------- Nguyên liệu ghép câu ----------
  const S1 = ["She", "He", "My brother", "Lan", "Minh", "Our neighbour", "My aunt"];
  const SP = ["They", "We", "My parents", "The students", "My friends", "Lan and Minh"];
  const PLACES = ["Hue", "Da Nang", "Hanoi", "Can Tho", "London", "Singapore"];
  // gốc, -s, -ing, quá khứ, V3, tân ngữ
  const A = [["play", "plays", "playing", "played", "played", "tennis"], ["cook", "cooks", "cooking", "cooked", "cooked", "dinner"], ["write", "writes", "writing", "wrote", "written", "a letter"],
    ["drink", "drinks", "drinking", "drank", "drunk", "green tea"], ["watch", "watches", "watching", "watched", "watched", "a film"], ["clean", "cleans", "cleaning", "cleaned", "cleaned", "the kitchen"],
    ["buy", "buys", "buying", "bought", "bought", "fresh fruit"], ["take", "takes", "taking", "took", "taken", "a taxi"], ["make", "makes", "making", "made", "made", "a cake"],
    ["eat", "eats", "eating", "ate", "eaten", "noodles"], ["wash", "washes", "washing", "washed", "washed", "the dishes"], ["draw", "draws", "drawing", "drew", "drawn", "a map"],
    ["sing", "sings", "singing", "sang", "sung", "a song"], ["ride", "rides", "riding", "rode", "ridden", "a bike"]];
  const act = () => { const [b, s, g, p, v3, o] = R(A); return { b, s, g, p, v3, o }; };
  // q có ___, a là đáp án, w là các đáp án sai, why giải thích, h là gợi ý khi phải tự gõ
  const Q = (q, a, w, why, h) => ({ q, a, w: uniq(w).filter(x => x !== a), why, h });

  const G = {
    "a1-be": () => { const [s, a] = R([["I", "am"], ["You", "are"], ...S1.map(x => [x, "is"]), ...SP.map(x => [x, "are"]), ["The food", "is"], ["These shoes", "are"]]);
      const thing = /food|shoes/.test(s), c = thing ? R(["very good", "too expensive", "on the table"]) : R(["very busy today", "at home now", "from Vietnam", "ready for the test", "not hungry", "late again"]);
      return Q(`${s} ___ ${c}.`, a, ["am", "is", "are"], `Chủ ngữ "${s}" đi với "${a}".`, "be"); },
    "a1-ps": () => { const v = act(), t = R(["every day", "every week", "on Sundays", "after work"]), one = R([true, false]), s = R(one ? S1 : SP), m = R([0, 1, 2]);
      if (m === 0) return one ? Q(`${s} ___ ${v.o} ${t}.`, v.s, [v.b, v.g], `"${s}" là ngôi thứ ba số ít nên động từ thêm -s/-es: ${v.s}.`, v.b) : Q(`${s} ___ ${v.o} ${t}.`, v.b, [v.s, v.g], `"${s}" là số nhiều nên giữ động từ nguyên mẫu: ${v.b}.`, v.b);
      if (m === 1) return Q(`${s} ___ ${v.b} ${v.o} ${t}.`, one ? "doesn't" : "don't", ["doesn't", "don't", one ? "isn't" : "aren't"], `Phủ định hiện tại đơn: ${one ? "he/she/it + doesn't" : "số nhiều + don't"} + động từ nguyên mẫu.`);
      const l = /^(She|He|They|We|My|Our|The)/.test(s) ? s[0].toLowerCase() + s.slice(1) : s;
      return Q(`___ ${l} ${v.b} ${v.o} ${t}?`, one ? "Does" : "Do", ["Does", "Do", one ? "Is" : "Are"], `Câu hỏi hiện tại đơn dùng ${one ? "Does với ngôi thứ ba số ít" : "Do với số nhiều"}.`); },
    "a1-pc": () => { const v = act(), one = R([true, false]), s = R(one ? S1 : SP), be = one ? "is" : "are", no = one ? "are" : "is";
      return Q(R([`Look! ${s} ___ ${v.o}.`, `${s} ___ ${v.o} at the moment.`, `${s} ___ ${v.o} right now.`]), `${be} ${v.g}`, [`${no} ${v.g}`, v.g, `${be} ${v.b}`], `Việc đang diễn ra: ${be} + V-ing.`, v.b); },
    "a1-art": () => { const m = R([0, 1, 2]);
      if (m === 0) { const n = R(["engineer", "artist", "actor", "English teacher", "architect"]); return Q(`${R(S1)} is ___ ${n}.`, "an", ["a"], `"${n}" bắt đầu bằng âm nguyên âm nên dùng "an".`); }
      if (m === 1) { const n = R(["nurse", "farmer", "university student", "driver", "European chef", "doctor"]); return Q(`${R(S1)} is ___ ${n}.`, "a", ["an"], `"${n}" bắt đầu bằng âm phụ âm nên dùng "a".`); }
      const [n, r] = R([["sun", "is very bright today"], ["moon", "is full tonight"], ["sky", "is grey this morning"], ["Earth", "goes around the sun"]]); return Q(`___ ${n} ${r}.`, "The", ["A", "An"], `Chỉ có một "${n}" nên dùng "the".`); },
    "a1-there": () => { const one = R([true, false]), p = R(["in the room", "near my house", "on the table", "in the picture"]), n = one ? R(["a clock", "a big box", "some water", "a red flower"]) : R(["two lamps", "many people", "three cups", "some flowers"]);
      return R([true, false]) ? Q(`There ___ ${n} ${p}.`, one ? "is" : "are", ["is", "are", "have"], `"${n}" là ${one ? "số ít hoặc không đếm được nên dùng is" : "số nhiều nên dùng are"}.`)
        : Q(`___ there ${n.replace("some", "any")} ${p}?`, one ? "Is" : "Are", ["Is", "Are", "Do"], `Câu hỏi: ${one ? "Is" : "Are"} there + ${one ? "số ít/không đếm được" : "số nhiều"}.`); },
    "a2-past": () => { const v = act(), s = R([...S1, ...SP]), one = S1.includes(s), t = R(["yesterday", "last night", "two days ago", "last Sunday"]);
      return R([0, 0, 1]) ? Q(`${s} ___ ${v.b} ${v.o} ${t}.`, "didn't", [one ? "doesn't" : "don't", one ? "wasn't" : "weren't"], `Phủ định quá khứ: didn't + động từ nguyên mẫu.`)
        : Q(`${s} ___ ${v.o} ${t}.`, v.p, [one ? v.s : v.b, v.g, ...(v.v3 !== v.p ? [v.v3] : [])], `"${t}" là quá khứ nên dùng thì quá khứ đơn: ${v.b} → ${v.p}.`, v.b); },
    "a2-comp": () => { const [b, er, est] = R([["cheap", "cheaper", "cheapest"], ["heavy", "heavier", "heaviest"], ["big", "bigger", "biggest"], ["good", "better", "best"], ["bad", "worse", "worst"], ["expensive", "more expensive", "most expensive"], ["beautiful", "more beautiful", "most beautiful"], ["comfortable", "more comfortable", "most comfortable"]]), n = R(["bag", "chair", "car", "table", "sofa"]);
      return R([true, false]) ? Q(`This ${n} is ___ than that one.`, er, [est, b], `Có "than" là so sánh hơn: ${b} → ${er}.`, b) : Q(`This is the ___ ${n} in the shop.`, est, [er, `more ${b}`], `Có "the ... in" là so sánh nhất: ${b} → ${est}.`, b); },
    "a2-pastc": () => { const v = act(), one = R([true, false]), s = R(one ? S1 : SP), be = one ? "was" : "were";
      return Q(`${s} ___ ${v.o} when ${R(["I arrived", "the phone rang", "the lights went out", "it started to rain"])}.`, `${be} ${v.g}`, [`${one ? "were" : "was"} ${v.g}`, `${one ? "is" : "are"} ${v.g}`], `Việc đang diễn ra thì việc khác xen vào: ${be} + V-ing.`, v.b); },
    "a2-modal": () => R([
      () => Q(`You ___ ${R(["smoke", "park", "swim", "take photos"])} here. It's forbidden.`, "mustn't", ["don't have to", "should"], "Bị cấm thì dùng mustn't. Don't have to nghĩa là không cần."),
      () => Q(`Tomorrow is a holiday, so I ___ ${R(["get up early", "go to school", "wear a uniform", "work"])}.`, "don't have to", ["mustn't", "must"], "Không bắt buộc thì dùng don't have to."),
      () => Q(`You look ${R(["tired", "ill", "pale"])}. You ___ ${R(["get some rest", "see a doctor", "go home early"])}.`, "should", ["shouldn't", "should to"], "Lời khuyên: should + động từ nguyên mẫu, không có to."),
      () => Q(`${R(S1)} ___ ${R(["wear a uniform", "start at six", "speak English"])} at work.`, "has to", ["have to", "must to"], "Ngôi thứ ba số ít: has to.")])(),
    "a2-fut": () => R([
      () => { const [a, b] = R([["It's cold in here.", "close the window"], ["This bag looks heavy.", "carry it for you"], ["The phone is ringing.", "answer it"], ["You dropped your pen.", "pick it up"]]); return Q(`${a} I ___ ${b}.`, "will", ["will to", "going to"], "Quyết định ngay lúc nói: will + động từ nguyên mẫu."); },
      () => { const s = R(SP); return Q(`The tickets are booked. ${s} ___ visit ${R(PLACES)} next month.`, "are going to", ["going to", "will to"], "Kế hoạch đã định: be going to + động từ nguyên mẫu."); },
      () => { const [s, be] = R([["I", "am"], ["She", "is"], ["He", "is"]]); return Q(`${s} ___ going to ${R(["buy a new bike", "study tonight", "call the doctor"])}.`, be, ["will", "do"], `Cấu trúc: ${s} ${be} going to + động từ.`); }])(),
    "b1-pp": () => R([
      () => { const f = R([true, false]), s = R(SP); return Q(`${s} have lived in ${R(PLACES)} ___ ${f ? R(["five years", "a long time", "six months"]) : R(["2019", "last winter", "they got married"])}.`.replace(/^We (.*)they got/, "We $1we got"), f ? "for" : "since", ["for", "since", "during"], f ? "for + khoảng thời gian." : "since + mốc thời gian bắt đầu."); },
      () => { const v = act(); return Q(`Have you ever ___ ${v.o}?`, v.v3, [v.b, v.g, ...(v.p !== v.v3 ? [v.p] : [])], `Hiện tại hoàn thành dùng V3: ${v.b} → ${v.v3}.`, v.b); },
      () => Q(`${R(S1)} ___ to ${R(PLACES)} in ${R([2012, 2016, 2020])}.`, "moved", ["has moved", "has been moving"], "Có năm cụ thể trong quá khứ nên dùng quá khứ đơn.", "move"),
      () => { const v = act(), s = R(S1); return Q(`${s} ___ just ${v.v3} ${v.o}.`, "has", ["have", "is"], "Ngôi thứ ba số ít: has + just + V3."); }])(),
    "b1-cond": () => { const [b, p, o] = R([["take", "took", "a taxi"], ["stay", "stayed", "at home"], ["call", "called", "my sister"], ["cook", "cooked", "something simple"]]); return R([
      () => Q(`If ${R(["it rains tomorrow", "the bus is late", "the café is closed"])}, I ___ ${o}.`, `will ${b}`, [`would ${b}`, p], "Điều kiện loại 1: if + hiện tại đơn, will + động từ.", b),
      () => Q(`If I had more ${R(["time", "money", "energy"])}, I ___ ${R(["a boat", "a piano", "a small farm"])}.`, "would buy", ["will buy", "bought"], "Điều kiện loại 2: if + quá khứ đơn, would + động từ.", "buy"),
      () => Q(`If I ___ ${R(["you", "rich", "taller", "younger"])}, I would ${R(["join the team", "say yes", "take the job"])}.`, "were", ["am", "will be"], "Giả định trái hiện tại: dùng were cho mọi ngôi.", "be"),
      () => { const s = R(["she", "he", "my brother"]); return Q(`If ${s} ___ hard, ${s === "my brother" ? "he" : s} will pass.`, "studies", ["will study", "would study"], "Sau if loại 1 dùng hiện tại đơn, không dùng will.", "study"); }])(); },
    "b1-pass": () => { const [s, be, v3, act1, t] = R([["This bridge", "was", "built", "built", "in 1998"], ["The letters", "were", "written", "wrote", "last week"], ["These photos", "were", "taken", "took", "in Hue"], ["The window", "was", "broken", "broke", "last night"], ["Coffee", "is", "grown", "grows", "in this area every year"], ["English", "is", "spoken", "speaks", "in many countries"], ["The rooms", "are", "cleaned", "clean", "every morning"], ["The winner", "will be", "chosen", "will choose", "next Friday"], ["The results", "will be", "announced", "will announce", "tomorrow"]]);
      return Q(`${s} ___ ${t}.`, `${be} ${v3}`, [act1, `${be} ${({ built: "building", written: "writing", taken: "taking", broken: "breaking", grown: "growing", spoken: "speaking", cleaned: "cleaning", chosen: "choosing", announced: "announcing" })[v3]}`].filter(x => !/growing|breaking/.test(x)), `Chủ ngữ nhận hành động nên dùng bị động: ${be} + V3.`); },
    "b1-rep": () => { const [s, l] = R([["She", "she"], ["He", "he"], ["Lan", "she"], ["Minh", "he"]]), v = act(); return R([
      () => Q(`"I am ${R(["tired", "busy", "lost", "ready"])}." → ${s} said that ${l} ___.`.replace(/"I am (\w+)\.(.*)___\./, '"I am $1.$2___ $1.'), "was", ["is", "be"], "Tường thuật lùi thì: am → was.", "be"),
      () => Q(`"I will ${v.b} ${v.o}." → ${s} said that ${l} ___ ${v.b} ${v.o}.`, "would", ["will", "has"], "Tường thuật lùi thì: will → would."),
      () => Q(`"Do you like ${R(["jazz", "fish", "football", "coffee"])}?" → ${s} asked me ___ I liked it.`, "if", ["that", "do"], "Câu hỏi có/không khi tường thuật dùng if hoặc whether."),
      () => Q(`"I can ${v.b} ${v.o}." → ${s} said that ${l} ___ ${v.b} ${v.o}.`, "could", ["can", "is"], "Tường thuật lùi thì: can → could.")])(); },
    "b1-ger": () => { const v = act(), s = R([...S1, ...SP]); return R([
      () => { const k = R(["enjoyed", "avoided", "finished", "suggested", "kept"]); return Q(`${s} ${k} ___ ${v.o}.`, v.g, [`to ${v.b}`, v.b], `Sau "${k}" dùng V-ing.`, v.b); },
      () => { const k = R(["wanted", "decided", "hoped", "planned", "refused", "agreed"]); return Q(`${s} ${k} ___ ${v.o}.`, `to ${v.b}`, [v.g, v.b], `Sau "${k}" dùng to + động từ.`, v.b); },
      () => { const k = R(["is good at", "is interested in", "is tired of"]); return Q(`${R(S1)} ${k} ___ ${v.o}.`, v.g, [`to ${v.b}`, v.b], `Sau giới từ "${k.split(" ").pop()}" luôn là V-ing.`, v.b); }])(); },
    "b2-cond3": () => R([
      () => { const [v3, b, r] = R([["left", "leave", "earlier"], ["studied", "study", "harder"], ["checked", "check", "the map"], ["asked", "ask", "for help"], ["saved", "save", "more money"]]); return Q(`If we ___ ${r}, we would have avoided the problem.`, `had ${v3}`, [`would have ${v3}`, `have ${v3}`], "Điều kiện loại 3: if + had V3, would have V3.", b); },
      () => { const [c, v3, b, r] = R([["had run faster", "caught", "catch", "the train"], ["had booked early", "got", "get", "better seats"], ["had trained more", "won", "win", "the match"], ["had called us", "heard", "hear", "the news"]]); return Q(`If they ${c}, they ___ ${r}.`, `would have ${v3}`, [`will ${b}`, `had ${v3}`], "Kết quả trái với quá khứ: would have + V3.", b); },
      () => { const [c, r] = R([["had studied medicine", "a doctor"], ["had grown up in Paris", "fluent in French"], ["hadn't missed the flight", "on the beach"], ["had slept well", "less tired"]]); return Q(`If I ${c}, I ___ ${r} now.`, "would be", ["would have been", "had been"], "Điều kiện hỗn hợp: quá khứ khác đi thì hiện tại (now) would + động từ.", "be"); }])(),
    "b2-future": () => { const v = act(), s = R([...S1, ...SP]); return R([
      () => { const [v3, g, b, o] = R([["finished", "finishing", "finish", "the course"], ["saved", "saving", "save", "enough money"], ["built", "building", "build", "a new house"], ["written", "writing", "write", "two books"]]); return Q(`By ${R(["next June", "2035", "the end of the year"])}, ${s.replace(/^(She|He|They|We|My|Our|The)\b/, x => x.toLowerCase())} ___ ${o}.`, `will have ${v3}`, [`has ${v3}`, `will have ${g}`], "By + mốc tương lai: will have + V3.", b); },
      () => Q(`This time tomorrow, ${s.replace(/^(She|He|They|We|My|Our|The)\b/, x => x.toLowerCase())} ___ ${v.o}.`, `will be ${v.g}`, [`will ${v.g}`, `will been ${v.g}`], "Đang diễn ra tại một thời điểm tương lai: will be + V-ing.", v.b)])(); },
    "b2-rel": () => { const p = R(["woman", "man", "teacher", "doctor", "student"]); return R([
      () => Q(`The ${p} ___ ${R(["lives next door", "helped me", "works upstairs", "called you"])} is very kind.`, "who", ["which", "whose"], "Thay cho người làm chủ ngữ: who."),
      () => Q(`The ${p} ___ ${R(["bike", "phone", "car", "wallet"])} was stolen called the police.`, "whose", ["who", "which"], "Chỉ sở hữu: whose + danh từ."),
      () => Q(`${R(["My laptop", "This phone", "Our fridge"])}, ___ I bought last year, is already broken.`.replace("Our fridge, ___ I", "Our fridge, ___ we"), "which", ["that", "who"], "Mệnh đề có dấu phẩy: dùng which, không dùng that."),
      () => Q(`This is the ${R(["café", "school", "village", "park"])} ___ we first met.`, "where", ["which", "who"], "Chỉ nơi chốn: where + mệnh đề đầy đủ.")])(); },
    "b2-link": () => { const [c, n] = R([["it was raining heavily", "the heavy rain"], ["the costs were high", "the high costs"], ["the road was closed", "the closed road"], ["the staff were ill", "staff illness"]]), r = R(["the event went ahead", "everyone had fun", "they finished on time", "nobody complained"]); return R([
      () => Q(`___ ${c}, ${r}.`, "Although", ["Despite", "However"], "Although + mệnh đề (có chủ ngữ và động từ)."),
      () => Q(`___ ${n}, ${r}.`, "Despite", ["Although", "However"], "Despite + danh từ hoặc V-ing."),
      () => Q(`The event was cancelled ___ ${n}.`, "because of", ["because", "although"], "Because of + danh từ."),
      () => Q(`The event was cancelled ___ ${c}.`, "because", ["because of", "despite"], "Because + mệnh đề."),
      () => { const [a, b] = R([["Cars are convenient", "they pollute the air"], ["The plan is cheap", "it will take years"], ["City life is exciting", "it can be lonely"]]); return Q(`${a}. ___, ${b}.`, "However", ["Although", "Despite"], "However đứng đầu câu, theo sau là dấu phẩy."); }])(); },
    "b2-passrep": () => R([
      () => { const [v3, s, g] = R([["believed", "believes", "believing"], ["said", "says", "saying"], ["thought", "thinks", "thinking"], ["known", "knows", "knowing"]]); return Q(`It ___ that ${R(["sleep improves memory", "trees cool the city", "music helps learning", "habits shape health"])}.`, `is ${v3}`, [s, `is ${g}`], `Nêu ý kiến chung: It is ${v3} that + mệnh đề.`); },
      () => Q(`${R(["He", "She", "The chef", "The author"])} is ${R(["said", "believed", "thought"])} ___ ${R(["very rich", "a genius", "in Canada now"])}.`, "to be", ["being", "be"], "S + is said/believed + to V.", "be"),
      () => { const [v3, b, o] = R([["cut", "cut", "500 jobs"], ["opened", "open", "ten stores"], ["lost", "lose", "a large sum"]]); return Q(`The company is reported ___ ${o} last year.`, `to have ${v3}`, [`to ${b}`, `having ${v3}`], "Việc đã xảy ra trước đó: to have + V3.", b); }])(),
    "c1-inv": () => R([
      () => { const [s, h] = R([["I", "have"], ["we", "have"], ["they", "have"], ["she", "has"], ["he", "has"]]); return Q(`${R(["Never", "Rarely", "Seldom"])} ___ such ${R(["a beautiful view", "strong support", "a clear answer", "careless work"])}.`, `${h} ${s} seen`, [`${s} ${h} seen`, `${s} saw`], "Trạng từ phủ định đứng đầu câu: đảo trợ động từ lên trước chủ ngữ."); },
      () => { const v = act(), s = R(["she", "he"]); return Q(`Not only ___ ${v.o}, but ${s} also ${R(["helps others", "works at night", "teaches yoga"])}.`, `does ${s} ${v.b}`, [`${s} ${v.s}`, `${s} does ${v.b}`], "Not only đứng đầu: đảo does lên trước chủ ngữ."); },
      () => { const [s, v] = R([["I", "arrived"], ["we", "sat down"], ["she", "left"]]), k = R([["No sooner", "than"], ["Hardly", "when"]]); return Q(`${k[0]} ___ ${k[1]} ${R(["it started to rain", "the phone rang", "the lights went out"])}.`, `had ${s} ${v}`, [`${s} had ${v}`, `did ${s} ${v}`], `${k[0]} + had + S + V3 + ${k[1]}.`); },
      () => Q(`Only ${R(["then", "later", "after the meeting"])} ___ the problem.`, "did I understand", ["I understood", "I did understand"], "Only + thời gian đứng đầu câu: đảo ngữ ở mệnh đề chính.")])(),
    "c1-subj": () => { const k = R(["It is essential that", "It is vital that", "It is crucial that", "They recommended that", "She insisted that"]), s = R(["he", "the company", "every student", "the manager"]), [b, v, o] = R([["attend", "attends", "the meeting"], ["review", "reviews", "the rules"], ["submit", "submits", "the form"], ["be", "is", "on time"], ["take", "takes", "a break"]]);
      return Q(`${k} ${s} ___ ${o}.`, b, [v, `to ${b}`], `Thể giả định sau "${k}": động từ nguyên mẫu, không chia.`); },
    "c1-cleft": () => R([
      () => Q(`It was ${R(["my mother", "Lan", "my first teacher", "my uncle"])} ___ ${R(["taught me to swim", "found the keys", "paid the bill"])}.`, "who", ["which", "what"], "Nhấn mạnh người: It was + người + who."),
      () => Q(`___ I ${R(["enjoy most", "need now", "find difficult", "remember best"])} is ${R(["the silence", "his advice", "the last part"])}.`, "What", ["That", "It"], "What + S + V làm chủ ngữ để nhấn mạnh."),
      () => Q(`It was in ${R([2015, 2008, ...PLACES])} ___ we first met.`, "that", ["which", "what"], "Nhấn mạnh thời gian, nơi chốn: It was ... that.")])(),
    "c1-nom": () => R([
      () => { const [n, a, b] = R([["rise", "rose", "risen"], ["fall", "fell", "fallen"], ["reduction", "reduce", "reduced"], ["improvement", "improve", "improved"]]); return Q(`There was a ${R(["sharp", "steady", "slight", "dramatic"])} ___ in ${R(["air quality", "sales", "exam scores"])}.`, n, [a, b], `Sau "a + tính từ" cần danh từ: ${n}.`); },
      () => { const [n, a, b, r] = R([["construction", "construct", "constructed", "of the airport took six years"], ["introduction", "introduce", "introduced", "of new rules caused anger"], ["development", "develop", "developed", "of the vaccine was quick"], ["destruction", "destroy", "destroyed", "of forests must stop"], ["decision", "decide", "decided", "to close the school was unpopular"], ["arrival", "arrive", "arrived", "of tourists changed the village"], ["importance", "important", "importantly", "of sleep is often ignored"]]); return Q(`The ___ ${r}.`, n, [a, b], `Cần danh từ làm chủ ngữ: ${a} → ${n}.`, a); }])(),
    "c1-part": () => R([
      () => { const [v, b, o] = R([["finished", "finish", "the report"], ["locked", "lock", "the door"], ["paid", "pay", "the bill"], ["read", "read", "the letter"]]); return Q(`___ ${o}, she went home.`, `Having ${v}`, [up(v), `Have ${v}`], "Việc xảy ra trước, cùng chủ ngữ: Having + V3.", b); },
      () => { const [a, w, r] = R([["Built", "Building", "in 1890, the house is now a museum"], ["Written", "Writing", "in simple English, the book is easy to follow"], ["Located", "Locating", "near the sea, the hotel is always full"], ["Surrounded", "Surrounding", "by hills, the town is very quiet"]]); return Q(`___ ${r}.`, a, [w, `Having ${a.toLowerCase()}`], "Chủ ngữ nhận hành động: dùng V3."); },
      () => { const [a, w, x, r] = R([["Living", "Lived", "Lives", "abroad, he learnt to cook"], ["Feeling", "Felt", "Feels", "tired, she went to bed early"], ["Knowing", "Known", "Knows", "the area well, he found a shortcut"]]); return Q(`___ ${r}.`, a, [w, x], "Chủ ngữ tự làm hành động: dùng V-ing."); }])()
  };

  // ---------- Tiện ích so khớp ----------
  const norm = s => String(s).toLowerCase().replace(/[’‘]/g, "'").replace(/\bcan't\b/g, "can not").replace(/\bcannot\b/g, "can not").replace(/\bwon't\b/g, "will not").replace(/n't\b/g, " not").replace(/'m\b/g, " am").replace(/'re\b/g, " are").replace(/'ll\b/g, " will").replace(/'ve\b/g, " have").replace(/[^\p{L}\p{N}' ]/gu, " ").replace(/\s+/g, " ").trim();
  const dist = (a, b) => { let p = [...Array(b.length + 1).keys()]; for (let i = 1; i <= a.length; i++) { const c = [i]; for (let j = 1; j <= b.length; j++) c[j] = Math.min(p[j] + 1, c[j - 1] + 1, p[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); p = c; } return p[b.length]; };
  // "ok" đúng, "near" sai một lỗi chính tả nhỏ, "no" sai
  function check(given, accept, loose) {
    const g = norm(given); if (!g) return "no";
    if (accept.some(a => norm(a) === g)) return "ok";
    return loose && accept.some(a => { const n = norm(a); return n.length >= 6 && dist(n, g) <= (n.length > 20 ? 2 : 1); }) ? "near" : "no";
  }
  const toks = s => s.split(/\s+/);
  const gloss = w => w[2].toLowerCase().split(/[,;(]/).map(x => x.trim()).filter(Boolean);
  const clash = (a, b) => a[0] === b[0] || gloss(a).some(x => gloss(b).some(y => x === y || x.includes(y) || y.includes(x)));
  const escRe = s => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

  // ---------- Dựng câu hỏi về một từ ----------
  // env: { words: [...], audio, mic }
  function others(w, env, n) {
    const ok = mix(env.words).filter(x => !clash(w, x)), same = ok.filter(x => x[1][0] === w[1][0]), out = [];
    for (const x of same.concat(ok)) { if (!out.some(y => clash(x, y))) out.push(x); if (out.length === n) break; }
    return out;
  }
  const opts = (right, wrong) => { const o = mix([right, ...wrong]); return { o, a: o.indexOf(right) }; };
  const W = {
    en2vi: (w, e) => ({ ask: "Từ này nghĩa là gì?", big: w[0], say: w[0], ...opts(w[2], others(w, e, 3).map(x => x[2])), ui: "pick" }),
    vi2en: (w, e) => ({ ask: "Chọn từ tiếng Anh đúng nghĩa", big: w[2], ...opts(w[0], others(w, e, 3).map(x => x[0])), ui: "pick", sayOpt: true }),
    hear: (w, e) => e.audio && ({ ask: "Nghe và chọn nghĩa", audio: w[0], ...opts(w[2], others(w, e, 2).map(x => x[2])), ui: "pick", reveal: w[0] }),
    judge: (w, e) => { const t = R([true, false]), m = t ? w[2] : others(w, e, 1)[0][2]; return { ask: "Cặp này đúng hay sai?", big: `${w[0]} = ${m}`, o: ["Đúng", "Sai"], a: t ? 0 : 1, ui: "pick", reveal: `${w[0]}: ${w[2]}` }; },
    cloze: (w, e) => { const re = new RegExp(`\\b${escRe(w[0])}\\b`, "i"); return re.test(w[3]) && ({ ask: "Điền từ còn thiếu", text: w[3].replace(re, "___"), hint: w[2], ...opts(w[0], others(w, e, 3).map(x => x[0])), ui: "pick", full: w[3] }); },
    type: w => { const re = new RegExp(`\\b${escRe(w[0])}\\b`, "i"); return re.test(w[3]) && ({ ask: "Gõ từ còn thiếu", text: w[3].replace(re, "___"), hint: `${w[2]} · bắt đầu bằng "${w[0][0]}", ${w[0].length} chữ`, accept: [w[0]], ui: "type", full: w[3] }); },
    spell: w => w[0].length >= 4 && w[0].length <= 11 && !/ /.test(w[0]) && ({ ask: "Xếp chữ cái thành từ", big: w[2], tiles: mix([...w[0]]), join: "", accept: [w[0]], ui: "tiles" }),
    order: w => orderQ(w[3]),
    dictate: (w, e) => e.audio && toks(w[3]).length <= 8 && ({ ask: "Nghe và gõ lại cả câu", audio: w[3], accept: [w[3]], ui: "type", reveal: w[3] }),
    speak: (w, e) => e.mic && toks(w[3]).length <= 9 && ({ ask: "Đọc to câu này", big: w[3], say: w[3], accept: [w[3]], ui: "speak" })
  };
  function orderQ(s) {
    const t = toks(s); if (t.length < 4 || t.length > 9 || /["→]/.test(s) || /[.?!]\s/.test(s)) return null;
    let m = mix(t); if (m.join(" ") === s) m = mix(t);
    return { ask: "Xếp thành câu đúng", tiles: m, join: " ", accept: [s], ui: "tiles", full: s };
  }
  const M = {
    gap: g => ({ ask: "Chọn đáp án đúng", text: g.q, ...opts(g.a, mix(g.w).slice(0, 3)), ui: "pick", why: g.why, full: g.q.replace("___", g.a) }),
    write: g => g.h && ({ ask: "Viết dạng đúng của từ", text: g.q, hint: `dùng "${g.h}"`, accept: [g.a], ui: "type", why: g.why, full: g.q.replace("___", g.a) }),
    fix: g => { const w = g.w.filter(x => !/ /.test(x)); if (/ /.test(g.a) || !w.length || /→/.test(g.q)) return null; const pre = toks(g.q), i = pre.findIndex(x => x.includes("___")), bad = R(w);
      pre[i] = pre[i].replace("___", bad); return { ask: "Chạm vào từ sai trong câu", words: pre, a: i, ui: "tap", why: g.why, full: g.q.replace("___", g.a) }; },
    order: g => { const x = orderQ(g.q.replace("___", g.a)); return x && { ...x, why: g.why }; }
  };
  const weight = { en2vi: 2, vi2en: 2, cloze: 3, type: 3, hear: 2, spell: 2, order: 2, dictate: 2, speak: 1, judge: 1, gap: 4, write: 3, fix: 3 };

  let last = "";
  // Chọn dạng ngẫu nhiên, tránh trùng dạng vừa ra và tránh câu đã gặp gần đây
  function choose(table, arg, env, only, seen) {
    let fallback = null;
    for (let n = 0; n < 40; n++) {
      const ks = Object.keys(table).filter(k => !only || only.includes(k)), bag = ks.flatMap(k => Array(weight[k] || 1).fill(k)), k = R(bag);
      const q = table[k](typeof arg === "function" ? arg() : arg, env);
      if (!q) continue;
      q.kind = k; q.sig = k + "|" + (q.full || q.big || q.audio || q.text || q.accept[0]);
      fallback = fallback || q;
      if (k === last && ks.length > 1 && n < 30) continue;
      if (seen && seen.has(q.sig) && n < 30) continue;
      last = k; return q;
    }
    return fallback;
  }
  const word = (w, env, only, seen) => choose(W, w, env, only, seen);
  const grammar = (id, env, only, seen) => choose(M, G[id], env, only, seen);

  function match(ws) { const s = []; for (const w of mix(ws)) { if (!s.some(x => clash(x, w))) s.push(w); if (s.length === 5) break; } return s.length >= 3 && { ask: "Nối từ với nghĩa", ui: "match", pairs: s.map(w => [w[0], w[2]]), kind: "match", sig: "match|" + s.map(w => w[0]).sort().join() }; }
  function pair(list, seen) {
    const p = R(mix(list).filter(x => !seen || !seen.has("pair|" + x[0])).concat(list).slice(0, 3)), t = toks(p[0].replace(/[.?!]$/, "")), have = t.map(x => x.toLowerCase().replace(/,/g, ""));
    const extra = mix(uniq(list.filter(x => x !== p).flatMap(x => toks(x[0].replace(/[.,?!]/g, "")))).filter(x => !have.includes(x.toLowerCase()) && x.toLowerCase() !== "i")).slice(0, 3);
    return { ask: "Dịch sang tiếng Anh", big: p[1], tiles: mix(t.map(x => x.replace(/,$/, "")).concat(extra)), join: " ", accept: [p[0], ...p.slice(2)], ui: "tiles", full: p[0], kind: "pair", sig: "pair|" + p[0] };
  }
  function dialog(list, env, seen) { const d = R(mix(list).filter(x => !seen || !seen.has("dialog|" + x[0])).concat(list).slice(0, 3)); return { ask: "Chọn câu đáp phù hợp", ...(env.audio && R([true, false]) ? { audio: d[0], reveal: d[0] } : { big: d[0], say: d[0] }), ...opts(d[1], d.slice(2)), ui: "pick", kind: "dialog", sig: "dialog|" + d[0] }; }
  function read(r) { return r.q.map(q => ({ ask: r.t, passage: r.p, text: q[0], ...(["True", "False", "Not given"].includes(q[1]) ? { o: ["True", "False", "Not given"], a: ["True", "False", "Not given"].indexOf(q[1]) } : opts(q[1], q.slice(2))), ui: "pick", kind: "read", sig: "read|" + q[0] })); }

  return { R, mix, G, W, M, word, grammar, match, pair, dialog, read, check, norm, clash, toks };
})();
