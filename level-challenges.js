const levelChallengeCopy = {
  zh: {
    types: ["观察", "分类", "排序", "判断", "安全"],
    hints: ["仔细观察题目中的线索。", "想想它最适合属于哪一类。", "先确认目标，再安排正确步骤。", "根据资料和规则作出判断。", "保护人、资料与隐私最重要。"],
    correct: "这是最符合本关知识的选择。",
    scan: "启动观察扫描",
    scanHint: "先扫描线索，再选择答案。",
    drop: "把答案拖到这里",
    dropHint: "拖放到分析区，或直接点击答案卡。",
    order: "依次点击步骤，排出正确顺序",
    checkOrder: "确认顺序",
    resetOrder: "重新排列",
    visionTitle: "AI 视觉辨识台",
    visionHint: "点击图片样本，让 AI 扫描视觉线索。",
    visionReady: "视觉特征已读取，可以作答。",
    soundTitle: "AI 声音辨识台",
    soundHint: "播放声音样本，再判断声音内容。",
    playSound: "播放声音",
    replaySound: "再次播放",
    soundReady: "声音样本播放完成，可以作答。",
    wrong: [
      ["随便猜一个", "🎲", "没有根据资料判断"],
      ["把它当成魔法", "✨", "AI 是技术，不是魔法"],
      ["忽略所有提示", "🙈", "完成任务需要观察和思考"]
    ]
  },
  en: {
    types: ["Observe", "Classify", "Sequence", "Decide", "Safety"],
    hints: ["Look carefully at the clues in the question.", "Think about the most suitable category.", "Confirm the goal, then arrange the steps.", "Use the data and rules to decide.", "Protect people, data, and privacy first."],
    correct: "This choice best matches the knowledge in this level.",
    scan: "Start Observation Scan",
    scanHint: "Scan the clues before choosing an answer.",
    drop: "Drag the answer here",
    dropHint: "Drop a card in the analysis zone, or tap a card.",
    order: "Tap the steps in the correct order",
    checkOrder: "Check Order",
    resetOrder: "Reset",
    visionTitle: "AI Vision Scanner",
    visionHint: "Tap an image sample so AI can scan its visual clues.",
    visionReady: "Visual features captured. You can answer now.",
    soundTitle: "AI Sound Lab",
    soundHint: "Play the sound sample, then identify what it means.",
    playSound: "Play Sound",
    replaySound: "Play Again",
    soundReady: "Sound sample complete. You can answer now.",
    wrong: [
      ["Guess randomly", "🎲", "This does not use the available evidence"],
      ["Treat it as magic", "✨", "AI is technology, not magic"],
      ["Ignore every clue", "🙈", "The task requires observation and thinking"]
    ]
  },
  ms: {
    types: ["Perhati", "Kelaskan", "Susun", "Nilai", "Selamat"],
    hints: ["Perhatikan petunjuk dalam soalan dengan teliti.", "Fikirkan kategori yang paling sesuai.", "Pastikan matlamat, kemudian susun langkah.", "Gunakan data dan peraturan untuk menilai.", "Lindungi manusia, data dan privasi dahulu."],
    correct: "Pilihan ini paling sesuai dengan pengetahuan tahap ini.",
    scan: "Mulakan Imbasan",
    scanHint: "Imbas petunjuk sebelum memilih jawapan.",
    drop: "Seret jawapan ke sini",
    dropHint: "Lepaskan kad di zon analisis, atau tekan kad.",
    order: "Tekan langkah mengikut urutan betul",
    checkOrder: "Semak Urutan",
    resetOrder: "Susun Semula",
    visionTitle: "Pengimbas Visual AI",
    visionHint: "Tekan sampel imej supaya AI mengimbas petunjuk visual.",
    visionReady: "Ciri visual telah dibaca. Kamu boleh menjawab.",
    soundTitle: "Makmal Bunyi AI",
    soundHint: "Mainkan sampel bunyi, kemudian kenal pasti maksudnya.",
    playSound: "Main Bunyi",
    replaySound: "Main Semula",
    soundReady: "Sampel bunyi selesai. Kamu boleh menjawab.",
    wrong: [
      ["Teka secara rawak", "🎲", "Ini tidak menggunakan bukti yang ada"],
      ["Anggap sebagai magik", "✨", "AI ialah teknologi, bukan magik"],
      ["Abaikan semua petunjuk", "🙈", "Tugasan memerlukan pemerhatian dan pemikiran"]
    ]
  }
};

