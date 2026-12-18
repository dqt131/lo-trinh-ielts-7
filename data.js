// Nội dung học: cấp độ, bài test đầu vào, từ vựng, ngữ pháp.
// Mỗi mục là dữ liệu thuần để dễ thêm/sửa sau này.

window.LEVELS = [
  { id: "A1", name: "Beginner", vi: "Mới bắt đầu", band: "IELTS dưới 3.0", goal: "Giao tiếp câu đơn giản về bản thân, gia đình, sinh hoạt hằng ngày." },
  { id: "A2", name: "Elementary", vi: "Sơ cấp", band: "IELTS 3.0 – 3.5", goal: "Kể chuyện quá khứ, so sánh, nói về kế hoạch và các tình huống quen thuộc." },
  { id: "B1", name: "Intermediate", vi: "Trung cấp", band: "IELTS 4.0 – 5.0", goal: "Trình bày ý kiến có lý do, dùng câu điều kiện, bị động, câu tường thuật." },
  { id: "B2", name: "Upper-intermediate", vi: "Trung cao cấp", band: "IELTS 5.5 – 6.5", goal: "Lập luận mạch lạc về chủ đề xã hội, dùng từ vựng học thuật và liên từ đa dạng." },
  { id: "C1", name: "Advanced", vi: "Cao cấp", band: "IELTS 7.0+", goal: "Diễn đạt linh hoạt, chính xác, dùng cấu trúc nâng cao: đạt mục tiêu IELTS 7.0." }
];

// Bài test đầu vào: 6 câu mỗi cấp độ, tổng 30 câu.
window.PLACEMENT = [
  { lv: "A1", q: "She ___ a teacher.", o: ["is", "are", "am", "be"], a: 0 },
  { lv: "A1", q: "I ___ coffee every morning.", o: ["drinks", "drink", "drinking", "am drink"], a: 1 },
  { lv: "A1", q: "There ___ two books on the table.", o: ["is", "are", "be", "has"], a: 1 },
  { lv: "A1", q: "The opposite of \"big\" is:", o: ["tall", "small", "long", "old"], a: 1 },
  { lv: "A1", q: "___ you like pizza?", o: ["Does", "Are", "Do", "Is"], a: 2 },
  { lv: "A1", q: "My brother ___ in Hanoi.", o: ["live", "lives", "living", "is live"], a: 1 },

  { lv: "A2", q: "Yesterday I ___ to the market.", o: ["go", "goes", "went", "gone"], a: 2 },
  { lv: "A2", q: "This is the ___ film I have ever seen.", o: ["good", "better", "best", "most good"], a: 2 },
  { lv: "A2", q: "We ___ TV when the phone rang.", o: ["watched", "were watching", "are watching", "watch"], a: 1 },
  { lv: "A2", q: "I'm interested ___ learning languages.", o: ["on", "at", "in", "for"], a: 2 },
  { lv: "A2", q: "\"Reserve a table\" means:", o: ["book a table", "clean a table", "buy a table", "move a table"], a: 0 },
  { lv: "A2", q: "You ___ wear a helmet. It's the law.", o: ["must", "might", "could", "would"], a: 0 },

  { lv: "B1", q: "I have lived here ___ 2015.", o: ["for", "since", "from", "during"], a: 1 },
  { lv: "B1", q: "If it rains tomorrow, we ___ at home.", o: ["stay", "will stay", "would stay", "stayed"], a: 1 },
  { lv: "B1", q: "The bridge ___ in 1990.", o: ["built", "was built", "has built", "is building"], a: 1 },
  { lv: "B1", q: "She asked me where I ___.", o: ["live", "lived", "am living", "do live"], a: 1 },
  { lv: "B1", q: "\"Reluctant\" is closest in meaning to:", o: ["eager", "unwilling", "careful", "angry"], a: 1 },
  { lv: "B1", q: "He gave up ___ last year.", o: ["smoke", "to smoke", "smoking", "smoked"], a: 2 },

  { lv: "B2", q: "If I ___ harder, I would have passed the exam.", o: ["studied", "had studied", "have studied", "would study"], a: 1 },
  { lv: "B2", q: "By next June, she ___ her degree.", o: ["finishes", "will finish", "will have finished", "has finished"], a: 2 },
  { lv: "B2", q: "The government should ___ stricter measures to reduce pollution.", o: ["do", "make", "implement", "perform"], a: 2 },
  { lv: "B2", q: "\"Detrimental\" means:", o: ["harmful", "beneficial", "temporary", "essential"], a: 0 },
  { lv: "B2", q: "The man ___ car was stolen called the police.", o: ["who", "which", "whose", "whom"], a: 2 },
  { lv: "B2", q: "It is widely believed ___ technology improves productivity.", o: ["what", "that", "which", "to"], a: 1 },

  { lv: "C1", q: "Hardly ___ the room when the lights went out.", o: ["I had entered", "had I entered", "I entered", "did I entered"], a: 1 },
  { lv: "C1", q: "Choose the best collocation: a ___ increase in prices.", o: ["strong", "sharp", "hard", "tall"], a: 1 },
  { lv: "C1", q: "It is essential that every applicant ___ the form in person.", o: ["submits", "submit", "submitted", "will submit"], a: 1 },
  { lv: "C1", q: "To \"mitigate\" a problem means to:", o: ["ignore it", "make it less severe", "cause it", "analyse it"], a: 1 },
  { lv: "C1", q: "___ by the results, the team decided to expand the study.", o: ["Encouraging", "Encouraged", "To encourage", "Having encouraging"], a: 1 },
  { lv: "C1", q: "What surprised me most ___ how quickly the city recovered.", o: ["were", "was", "is being", "has"], a: 1 }
];

