// Bậc Pre-Intermediate (A2+), nằm giữa Elementary và Intermediate. Nội dung viết riêng cho app.
LEVELS.splice(2, 0, { id: "A2+", name: "Pre-Intermediate", vi: "Tiền trung cấp", band: "IELTS 3.5 – 4.0", goal: "Nói về thói quen xưa và nay, số lượng, mục đích và mô tả cách làm một việc." });
PLACEMENT.splice(12, 0,
  { lv: "A2+", q: "I ___ to live near the sea when I was a child.", o: ["use", "used", "was used", "using"], a: 1 },
  { lv: "A2+", q: "There isn't ___ milk left in the fridge.", o: ["many", "few", "much", "a few"], a: 2 },
  { lv: "A2+", q: "This coffee is ___ hot to drink.", o: ["enough", "too", "so much", "very much"], a: 1 },
  { lv: "A2+", q: "She speaks French very ___.", o: ["good", "fluent", "well", "better"], a: 2 },
  { lv: "A2+", q: "I went to the bank ___ some money.", o: ["get", "for get", "to get", "getting"], a: 2 },
  { lv: "A2+", q: "\"Nearly\" is closest in meaning to:", o: ["almost", "never", "exactly", "usually"], a: 0 });
VOCAB["A2+"] = [
  ["allow", "v", "cho phép", "They don't allow pets in the hotel."], ["argue", "v", "cãi nhau", "My neighbours argue every night."], ["attend", "v", "tham dự", "I attend an evening class on Tuesdays."],
  ["believe", "v", "tin", "I believe you can do it."], ["choose", "v", "lựa chọn", "You can choose any seat."], ["earn", "v", "kiếm (tiền)", "Nurses should earn more money."],
  ["guess", "v", "đoán", "Can you guess my age?"], ["lend", "v", "cho mượn", "Could you lend me a coat?"], ["promise", "v/n", "hứa; lời hứa", "I promise to write every week."],
  ["share", "v", "chia sẻ", "We share a small flat."], ["celebrate", "v", "ăn mừng", "How do you celebrate New Year?"], ["disappear", "v", "biến mất", "The moon will disappear behind the clouds."],
  ["custom", "n", "phong tục", "Giving tea to guests is a local custom."], ["degree", "n", "bằng đại học", "She has a degree in biology."], ["disease", "n", "căn bệnh", "The disease spreads through dirty water."],
  ["furniture", "n", "đồ nội thất", "We bought some old furniture."], ["guest", "n", "khách", "Every guest brought a small gift."], ["island", "n", "hòn đảo", "The island has no cars."],
  ["knee", "n", "đầu gối", "I hurt my knee on the stairs."], ["language", "n", "ngôn ngữ", "Which language do they speak?"], ["ancient", "adj", "cổ xưa", "We visited an ancient temple."],
  ["brave", "adj", "dũng cảm", "The firefighter was very brave."], ["empty", "adj", "trống rỗng", "The fridge is almost empty."], ["nearly", "adv", "gần như", "I nearly missed the last train."]
];
EXTRA["A2+"] = [
  ["jealous", "adj", "ghen tị", "He was jealous of his brother."], ["nervous", "adj", "lo lắng, hồi hộp", "I get nervous before exams."], ["patient", "adj", "kiên nhẫn", "A good teacher is patient."],
  ["proud", "adj", "tự hào", "We are proud of our daughter."], ["rude", "adj", "thô lỗ", "It is rude to point at people."], ["strict", "adj", "nghiêm khắc", "My first boss was very strict."],
  ["useful", "adj", "hữu ích", "This map is really useful."], ["valuable", "adj", "có giá trị", "Keep valuable things in the safe."], ["wet", "adj", "ướt", "Your shoes are wet."],
  ["lonely", "adj", "cô đơn", "She felt lonely in the new city."], ["abandon", "v", "bỏ rơi", "Never abandon a pet."], ["apologise", "v", "xin lỗi", "You should apologise to your sister."],
  ["depend", "v", "tùy thuộc", "Our plans depend on the weather."], ["hide", "v", "giấu, trốn", "The children hide under the bed."], ["refuse", "v", "từ chối", "I refuse to pay for cold food."],
  ["shout", "v", "la hét", "Please don't shout in the library."], ["knock", "v", "gõ cửa", "Always knock before you come in."], ["skill", "n", "kỹ năng", "Cooking is a useful skill."],
  ["neck", "n", "cổ", "A giraffe has a long neck."], ["storm", "n", "cơn bão", "The storm lasted all night."], ["uniform", "n", "đồng phục", "The staff wear a blue uniform."],
  ["fortunately", "adv", "may mắn thay", "Fortunately, nobody was hurt."], ["hardly", "adv", "hầu như không", "I can hardly hear you."], ["perhaps", "adv", "có lẽ", "Perhaps they took the wrong bus."]
];
GRAMMAR["A2+"] = [
  { id: "ap-used", t: "used to: thói quen trong quá khứ", ex: "Nói về việc từng làm hoặc từng đúng, nay không còn nữa. Phủ định và câu hỏi dùng did nên bỏ -d: didn't use to.", f: "S + used to + V | S + didn't use to + V | Did + S + use to + V?", eg: ["I used to have long hair.", "We didn't use to eat out.", "Did you use to play chess?"],
    p: [{ q: "My father ___ smoke, but he stopped.", o: ["used to", "use to", "is used to"], a: 0 }, { q: "We didn't ___ have a car.", o: ["used to", "use to", "using to"], a: 1 }, { q: "___ she use to live here?", o: ["Does", "Was", "Did"], a: 2 }, { q: "There used to ___ a cinema here.", o: ["being", "be", "was"], a: 1 }] },
  { id: "ap-quant", t: "much / many / a few / a little", ex: "many, a few đi với danh từ đếm được số nhiều. much, a little đi với danh từ không đếm được. much và many hay dùng trong câu hỏi và phủ định.", f: "many / a few + N(số nhiều) | much / a little + N(không đếm được)", eg: ["How many eggs do we need?", "There isn't much time.", "I have a few questions."],
    p: [{ q: "How ___ sugar do you want?", o: ["many", "much", "few"], a: 1 }, { q: "I have ___ friends in Hue.", o: ["a few", "a little", "much"], a: 0 }, { q: "There aren't ___ buses at night.", o: ["much", "many", "a little"], a: 1 }, { q: "Add ___ salt to the soup.", o: ["a few", "many", "a little"], a: 2 }] },
  { id: "ap-too", t: "too và enough", ex: "too + tính từ: quá mức cần thiết. Tính từ + enough: đủ. Enough đứng trước danh từ nhưng đứng sau tính từ.", f: "too + adj (+ to V) | adj + enough (+ to V) | enough + N", eg: ["The box is too heavy to lift.", "He is old enough to drive.", "We have enough chairs."],
    p: [{ q: "I'm ___ tired to cook.", o: ["enough", "too", "too much"], a: 1 }, { q: "She isn't ___ to reach the shelf.", o: ["tall enough", "enough tall", "too tall enough"], a: 0 }, { q: "Do we have ___ for everyone?", o: ["food enough", "enough food", "too food"], a: 1 }, { q: "It's too cold ___ outside.", o: ["eat", "eating", "to eat"], a: 2 }] },
  { id: "ap-adv", t: "Tính từ và trạng từ chỉ cách thức", ex: "Tính từ mô tả danh từ. Trạng từ mô tả hành động, thường là tính từ + ly. Bất quy tắc: good → well, fast → fast, hard → hard.", f: "be + adj | V + adv (adj + ly)", eg: ["He is a careful driver.", "He drives carefully.", "She sings well."],
    p: [{ q: "Please speak ___.", o: ["slow", "slowly", "slowness"], a: 1 }, { q: "They played ___ and won.", o: ["good", "goodly", "well"], a: 2 }, { q: "The test was ___.", o: ["easily", "easy", "ease"], a: 1 }, { q: "He works very ___.", o: ["hard", "hardily", "harding"], a: 0 }] },
  { id: "ap-purp", t: "Chỉ mục đích: to V và for + danh từ", ex: "Trả lời câu hỏi để làm gì: dùng to + động từ nguyên mẫu, hoặc for + danh từ. Không dùng for to.", f: "S + V ... + to + V | S + V ... + for + N", eg: ["I called to say sorry.", "We stopped for lunch.", "She went out to buy bread."],
    p: [{ q: "I'm saving money ___ a laptop.", o: ["buy", "to buy", "for buy"], a: 1 }, { q: "We went to the café ___ a drink.", o: ["for", "to", "for to"], a: 0 }, { q: "He ran ___ the bus.", o: ["catch", "for catch", "to catch"], a: 2 }, { q: "She came here ___ a job interview.", o: ["to", "for", "for to"], a: 1 }] }
];
PAIRS["A2+"] = [
  ["I used to hate coffee.", "Trước đây tôi từng ghét cà phê."], ["There isn't enough space for a table.", "Không có đủ chỗ cho một cái bàn."], ["She drives too fast.", "Cô ấy lái xe quá nhanh."], ["He opened the door quietly.", "Anh ấy mở cửa một cách khẽ khàng."],
  ["How many languages can you speak?", "Bạn nói được bao nhiêu thứ tiếng?"], ["We stopped to take some photos.", "Chúng tôi dừng lại để chụp vài tấm ảnh."], ["My grandmother never learnt to read.", "Bà tôi chưa từng học đọc."], ["I only have a few coins.", "Tôi chỉ có vài đồng xu."],
  ["The soup is too salty to eat.", "Món súp mặn quá không ăn được."], ["Could you speak more slowly, please?", "Bạn có thể nói chậm hơn được không?"], ["They went to Japan for work.", "Họ đến Nhật vì công việc."], ["Both of my brothers are engineers.", "Cả hai anh trai tôi đều là kỹ sư."],
  ["This jacket doesn't fit me.", "Cái áo khoác này không vừa với tôi."], ["Nobody told me about the party.", "Không ai nói với tôi về bữa tiệc."], ["It took me an hour to get here.", "Tôi mất một tiếng để đến đây."]
];
DIALOGS["A2+"] = [
  ["Did you use to live in the countryside?", "Yes, until I was ten.", "Yes, I use it.", "No, I don't live."], ["Is the water warm enough to swim?", "No, it's still freezing.", "Yes, I can swim.", "There's enough water."],
  ["Sorry, I broke your cup.", "Don't worry about it.", "Yes, please.", "You broke it well."], ["What did you go to town for?", "To get my watch repaired.", "By bus.", "For two hours ago."],
  ["How much luggage do you have?", "Just one small bag.", "Just a few.", "It's very heavily."], ["Shall I carry that for you?", "Thanks, that's kind of you.", "Yes, you shall it.", "I carried it yesterday."], ["How did the team play?", "Really well, they won easily.", "They play football.", "On the grass."]
];
READS["A2+"] = [
  { t: "The night baker", p: "Tuan used to work in an office, but he hated sitting all day. Now he bakes bread. He starts at one in the morning and finishes before most people wake up. The work is hard and he rarely sees his friends, but he says the smell of fresh bread makes him happy.", q: [["Why did Tuan leave his office job?", "He didn't like sitting all day.", "The pay was low.", "He slept too late."], ["When does he start work?", "At one in the morning", "At noon", "At sunrise"], ["What is a problem with his new job?", "He doesn't see friends much.", "The bread smells bad.", "It is too easy."]] },
  { t: "A phone-free dinner", p: "At Linh's house there is a basket near the kitchen. Before dinner, everyone puts their phone in it. At first her sons complained, but now they talk and laugh more. Last week her husband forgot the rule, so he had to wash all the dishes.", q: [["What is the basket for?", "Phones", "Bread", "Dirty dishes"], ["How did the sons feel at first?", "Unhappy", "Excited", "Proud"], ["Why did the husband wash the dishes?", "He broke the rule.", "It was his birthday.", "The sons were out."]] }
];
(() => {
  const R = GEN.R, Q = (q, a, w, why, h) => ({ q, a, w: w.filter(x => x !== a), why, h });
  const S = ["I", "We", "They", "She", "He", "My uncle", "Lan"], low = s => /^(We|They|She|He|My)/.test(s) ? s[0].toLowerCase() + s.slice(1) : s;
  const ACT = ["live in a small village", "walk to school", "play chess", "have a dog", "go fishing", "sing in a choir", "work at night"];
  GEN.G["ap-used"] = () => R([
    () => Q(`${R(S)} ___ to ${R(ACT)} years ago.`, "used", ["use", "using"], "Thói quen đã qua: used to + động từ nguyên mẫu."),
    () => Q(`${R(S)} didn't ___ to ${R(ACT)}.`, "use", ["used", "using"], "Sau didn't, bỏ -d: didn't use to."),
    () => Q(`Did ${low(R(S))} ___ to ${R(ACT)}?`, "use", ["used", "using"], "Câu hỏi có Did nên dùng use to.")])();
  GEN.G["ap-quant"] = () => { const c = R(["eggs", "chairs", "tickets", "people", "questions", "buses"]), u = R(["sugar", "milk", "money", "time", "rice", "traffic"]); return R([
    () => Q(`How ___ ${c} are there?`, "many", ["much", "a little"], `"${c}" đếm được nên dùng many.`), () => Q(`How ___ ${u} is there?`, "much", ["many", "a few"], `"${u}" không đếm được nên dùng much.`),
    () => Q(`There are only ___ ${c} left.`, "a few", ["a little", "much"], `"${c}" đếm được nên dùng a few.`), () => Q(`There is only ___ ${u} left.`, "a little", ["a few", "many"], `"${u}" không đếm được nên dùng a little.`),
    () => Q(`There isn't ___ ${u} today.`, "much", ["many", "a few"], `"${u}" không đếm được nên dùng much.`)])(); };
  GEN.G["ap-too"] = () => { const [n, a, v] = R([["This box", "heavy", "carry"], ["The soup", "hot", "eat"], ["The water", "cold", "swim in"], ["This book", "difficult", "read"], ["The bag", "expensive", "buy"]]), [s, b, x] = R([["She", "old", "vote"], ["He", "tall", "reach the shelf"], ["My son", "strong", "lift it"], ["Lan", "fast", "win the race"]]); return R([
    () => Q(`${n} is ___ ${a} to ${v}.`, "too", ["enough", "too much"], "too + tính từ + to V: quá mức nên không làm được."),
    () => Q(`${s} is ${b} ___ to ${x}.`, "enough", ["too", "much"], "Tính từ + enough + to V."),
    () => Q(`${s} isn't ___ to ${x}.`, `${b} enough`, [`enough ${b}`, `too ${b} enough`], "enough đứng sau tính từ."),
    () => Q(`We don't have ___ for everyone.`.replace("for everyone", R(["for everyone", "for the trip", "for ten guests"])), R(["enough food", "enough water", "enough seats"]), ["food enough to", "too food"], "enough đứng trước danh từ.")])(); };
  GEN.G["ap-adv"] = () => { const [a, d] = R([["slow", "slowly"], ["quiet", "quietly"], ["careful", "carefully"], ["bad", "badly"], ["good", "well"], ["polite", "politely"], ["beautiful", "beautifully"]]), s = R(["She", "He", "My aunt", "Minh"]); return R([
    () => Q(`${s} ${R(["speaks", "sings", "works", "plays"])} very ___.`, d, [a, a === "good" ? "goodly" : `more ${a}`], `Mô tả hành động nên dùng trạng từ: ${a} → ${d}.`, a),
    () => Q(`${s} is a very ___ ${R(["singer", "driver", "player"])}.`, a, [d], "Đứng trước danh từ nên dùng tính từ.")])(); };
  GEN.G["ap-purp"] = () => { const [p, v, n] = R([["the market", "buy fish", "some fish"], ["the library", "borrow a book", "a book"], ["the café", "meet a friend", "a hot drink"], ["the city", "find work", "a job interview"]]), s = R(["I", "We", "They", "She", "He"]); return R([
    () => { const [b, ...o] = v.split(" "); return Q(`${s} went to ${p} ___ ${o.join(" ")}.`, `to ${b}`, [`for ${b}`, b], "Chỉ mục đích: to + động từ nguyên mẫu.", b); },
    () => Q(`${s} went to ${p} ___ ${n}.`, "for", ["to", "for to"], "Chỉ mục đích với danh từ: for + danh từ.")])(); };
})();
ART.TH["A2+"] = { sky: ["#7b8cf5", "#e6e5ff"], sun: "#fffaf0", hill: ["#b4b9f8", "#8088e2", "#4a51ae"], cloud: "#ffffff" };