// [challenge type, icon, [Chinese, English, Malay prompt], [Chinese, English, Malay answer]]
const levelChallengeLibrary = {
  2: [
    [0, "🧹", ["家里哪一个装置最可能使用 AI？", "Which home device most likely uses AI?", "Peranti rumah manakah paling mungkin menggunakan AI?"], ["会自动避开家具的扫地机器人", "A robot vacuum that avoids furniture", "Robot vakum yang mengelak perabot"]],
    [1, "📱", ["哪一种功能属于生活中的 AI？", "Which feature is an everyday AI application?", "Ciri manakah ialah aplikasi AI harian?"], ["手机自动把照片按人物分类", "A phone groups photos by person", "Telefon mengumpulkan foto mengikut orang"]],
    [0, "🚦", ["道路上哪里可能藏着 AI？", "Where might AI be used on the road?", "Di manakah AI mungkin digunakan di jalan raya?"], ["根据车流调整时间的交通灯", "Traffic lights that adjust to traffic flow", "Lampu isyarat yang berubah mengikut aliran trafik"]],
    [3, "🎬", ["影片平台为什么会推荐内容？", "Why does a video platform recommend content?", "Mengapa platform video mencadangkan kandungan?"], ["它分析观看记录中的模式", "It analyzes patterns in viewing history", "Ia menganalisis corak sejarah tontonan"]],
    [4, "🔐", ["发现生活中的 AI 后应该注意什么？", "What should you check when finding AI in daily life?", "Apa perlu diperiksa apabila menemui AI dalam kehidupan?"], ["了解用途并检查隐私设置", "Understand its purpose and check privacy settings", "Fahami tujuan dan semak tetapan privasi"]]
  ],
  3: [
    [1, "❤️", ["哪一项是人类拥有的真实能力？", "Which is a genuinely human ability?", "Yang manakah keupayaan manusia sebenar?"], ["真正感受到开心和难过", "Truly feeling happiness and sadness", "Benar-benar berasa gembira dan sedih"]],
    [1, "⚙️", ["哪一项更像 AI 的特点？", "Which is more like an AI strength?", "Yang manakah lebih menyerupai kekuatan AI?"], ["快速计算并找出资料模式", "Calculating quickly and finding data patterns", "Mengira pantas dan mencari corak data"]],
    [3, "💬", ["AI 说“我很开心”代表什么？", "What does it mean when AI says “I am happy”?", "Apa maksud AI berkata “Saya gembira”?"], ["它生成了符合语境的句子", "It generated a sentence that fits the context", "Ia menjana ayat yang sesuai dengan konteks"]],
    [0, "🤝", ["人和 AI 怎样分工比较合适？", "How should people and AI work together?", "Bagaimanakah manusia dan AI patut bekerjasama?"], ["AI 整理资料，人作最后决定", "AI organizes data; a person decides", "AI menyusun data; manusia membuat keputusan"]],
    [4, "🧭", ["收到重要的 AI 建议时应该怎么做？", "What should you do with important AI advice?", "Apa perlu dibuat dengan nasihat AI yang penting?"], ["检查依据并由人最终判断", "Check the evidence and make a human judgement", "Semak bukti dan buat pertimbangan manusia"]]
  ],
  4: [
    [0, "🍎", ["哪些特征能帮助 AI 分辨苹果和橙子？", "What helps AI tell an apple from an orange?", "Apa membantu AI membezakan epal dan oren?"], ["颜色、形状和果皮纹理", "Color, shape, and peel texture", "Warna, bentuk dan tekstur kulit"]],
    [1, "🚌", ["校车应该分到哪一类？", "Which category should a school bus belong to?", "Bas sekolah patut masuk kategori apa?"], ["交通工具", "Vehicle", "Kenderaan"]],
    [0, "🌙", ["图片太暗时 AI 为什么可能认错？", "Why may AI fail on a dark photo?", "Mengapa AI mungkin salah pada foto gelap?"], ["重要特征看不清楚", "Important features are unclear", "Ciri penting tidak dapat dilihat"]],
    [3, "🐱", ["AI 把猫认成狗，接下来应该怎么做？", "AI labels a cat as a dog. What next?", "AI melabel kucing sebagai anjing. Apa seterusnya?"], ["提供图片的正确标签", "Provide the correct image label", "Berikan label imej yang betul"]],
    [4, "🛡️", ["使用人脸识别前最重要的是什么？", "What matters before using face recognition?", "Apa yang penting sebelum pengecaman wajah?"], ["取得同意并保护影像资料", "Get consent and protect image data", "Dapatkan izin dan lindungi data imej"]]
  ],
  5: [
    [0, "🐦", ["花园里的“啾啾”声最可能是什么？", "What is a “tweet-tweet” garden sound?", "Apakah bunyi “cip-cip” di taman?"], ["小鸟的叫声", "A bird calling", "Bunyi burung"]],
    [1, "🚗", ["哪一种属于交通声音？", "Which is a traffic sound?", "Yang manakah bunyi trafik?"], ["汽车喇叭声", "A car horn", "Hon kereta"]],
    [0, "🔊", ["背景很吵时 AI 为什么听不清？", "Why does AI struggle in a noisy place?", "Mengapa AI sukar mendengar di tempat bising?"], ["目标声音被杂音盖住", "Noise covers the target voice", "Bunyi latar menutupi suara sasaran"]],
    [3, "🔁", ["AI 听错重要指令时应该怎么办？", "What should happen when AI mishears a command?", "Apa perlu dibuat apabila AI salah mendengar arahan?"], ["请使用者重复并确认", "Ask the user to repeat and confirm", "Minta pengguna ulang dan sahkan"]],
    [4, "🎙️", ["使用智能音箱应该检查什么？", "What should be checked on a smart speaker?", "Apa perlu diperiksa pada pembesar suara pintar?"], ["麦克风和录音隐私设置", "Microphone and recording privacy settings", "Tetapan privasi mikrofon dan rakaman"]]
  ],
  6: [
    [1, "📚", ["哪一句最适合图书馆播报？", "Which announcement is best for a library?", "Pengumuman manakah sesuai untuk perpustakaan?"], ["请轻声交谈，谢谢配合。", "Please speak softly. Thank you.", "Sila bercakap perlahan. Terima kasih."]],
    [0, "🧠", ["AI 回答问题前应该先做什么？", "What should AI do before answering?", "Apa perlu dibuat AI sebelum menjawab?"], ["找出问题重点和语境", "Find the main point and context", "Cari perkara utama dan konteks"]],
    [3, "🔍", ["AI 不知道答案时应该怎么说？", "What should AI say when it is unsure?", "Apa patut dikatakan AI apabila tidak pasti?"], ["我不确定，让我们一起查证。", "I am not sure. Let us verify it.", "Saya tidak pasti. Mari kita semak."]],
    [1, "⚠️", ["哪一句是友善的安全提醒？", "Which is a friendly safety reminder?", "Yang manakah peringatan keselamatan mesra?"], ["地面湿滑，请慢慢走。", "The floor is wet. Please walk slowly.", "Lantai basah. Sila berjalan perlahan."]],
    [4, "✅", ["重要的 AI 消息发送前应该做什么？", "What should happen before an important AI message is sent?", "Apa perlu berlaku sebelum mesej penting AI dihantar?"], ["由人阅读并确认内容", "A person reviews and confirms it", "Manusia membaca dan mengesahkannya"]]
  ],
  7: [
    [2, "🗺️", ["整理书架的第一步是什么？", "What is the first step in organizing books?", "Apakah langkah pertama menyusun buku?"], ["确认每类书应该放在哪里", "Confirm where each book category belongs", "Sahkan tempat bagi setiap kategori buku"]],
    [2, "🏷️", ["机器人拿起书后下一步是什么？", "What comes after the robot picks up a book?", "Apa selepas robot mengambil buku?"], ["读取标签并找到对应书架", "Read the label and find the matching shelf", "Baca label dan cari rak sepadan"]],
    [3, "❓", ["“把这里弄好”这个指令有什么问题？", "What is wrong with “Fix this place”?", "Apa masalah arahan “Kemaskan tempat ini”?"], ["指令太模糊", "The instruction is too vague", "Arahan terlalu kabur"]],
    [2, "📋", ["哪一个任务顺序最合理？", "Which task sequence is sensible?", "Urutan tugas manakah munasabah?"], ["扫描→分类→摆放→检查", "Scan → classify → place → check", "Imbas → kelas → letak → semak"]],
    [4, "🦺", ["机器人搬重物前应该做什么？", "What should a robot do before moving a heavy object?", "Apa perlu dibuat sebelum robot mengangkat barang berat?"], ["检查重量、路线和周围的人", "Check weight, route, and nearby people", "Semak berat, laluan dan orang berdekatan"]]
  ],
  8: [
    [3, "☔", ["规则是“下雨就带伞”，今天下雨应该？", "Rule: If it rains, take an umbrella. What now?", "Jika hujan, bawa payung. Sekarang hujan, jadi?"], ["带伞", "Take an umbrella", "Bawa payung"]],
    [3, "🚦", ["看到红色交通灯应该怎么做？", "What should you do at a red traffic light?", "Apa perlu dibuat pada lampu merah?"], ["停下来等待", "Stop and wait", "Berhenti dan tunggu"]],
    [1, "🍌", ["判断水果是否成熟需要哪些资料？", "What data helps decide whether fruit is ripe?", "Data apa membantu menentukan buah sudah masak?"], ["颜色、硬度和气味", "Color, firmness, and smell", "Warna, kekerasan dan bau"]],
    [3, "🛤️", ["一条路积水、一条干燥，应该选哪条？", "One route is flooded and one is dry. Choose?", "Satu laluan banjir dan satu kering. Pilih mana?"], ["干燥且没有障碍的路线", "The dry route without obstacles", "Laluan kering tanpa halangan"]],
    [4, "✋", ["两条规则冲突时 AI 应该怎么做？", "What should AI do when rules conflict?", "Apa perlu dibuat apabila peraturan bercanggah?"], ["暂停并请人确认", "Pause and ask a person", "Berhenti dan minta manusia mengesahkan"]]
  ],
  9: [
    [1, "🍎", ["哪组资料最适合训练 AI 认识苹果？", "Which data best trains AI to recognize apples?", "Data mana terbaik untuk melatih AI mengenal epal?"], ["不同角度和颜色的苹果照片", "Apple photos from different angles and colors", "Foto epal dengan sudut dan warna berbeza"]],
    [0, "🖼️", ["为什么一张照片不够训练 AI？", "Why is one photo not enough for training?", "Mengapa satu foto tidak cukup untuk latihan?"], ["一个例子不能代表所有情况", "One example cannot represent every case", "Satu contoh tidak mewakili semua keadaan"]],
    [1, "🏷️", ["苹果被错误标成橙子会怎样？", "What if an apple is labeled as an orange?", "Apa jika epal dilabel sebagai oren?"], ["AI 可能学会错误分类", "AI may learn the wrong classification", "AI mungkin belajar pengelasan yang salah"]],
    [3, "🧪", ["AI 一直分错水果时先检查什么？", "What should be checked when AI keeps sorting fruit wrongly?", "Apa perlu diperiksa apabila AI selalu salah mengelaskan buah?"], ["训练样本和标签", "Training samples and labels", "Sampel dan label latihan"]],
    [4, "🔒", ["收集训练照片时要注意什么？", "What matters when collecting training photos?", "Apa perlu dijaga ketika mengumpul foto latihan?"], ["取得同意并保护个人资料", "Get consent and protect personal data", "Dapatkan izin dan lindungi data peribadi"]]
  ],
  10: [
    [0, "📊", ["资料越多，AI 就一定越聪明吗？", "Does more data always make AI smarter?", "Adakah lebih banyak data sentiasa menjadikan AI pintar?"], ["不一定，资料也要正确和多样", "No. Data must also be correct and diverse", "Tidak. Data juga mesti betul dan pelbagai"]],
    [1, "⚖️", ["哪种资料最容易造成偏见？", "Which data is most likely to create bias?", "Data mana paling mungkin menghasilkan bias?"], ["只代表一种人群的资料", "Data representing only one group", "Data yang mewakili satu kumpulan sahaja"]],
    [3, "🧫", ["新版 AI 变差时应该怎样检查？", "How should a weaker new AI version be checked?", "Bagaimana menyemak versi AI baharu yang lemah?"], ["用同一测试集比较新旧版本", "Compare both versions on the same test set", "Bandingkan kedua-dua versi pada set ujian sama"]],
    [2, "🔄", ["正确的 AI 改善流程是什么？", "What is a good AI improvement cycle?", "Apakah kitaran peningkatan AI yang baik?"], ["整理资料→训练→测试→修正", "Prepare → train → test → correct", "Sedia → latih → uji → baiki"]],
    [4, "🛡️", ["AI 升级上线前还要检查什么？", "What must be checked before an AI upgrade is released?", "Apa perlu diperiksa sebelum naik taraf AI digunakan?"], ["安全、公平与隐私", "Safety, fairness, and privacy", "Keselamatan, keadilan dan privasi"]]
  ],
  11: [
    [1, "🎒", ["教 AI 认识书包的第一步是什么？", "What is the first step in teaching AI a schoolbag?", "Apakah langkah pertama mengajar AI mengenal beg sekolah?"], ["提供多张照片并正确标注", "Provide many correctly labeled photos", "Beri banyak foto dengan label betul"]],
    [0, "👜", ["AI 把手提袋当成书包时怎样反馈？", "How should you correct a tote bag labeled as a schoolbag?", "Bagaimana membetulkan beg tangan yang dilabel beg sekolah?"], ["说明正确名称和两者差别", "Give the correct name and explain the difference", "Berikan nama betul dan jelaskan perbezaan"]],
    [1, "🗂️", ["哪组示范更适合教学？", "Which examples are better for teaching?", "Contoh manakah lebih baik untuk mengajar?"], ["不同颜色、大小和角度的书包", "Schoolbags in different colors, sizes, and angles", "Beg sekolah dengan warna, saiz dan sudut berbeza"]],
    [3, "🧪", ["怎样检查 AI 是否真的学会？", "How can you check whether AI really learned?", "Bagaimana memeriksa AI benar-benar belajar?"], ["用没见过的新照片测试", "Test it with unseen new photos", "Uji dengan foto baharu yang belum dilihat"]],
    [4, "👩‍🏫", ["AI 一直出错时小老师应该怎么做？", "What should a teacher do when AI keeps making mistakes?", "Apa perlu dibuat guru apabila AI selalu salah?"], ["检查教材并耐心重新示范", "Check the lesson and demonstrate again patiently", "Semak pelajaran dan tunjuk semula dengan sabar"]]
  ],
  12: [
    [4, "🏠", ["哪项资料不能随便告诉 AI？", "Which information should not be casually shared with AI?", "Maklumat mana tidak patut dikongsi dengan AI?"], ["家庭地址和身份证号码", "Home address and identity-card number", "Alamat rumah dan nombor kad pengenalan"]],
    [3, "⚖️", ["AI 记住喜好有什么好处和风险？", "What is a benefit and risk of AI remembering preferences?", "Apakah faedah dan risiko AI mengingati pilihan?"], ["推荐更适合，但会保存个人资料", "Better suggestions, but personal data is stored", "Cadangan lebih baik tetapi data peribadi disimpan"]],
    [4, "🚨", ["AI 给出危险建议时应该怎么做？", "What should you do with dangerous AI advice?", "Apa perlu dibuat dengan nasihat AI yang berbahaya?"], ["停止操作并告诉可信任的大人", "Stop and tell a trusted adult", "Berhenti dan beritahu orang dewasa dipercayai"]],
    [1, "🧾", ["哪一种 AI 设计比较负责任？", "Which AI design is more responsible?", "Reka bentuk AI manakah lebih bertanggungjawab?"], ["说明资料用途并允许删除记录", "Explain data use and allow records to be deleted", "Terangkan penggunaan data dan benarkan rekod dipadam"]],
    [4, "🛡️", ["AI 学院最重要的毕业原则是什么？", "What is the most important AI graduation principle?", "Apakah prinsip tamat Akademi AI yang paling penting?"], ["善用 AI、查证结果并保护人", "Use AI kindly, verify results, and protect people", "Guna AI dengan baik, semak hasil dan lindungi manusia"]]
  ]
};