// Từ vựng: [từ, loại từ, nghĩa tiếng Việt, ví dụ]
window.VOCAB = {
  A1: [
    ["family", "n", "gia đình", "I live with my family in Da Nang."],
    ["breakfast", "n", "bữa sáng", "I have breakfast at 7 o'clock."],
    ["kitchen", "n", "nhà bếp", "My mother is cooking in the kitchen."],
    ["weather", "n", "thời tiết", "The weather is hot today."],
    ["cheap", "adj", "rẻ", "This shirt is very cheap."],
    ["expensive", "adj", "đắt", "Phones are expensive in this shop."],
    ["busy", "adj", "bận", "I am busy on Monday."],
    ["tired", "adj", "mệt", "She is tired after work."],
    ["hungry", "adj", "đói", "Are you hungry? Let's eat."],
    ["job", "n", "công việc", "He has a good job in a bank."],
    ["hospital", "n", "bệnh viện", "My aunt works at a hospital."],
    ["market", "n", "chợ", "We buy vegetables at the market."],
    ["ticket", "n", "vé", "I need a train ticket to Hue."],
    ["weekend", "n", "cuối tuần", "What do you do at the weekend?"],
    ["buy", "v", "mua", "I want to buy a new bag."],
    ["cook", "v", "nấu ăn", "My father cooks dinner on Sundays."],
    ["visit", "v", "thăm", "I visit my grandparents every month."],
    ["wait", "v", "đợi", "Please wait for me here."],
    ["remember", "v", "nhớ", "I can't remember his name."],
    ["usually", "adv", "thường thường", "I usually walk to school."],
    ["neighbour", "n", "hàng xóm", "Our neighbour has a big dog."],
    ["clothes", "n", "quần áo", "I wash my clothes on Saturday."],
    ["early", "adj/adv", "sớm", "I get up early every day."],
    ["favourite", "adj", "yêu thích", "Blue is my favourite colour."]
  ],
  A2: [
    ["appointment", "n", "cuộc hẹn", "I have a doctor's appointment at 3 pm."],
    ["borrow", "v", "mượn", "Can I borrow your pen?"],
    ["crowded", "adj", "đông đúc", "The bus was very crowded this morning."],
    ["delicious", "adj", "ngon", "This pho is delicious."],
    ["environment", "n", "môi trường", "We should protect the environment."],
    ["explain", "v", "giải thích", "Can you explain this word to me?"],
    ["journey", "n", "chuyến đi", "The journey took five hours."],
    ["noisy", "adj", "ồn ào", "My street is noisy at night."],
    ["prefer", "v", "thích hơn", "I prefer tea to coffee."],
    ["receipt", "n", "hóa đơn", "Keep the receipt in case you want to return it."],
    ["recipe", "n", "công thức nấu ăn", "This recipe is easy to follow."],
    ["reserve", "v", "đặt trước", "I'd like to reserve a table for two."],
    ["souvenir", "n", "quà lưu niệm", "I bought a souvenir for my friend."],
    ["healthy", "adj", "lành mạnh, khỏe", "Vegetables are part of a healthy diet."],
    ["improve", "v", "cải thiện", "I want to improve my English."],
    ["invite", "v", "mời", "They invited me to their wedding."],
    ["decide", "v", "quyết định", "We decided to stay at home."],
    ["abroad", "adv", "ở nước ngoài", "She wants to study abroad."],
    ["career", "n", "sự nghiệp", "He started his career as a waiter."],
    ["dangerous", "adj", "nguy hiểm", "Driving fast is dangerous."],
    ["exhausted", "adj", "kiệt sức", "I was exhausted after the trip."],
    ["pollution", "n", "ô nhiễm", "Air pollution is a big problem in cities."],
    ["traffic jam", "n", "kẹt xe", "I was late because of a traffic jam."],
    ["advice", "n", "lời khuyên", "Can you give me some advice?"]
  ],
  B1: [
    ["achieve", "v", "đạt được", "She achieved her goal of running a marathon."],
    ["advantage", "n", "lợi thế, ưu điểm", "One advantage of city life is convenience."],
    ["affect", "v", "ảnh hưởng", "Lack of sleep affects your concentration."],
    ["attitude", "n", "thái độ", "He has a positive attitude to work."],
    ["benefit", "n/v", "lợi ích; có lợi", "Regular exercise benefits your health."],
    ["challenge", "n", "thử thách", "Learning a new language is a challenge."],
    ["community", "n", "cộng đồng", "The local community built a new library."],
    ["consume", "v", "tiêu thụ", "Older cars consume more fuel."],
    ["contribute", "v", "đóng góp", "Tourism contributes to the economy."],
    ["convenient", "adj", "thuận tiện", "Online shopping is very convenient."],
    ["encourage", "v", "khuyến khích", "Parents should encourage children to read."],
    ["essential", "adj", "thiết yếu", "Water is essential for life."],
    ["facility", "n", "cơ sở vật chất", "The school has excellent sports facilities."],
    ["influence", "n/v", "ảnh hưởng", "Social media has a strong influence on teenagers."],
    ["opportunity", "n", "cơ hội", "Studying abroad is a great opportunity."],
    ["permanent", "adj", "lâu dài, vĩnh viễn", "She is looking for a permanent job."],
    ["reduce", "v", "giảm", "We need to reduce plastic waste."],
    ["responsible", "adj", "có trách nhiệm", "Who is responsible for this project?"],
    ["reluctant", "adj", "miễn cưỡng", "He was reluctant to change his plans."],
    ["shortage", "n", "sự thiếu hụt", "There is a shortage of teachers in rural areas."],
    ["solution", "n", "giải pháp", "Public transport is one solution to traffic."],
    ["survey", "n", "khảo sát", "A recent survey shows people work longer hours."],
    ["urban", "adj", "thuộc đô thị", "Urban areas are growing quickly."],
    ["rely on", "phr v", "dựa vào, phụ thuộc", "Many people rely on their phones."]
  ],
  B2: [
    ["accommodate", "v", "đáp ứng, chứa được", "The stadium can accommodate 40,000 people."],
    ["adequate", "adj", "đầy đủ, thỏa đáng", "Many families lack adequate housing."],
    ["alleviate", "v", "làm giảm nhẹ", "New roads could alleviate congestion."],
    ["controversial", "adj", "gây tranh cãi", "Animal testing is a controversial issue."],
    ["deteriorate", "v", "xấu đi", "Air quality has deteriorated in recent years."],
    ["detrimental", "adj", "có hại", "Too much screen time is detrimental to children."],
    ["eliminate", "v", "loại bỏ", "The aim is to eliminate poverty."],
    ["enhance", "v", "nâng cao", "Technology can enhance the learning experience."],
    ["fluctuate", "v", "dao động", "Prices fluctuated throughout the year."],
    ["implement", "v", "thực hiện, thi hành", "The city implemented a new recycling scheme."],
    ["inevitable", "adj", "không thể tránh khỏi", "Some job losses are inevitable with automation."],
    ["infrastructure", "n", "cơ sở hạ tầng", "Investment in infrastructure creates jobs."],
    ["legislation", "n", "luật pháp", "New legislation bans smoking in public places."],
    ["phenomenon", "n", "hiện tượng", "Urbanisation is a global phenomenon."],
    ["prevalent", "adj", "phổ biến", "Obesity is increasingly prevalent among children."],
    ["prosperity", "n", "sự thịnh vượng", "Trade brought prosperity to the region."],
    ["sustainable", "adj", "bền vững", "We need sustainable sources of energy."],
    ["substantial", "adj", "đáng kể", "There was a substantial increase in sales."],
    ["widespread", "adj", "lan rộng, phổ biến", "There is widespread concern about climate change."],
    ["vulnerable", "adj", "dễ bị tổn thương", "The elderly are vulnerable to heatwaves."],
    ["incentive", "n", "động lực, ưu đãi", "Tax incentives encourage people to buy electric cars."],
    ["outweigh", "v", "vượt trội hơn", "The benefits outweigh the drawbacks."],
    ["drawback", "n", "nhược điểm", "The main drawback is the cost."],
    ["tackle", "v", "giải quyết (vấn đề)", "Governments must tackle unemployment."]
  ],
  C1: [
    ["ambiguous", "adj", "mơ hồ, nước đôi", "The wording of the law is ambiguous."],
    ["compelling", "adj", "thuyết phục", "She made a compelling argument for reform."],
    ["conducive", "adj", "thuận lợi cho", "A quiet room is conducive to studying."],
    ["consensus", "n", "sự đồng thuận", "There is a growing consensus among scientists."],
    ["discrepancy", "n", "sự chênh lệch", "There is a discrepancy between the two reports."],
    ["exacerbate", "v", "làm trầm trọng thêm", "Cutting funding would exacerbate the problem."],
    ["feasible", "adj", "khả thi", "Is it feasible to ban cars from city centres?"],
    ["hinder", "v", "cản trở", "Poor infrastructure hinders economic growth."],
    ["inherent", "adj", "vốn có", "Every investment carries inherent risks."],
    ["meticulous", "adj", "tỉ mỉ", "The research was meticulous and thorough."],
    ["mitigate", "v", "giảm thiểu", "Trees help mitigate the effects of heat."],
    ["notwithstanding", "prep", "mặc dù, bất chấp", "Notwithstanding the costs, the project went ahead."],
    ["paradigm", "n", "mô hình, hệ tư tưởng", "Remote work represents a paradigm shift."],
    ["plausible", "adj", "hợp lý, có vẻ đúng", "That is a plausible explanation."],
    ["proliferation", "n", "sự gia tăng nhanh", "The proliferation of smartphones changed society."],
    ["scrutinise", "v", "xem xét kỹ lưỡng", "The committee will scrutinise the proposal."],
    ["undermine", "v", "làm suy yếu", "Fake news undermines trust in the media."],
    ["unprecedented", "adj", "chưa từng có", "The pandemic caused unprecedented disruption."],
    ["viable", "adj", "khả thi, tồn tại được", "Solar power is now a viable alternative."],
    ["advocate", "v/n", "ủng hộ; người ủng hộ", "Many experts advocate a four-day week."],
    ["ubiquitous", "adj", "có mặt khắp nơi", "Smartphones have become ubiquitous."],
    ["disproportionate", "adj", "không cân xứng", "The poor are affected to a disproportionate degree."],
    ["pivotal", "adj", "then chốt", "Education plays a pivotal role in development."],
    ["curb", "v", "kiềm chế, hạn chế", "Measures were introduced to curb inflation."]
  ]
};

// Ngữ pháp: mỗi cấp 5 chủ điểm, mỗi chủ điểm có giải thích, công thức, ví dụ và 4 câu luyện tập.
window.GRAMMAR = {
  A1: [
    { id: "a1-be", t: "Động từ to be (am / is / are)",
      ex: "Dùng to be để giới thiệu, mô tả người và vật. I → am; he/she/it → is; you/we/they → are.",
      f: "S + am/is/are + danh từ/tính từ", eg: ["I am a student.", "They are from Vietnam.", "Is she your sister?"],
      p: [
        { q: "We ___ very happy today.", o: ["is", "am", "are"], a: 2 },
        { q: "My phone ___ on the desk.", o: ["are", "is", "am"], a: 1 },
        { q: "___ you a doctor?", o: ["Is", "Are", "Am"], a: 1 },
        { q: "I ___ not hungry.", o: ["am", "is", "are"], a: 0 }
      ] },
    { id: "a1-ps", t: "Thì hiện tại đơn",
      ex: "Diễn tả thói quen, sự thật. Với he/she/it, động từ thêm -s/-es. Phủ định và câu hỏi dùng do/does.",
      f: "S + V(s/es) | S + don't/doesn't + V | Do/Does + S + V?", eg: ["She works in a bank.", "I don't like tea.", "Does he play football?"],
      p: [
        { q: "He ___ to work by bus.", o: ["go", "goes", "going"], a: 1 },
        { q: "They ___ live in Hanoi.", o: ["doesn't", "don't", "isn't"], a: 1 },
        { q: "___ your sister speak English?", o: ["Do", "Is", "Does"], a: 2 },
        { q: "Water ___ at 100°C.", o: ["boils", "boil", "is boil"], a: 0 }
      ] },
    { id: "a1-pc", t: "Thì hiện tại tiếp diễn",
      ex: "Diễn tả hành động đang xảy ra lúc nói hoặc quanh thời điểm hiện tại.",
      f: "S + am/is/are + V-ing", eg: ["I am reading a book now.", "They are watching TV.", "What are you doing?"],
      p: [
        { q: "Look! It ___.", o: ["rains", "is raining", "rain"], a: 1 },
        { q: "She ___ dinner at the moment.", o: ["cooks", "is cooking", "cooking"], a: 1 },
        { q: "What ___ you doing?", o: ["do", "is", "are"], a: 2 },
        { q: "I usually walk, but today I ___ a taxi.", o: ["take", "am taking", "takes"], a: 1 }
      ] },
    { id: "a1-art", t: "Mạo từ a / an / the",
      ex: "a/an: nói đến lần đầu, một vật bất kỳ (an trước nguyên âm). the: vật đã xác định, duy nhất.",
      f: "a + phụ âm | an + nguyên âm | the + vật đã biết", eg: ["I have a cat. The cat is black.", "She is an engineer.", "The sun is hot."],
      p: [
        { q: "I want to eat ___ apple.", o: ["a", "an", "the"], a: 1 },
        { q: "___ moon is beautiful tonight.", o: ["A", "An", "The"], a: 2 },
        { q: "He is ___ university student.", o: ["a", "an", "the"], a: 0 },
        { q: "I bought a book. ___ book is interesting.", o: ["A", "The", "An"], a: 1 }
      ] },
    { id: "a1-there", t: "There is / There are",
      ex: "Dùng để nói có cái gì ở đâu. There is + danh từ số ít/không đếm được; There are + danh từ số nhiều.",
      f: "There is + N(số ít) | There are + N(số nhiều)", eg: ["There is a park near my house.", "There are three bedrooms.", "Is there any milk?"],
      p: [
        { q: "There ___ some water in the bottle.", o: ["is", "are", "be"], a: 0 },
        { q: "There ___ many students in my class.", o: ["is", "are", "has"], a: 1 },
        { q: "___ there a bank near here?", o: ["Are", "Is", "Do"], a: 1 },
        { q: "There ___ any chairs in the room.", o: ["isn't", "aren't", "don't"], a: 1 }
      ] }
  ],
  A2: [
    { id: "a2-past", t: "Thì quá khứ đơn",
      ex: "Diễn tả hành động đã xảy ra và kết thúc trong quá khứ. Động từ có quy tắc thêm -ed; bất quy tắc phải học thuộc (go → went).",
      f: "S + V2/V-ed | S + didn't + V | Did + S + V?", eg: ["I visited Hue last year.", "She didn't come to the party.", "Did you see the film?"],
      p: [
        { q: "We ___ a great time on holiday.", o: ["have", "had", "has"], a: 1 },
        { q: "She ___ the email yesterday.", o: ["didn't send", "didn't sent", "not sent"], a: 0 },
        { q: "___ you call him last night?", o: ["Do", "Did", "Were"], a: 1 },
        { q: "They ___ to Japan in 2019.", o: ["fly", "flew", "flown"], a: 1 }
      ] },
    { id: "a2-comp", t: "So sánh hơn và so sánh nhất",
      ex: "Tính từ ngắn: -er / the -est. Tính từ dài: more / the most. Bất quy tắc: good → better → best; bad → worse → worst.",
      f: "adj-er than | more adj than | the adj-est | the most adj", eg: ["Hanoi is bigger than Hue.", "This is the most interesting book.", "My English is better now."],
      p: [
        { q: "Today is ___ than yesterday.", o: ["hot", "hotter", "hottest"], a: 1 },
        { q: "She is the ___ student in the class.", o: ["most intelligent", "more intelligent", "intelligentest"], a: 0 },
        { q: "His cooking is ___ than mine.", o: ["gooder", "better", "best"], a: 1 },
        { q: "This road is ___ dangerous than that one.", o: ["more", "most", "much"], a: 0 }
      ] },
    { id: "a2-pastc", t: "Quá khứ tiếp diễn",
      ex: "Diễn tả hành động đang diễn ra tại một thời điểm trong quá khứ, thường bị hành động khác (quá khứ đơn) xen vào.",
      f: "S + was/were + V-ing (when + quá khứ đơn)", eg: ["I was sleeping when you called.", "At 8 pm they were having dinner."],
      p: [
        { q: "She ___ when the teacher came in.", o: ["talked", "was talking", "is talking"], a: 1 },
        { q: "What ___ you doing at 9 last night?", o: ["was", "were", "did"], a: 1 },
        { q: "While I was walking home, it ___ to rain.", o: ["started", "was starting", "starts"], a: 0 },
        { q: "They ___ football when it began to snow.", o: ["played", "were playing", "play"], a: 1 }
      ] },
    { id: "a2-modal", t: "must / have to / should",
      ex: "must: bắt buộc (từ người nói, luật). have to: bắt buộc do hoàn cảnh. should: lời khuyên. mustn't: cấm; don't have to: không cần.",
      f: "S + must/should + V | S + have/has to + V", eg: ["You must stop at a red light.", "I have to get up early tomorrow.", "You should drink more water."],
      p: [
        { q: "You ___ smoke here. It's forbidden.", o: ["mustn't", "don't have to", "shouldn't to"], a: 0 },
        { q: "It's Sunday. I ___ go to work.", o: ["mustn't", "don't have to", "must"], a: 1 },
        { q: "You look tired. You ___ rest.", o: ["should", "have", "must to"], a: 0 },
        { q: "She ___ wear a uniform at work.", o: ["have to", "has to", "musts"], a: 1 }
      ] },
    { id: "a2-fut", t: "Tương lai: will và be going to",
      ex: "will: quyết định tức thời, dự đoán, lời hứa. be going to: kế hoạch đã định, dự đoán có căn cứ.",
      f: "S + will + V | S + am/is/are going to + V", eg: ["I'm going to study IELTS next month.", "It's cold. I'll close the window.", "Look at the clouds! It's going to rain."],
      p: [
        { q: "The phone is ringing. I ___ answer it.", o: ["will", "am going to", "going to"], a: 0 },
        { q: "We ___ visit Da Lat next week. We booked the hotel.", o: ["will", "are going to", "go to"], a: 1 },
        { q: "I promise I ___ tell anyone.", o: ["won't", "am not going", "don't"], a: 0 },
        { q: "Be careful! You ___ fall.", o: ["are going to", "will to", "going"], a: 0 }
      ] }
  ],
  B1: [
    { id: "b1-pp", t: "Hiện tại hoàn thành vs Quá khứ đơn",
      ex: "Hiện tại hoàn thành: trải nghiệm, hành động kéo dài đến nay, kết quả liên quan hiện tại (for, since, ever, already, yet). Quá khứ đơn: thời điểm xác định trong quá khứ (yesterday, in 2010).",
      f: "S + have/has + V3 | S + V2", eg: ["I have lived here since 2015.", "I lived in Hue in 2010.", "Have you ever been to London?"],
      p: [
        { q: "I ___ this film three times.", o: ["saw", "have seen", "see"], a: 1 },
        { q: "She ___ to Paris last summer.", o: ["has gone", "went", "has been"], a: 1 },
        { q: "They have worked here ___ ten years.", o: ["since", "for", "during"], a: 1 },
        { q: "___ you finished your homework yet?", o: ["Did", "Have", "Are"], a: 1 }
      ] },
    { id: "b1-cond", t: "Câu điều kiện loại 1 và loại 2",
      ex: "Loại 1: điều có thể xảy ra ở hiện tại/tương lai. Loại 2: giả định trái với hiện tại (dùng were cho mọi ngôi).",
      f: "L1: If + hiện tại đơn, will + V | L2: If + quá khứ đơn, would + V", eg: ["If it rains, I will stay at home.", "If I were rich, I would travel the world."],
      p: [
        { q: "If you heat ice, it ___.", o: ["melts", "would melt", "melted"], a: 0 },
        { q: "If I ___ you, I would accept the offer.", o: ["am", "were", "will be"], a: 1 },
        { q: "If she studies hard, she ___ the exam.", o: ["passes", "will pass", "would pass"], a: 1 },
        { q: "What would you do if you ___ the lottery?", o: ["win", "won", "will win"], a: 1 }
      ] },
    { id: "b1-pass", t: "Câu bị động",
      ex: "Dùng khi đối tượng chịu tác động quan trọng hơn người làm. Rất phổ biến trong IELTS Writing Task 1 (process).",
      f: "S + be (chia theo thì) + V3 (+ by ...)", eg: ["English is spoken worldwide.", "The bridge was built in 1990.", "The results will be announced tomorrow."],
      p: [
        { q: "The letters ___ every morning.", o: ["deliver", "are delivered", "delivered"], a: 1 },
        { q: "This house ___ in 1950.", o: ["built", "was built", "is building"], a: 1 },
        { q: "The new hospital ___ next year.", o: ["will open", "will be opened", "is opened"], a: 1 },
        { q: "The tea leaves ___ and then dried.", o: ["are picked", "pick", "picking"], a: 0 }
      ] },
    { id: "b1-rep", t: "Câu tường thuật",
      ex: "Khi tường thuật, lùi thì (hiện tại → quá khứ, will → would) và đổi đại từ, trạng từ (now → then, tomorrow → the next day).",
      f: "S + said (that) + mệnh đề lùi thì | S + asked + if/wh- + S + V", eg: ["\"I am tired.\" → She said she was tired.", "\"Where do you live?\" → He asked where I lived."],
      p: [
        { q: "\"I will call you.\" → He said he ___ call me.", o: ["will", "would", "can"], a: 1 },
        { q: "\"Are you busy?\" → She asked ___ I was busy.", o: ["that", "if", "what"], a: 1 },
        { q: "\"I like jazz.\" → Tom said he ___ jazz.", o: ["likes", "liked", "has liked"], a: 1 },
        { q: "\"We are leaving tomorrow.\" → They said they were leaving ___.", o: ["tomorrow", "the next day", "yesterday"], a: 1 }
      ] },
    { id: "b1-ger", t: "V-ing và to V",
      ex: "Sau enjoy, avoid, finish, mind, give up, suggest → V-ing. Sau want, decide, hope, plan, agree, refuse → to V. Sau giới từ luôn là V-ing.",
      f: "enjoy/avoid + V-ing | want/decide + to V | giới từ + V-ing", eg: ["I enjoy reading.", "She decided to leave.", "He is good at cooking."],
      p: [
        { q: "I'm looking forward to ___ you.", o: ["see", "seeing", "to see"], a: 1 },
        { q: "They refused ___ the contract.", o: ["signing", "to sign", "sign"], a: 1 },
        { q: "Would you mind ___ the window?", o: ["opening", "to open", "open"], a: 0 },
        { q: "We plan ___ abroad next year.", o: ["studying", "to study", "study"], a: 1 }
      ] }
  ],
  B2: [
    { id: "b2-cond3", t: "Câu điều kiện loại 3 và hỗn hợp",
      ex: "Loại 3: giả định trái với quá khứ. Hỗn hợp: điều kiện quá khứ → kết quả hiện tại.",
      f: "L3: If + had V3, would have V3 | Hỗn hợp: If + had V3, would + V", eg: ["If I had left earlier, I would have caught the train.", "If I had studied medicine, I would be a doctor now."],
      p: [
        { q: "If she ___ the instructions, she wouldn't have made a mistake.", o: ["read", "had read", "has read"], a: 1 },
        { q: "If we had booked earlier, we ___ a better seat.", o: ["would get", "would have got", "will get"], a: 1 },
        { q: "If I hadn't missed the bus, I ___ here now.", o: ["would be", "would have been", "am"], a: 0 },
        { q: "He would have helped you if you ___ him.", o: ["asked", "had asked", "would ask"], a: 1 }
      ] },
    { id: "b2-future", t: "Tương lai hoàn thành và tương lai tiếp diễn",
      ex: "Tương lai tiếp diễn: hành động đang diễn ra tại thời điểm trong tương lai. Tương lai hoàn thành: hoàn tất trước một mốc tương lai (by + thời gian).",
      f: "will be + V-ing | will have + V3", eg: ["This time tomorrow I will be flying to Sydney.", "By 2030, the city will have doubled in size."],
      p: [
        { q: "By the end of this year, I ___ IELTS.", o: ["will take", "will have taken", "take"], a: 1 },
        { q: "Don't call at 8. I ___ dinner then.", o: ["will be having", "will have had", "have"], a: 0 },
        { q: "By 2050, sea levels ___ significantly.", o: ["will have risen", "will rise up", "are rising"], a: 0 },
        { q: "Next week we ___ on the beach.", o: ["will be lying", "will have lain", "lie"], a: 0 }
      ] },
    { id: "b2-rel", t: "Mệnh đề quan hệ (xác định / không xác định)",
      ex: "who (người), which (vật), whose (sở hữu), where (nơi), when (thời gian). Mệnh đề không xác định có dấu phẩy và không dùng that.",
      f: "N + who/which/that/whose + mệnh đề", eg: ["The woman who lives next door is a nurse.", "Hanoi, which is the capital, has a long history.", "This is the café where we met."],
      p: [
        { q: "My father, ___ is 60, still works full-time.", o: ["that", "who", "which"], a: 1 },
        { q: "That's the student ___ essay won the prize.", o: ["who", "whose", "which"], a: 1 },
        { q: "I remember the day ___ we first met.", o: ["which", "where", "when"], a: 2 },
        { q: "The laptop, ___ I bought last year, is already broken.", o: ["that", "which", "what"], a: 1 }
      ] },
    { id: "b2-link", t: "Từ nối cho IELTS Writing",
      ex: "Tương phản: however, whereas, although, despite. Nguyên nhân/kết quả: due to, as a result, consequently. Bổ sung: moreover, furthermore. Chú ý: despite/due to + danh từ; although/because + mệnh đề.",
      f: "Although + mệnh đề | Despite + N/V-ing | However, + mệnh đề", eg: ["Although it was expensive, it was worth it.", "Despite the cost, many people buy cars.", "Pollution rose. Consequently, health problems increased."],
      p: [
        { q: "___ the heavy rain, the match continued.", o: ["Although", "Despite", "However"], a: 1 },
        { q: "Some people prefer cities, ___ others prefer the countryside.", o: ["whereas", "despite", "moreover"], a: 0 },
        { q: "Flights were cancelled ___ the storm.", o: ["because", "due to", "although"], a: 1 },
        { q: "Cars are convenient. ___, they cause pollution.", o: ["However", "Despite", "Because"], a: 0 }
      ] },
    { id: "b2-passrep", t: "Bị động tường thuật (It is said that...)",
      ex: "Cấu trúc học thuật để nêu ý kiến chung, rất hữu ích cho IELTS Writing Task 2.",
      f: "It is said/believed/thought that + mệnh đề | S + is said/believed + to V / to have V3", eg: ["It is widely believed that education reduces crime.", "He is said to be the best player.", "The fire is thought to have started at night."],
      p: [
        { q: "It ___ that exercise improves mood.", o: ["is known", "knows", "is knowing"], a: 0 },
        { q: "The company is reported ___ 500 staff last year.", o: ["to cut", "to have cut", "cutting"], a: 1 },
        { q: "She is believed ___ in Canada now.", o: ["to live", "living", "to have lived"], a: 0 },
        { q: "It ___ that prices will rise next year.", o: ["expects", "is expected", "expected"], a: 1 }
      ] }
  ],
  C1: [
    { id: "c1-inv", t: "Đảo ngữ",
      ex: "Đưa trạng từ phủ định/hạn chế lên đầu câu để nhấn mạnh, sau đó đảo trợ động từ lên trước chủ ngữ. Giúp tăng điểm Grammatical Range.",
      f: "Never/Rarely/Not only/Hardly... when/No sooner... than + trợ động từ + S + V", eg: ["Not only is it cheaper, but it is also faster.", "Rarely do we see such dedication.", "No sooner had I arrived than it started to rain."],
      p: [
        { q: "Never ___ such a beautiful sunset.", o: ["I have seen", "have I seen", "I saw"], a: 1 },
        { q: "Not only ___ the exam, but she also got the highest score.", o: ["she passed", "did she pass", "passed she"], a: 1 },
        { q: "No sooner had we sat down ___ the film started.", o: ["when", "than", "then"], a: 1 },
        { q: "Only after the meeting ___ the truth.", o: ["did I realise", "I realised", "I did realise"], a: 0 }
      ] },
    { id: "c1-subj", t: "Thể giả định (It is essential that...)",
      ex: "Sau essential, vital, crucial, recommend, suggest, insist + that, động từ ở dạng nguyên thể không chia (kể cả với he/she).",
      f: "It is essential/vital that + S + V(nguyên thể) | suggest that + S + (should) V", eg: ["It is vital that the government invest in education.", "The doctor recommended that he stop smoking."],
      p: [
        { q: "It is crucial that every child ___ access to clean water.", o: ["has", "have", "had"], a: 1 },
        { q: "She insisted that he ___ on time.", o: ["is", "be", "was being"], a: 1 },
        { q: "I suggest that the company ___ its policy.", o: ["reviews", "review", "reviewed"], a: 1 },
        { q: "It is essential that the data ___ checked carefully.", o: ["is", "be", "are"], a: 1 }
      ] },
    { id: "c1-cleft", t: "Câu chẻ (nhấn mạnh)",
      ex: "Nhấn mạnh một thành phần câu. It is/was ... that/who ...; What ... is/was ... Rất tự nhiên trong Speaking Part 3.",
      f: "It is X that ... | What + S + V + is/was + X", eg: ["It was my mother who taught me to cook.", "What I like most about my city is the food.", "It is the cost that worries people."],
      p: [
        { q: "___ was the price that surprised me.", o: ["What", "It", "This"], a: 1 },
        { q: "What we need ___ more time.", o: ["is", "are", "be"], a: 0 },
        { q: "It was in 2010 ___ I moved to Saigon.", o: ["which", "that", "what"], a: 1 },
        { q: "___ I find difficult is listening to fast speakers.", o: ["That", "What", "It"], a: 1 }
      ] },
    { id: "c1-nom", t: "Danh từ hóa (văn phong học thuật)",
      ex: "Biến động từ/tính từ thành danh từ để câu trang trọng, cô đọng hơn: increase → an increase, decide → decision, important → importance.",
      f: "There was a + adj + N + in ... | The + N + of ... + V", eg: ["Prices increased sharply. → There was a sharp increase in prices.", "People are aware of... → Awareness of ... has grown."],
      p: [
        { q: "\"Unemployment fell dramatically\" = There was a dramatic ___ in unemployment.", o: ["fall", "falling", "fell"], a: 0 },
        { q: "The ___ of new laws reduced crime.", o: ["introduce", "introduction", "introducing of"], a: 1 },
        { q: "The ___ of the bridge took three years.", o: ["construct", "construction", "constructive"], a: 1 },
        { q: "There has been growing ___ of environmental issues.", o: ["aware", "awareness", "awarely"], a: 1 }
      ] },
    { id: "c1-part", t: "Mệnh đề phân từ",
      ex: "Rút gọn mệnh đề cùng chủ ngữ: V-ing (chủ động), V3 (bị động), Having V3 (hành động xảy ra trước).",
      f: "V-ing ..., S + V | V3 ..., S + V | Having + V3 ..., S + V", eg: ["Living abroad, she learnt to be independent.", "Built in 1900, the hotel is a landmark.", "Having finished the report, he went home."],
      p: [
        { q: "___ in the 19th century, the palace attracts many tourists.", o: ["Building", "Built", "Having built"], a: 1 },
        { q: "___ the email, she closed her laptop.", o: ["Having sent", "Sent", "Being send"], a: 0 },
        { q: "___ near the sea, we often go swimming.", o: ["Lived", "Living", "Having lived by"], a: 1 },
        { q: "Students ___ late will not be admitted.", o: ["arriving", "arrived", "arrive"], a: 0 }
      ] }
  ]
};

// Chủ đề luyện nói theo cấp độ
window.SPEAK_MODES = [
  { id: "chat", t: "Trò chuyện tự do", d: "Nói chuyện về bất kỳ chủ đề nào, trợ lý sửa lỗi nhẹ nhàng." },
  { id: "p1", t: "IELTS Speaking Part 1", d: "Câu hỏi ngắn về bản thân, công việc, sở thích." },
  { id: "p2", t: "IELTS Speaking Part 2", d: "Cue card: chuẩn bị 1 phút, nói 1–2 phút." },
  { id: "p3", t: "IELTS Speaking Part 3", d: "Thảo luận sâu, đưa ra quan điểm và lập luận." },
  { id: "role", t: "Tình huống thực tế", d: "Đóng vai: gọi món, phỏng vấn xin việc, hỏi đường, khám bệnh." }
];

window.TOPICS = ["Hometown", "Work & study", "Technology", "Environment", "Health", "Travel", "Education", "Food", "Cities", "Media", "Family", "Hobbies"];
