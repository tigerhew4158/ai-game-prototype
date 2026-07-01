const LANG_DEFAULT = "zh";
const LANG_TIMEOUT_SECONDS = 10;

const i18n = {
  zh: {
    htmlLang: "zh-CN",
    sceneSign: "AI学院",
    countdown: (seconds) => `${seconds} 秒后默认使用简体中文`,
    homeTitle: "AI启蒙家 01",
    homeSubtitle: "AI五感探险学院",
    heroTagline: "眼、耳、口、手、脑：认识AI、发现AI、善用AI！",
    startGame: "▶ 开始游戏",
    guideButton: "📖 游戏说明",
    teacherEntry: "👩‍🏫 老师模式",
    mapTitle: "AI启蒙家 · 章节地图",
    mapSubtitle: "探索 AI 世界，开启智慧冒险之旅！",
    stageLabel: "关卡",
    questionLabel: "题目",
    missionRibbon: "任务目标",
    rewardTitle: "通关奖励",
    hintButton: "💡 提示",
    nextQuestion: "下一题",
    finishLevel: "完成关卡",
    bagButton: "🎒 我的背包",
    atlasButton: "📖 知识图鉴",
    achievementsButton: "🏆 成就",
    shopButton: "🏪 商店",
    settingsButton: "⚙ 设置",
    teacherTitle: "老师模式",
    teacherSubtitle: "课堂引导、关卡目标与学生观察点",
    levelInfo: "关卡资讯",
    welcome: "欢迎来到AI学院！",
    chooseLevel: "选择一个章节开始你的 AI 学习冒险吧。",
    missionGoal: "任务目标",
    learnBasics: "学习 AI 基础知识",
    completeTasks: "完成趣味小任务",
    collectStars: "收集星星，解锁新章节",
    levelPrefix: "第",
    levelSuffix: "关",
    reward: "奖励",
    currentStars: "当前星星",
    notCleared: "尚未通关",
    previewTitle: "关卡预告",
    previewBody: (title, mission) => `<p><strong>${title}</strong></p><p>本关目标：${mission}</p>`,
    levelCompleteTitle: "通关成功！",
    levelCompleteBody: (stars) => `<p>你完成了第 1 关，获得 <strong>${"★".repeat(stars)}</strong> 和「AI入学徽章」。</p><p>本关总结：AI 是会帮我们完成一些聪明任务的工具，但它不是魔法，也不是人。</p><p><button class="primary-button small" id="backToMapFromModal">回到地图</button></p>`,
    correctFeedback: "答对啦！AI 可以根据资料和规则帮我们完成聪明任务。",
    wrongFeedback: "再想想：AI 通常会识别、分类、回答或推荐。",
    hintPrefix: "提示：",
    teacherQuestion: "课堂提问：",
    teacherObserve: "观察学生：",
    teacherActivity: "活动建议：",
    modalFallbackTitle: "提示",
    modalFallbackBody: "<p>请返回章节地图继续你的 AI 学习冒险。</p>",
    achievementText: (stars, hasBadge) => `当前星星：${stars}。${hasBadge ? "已获得：AI入学徽章。" : "完成第 1 关即可获得第一枚徽章。"}`,
    modals: {
      guide: {
        title: "游戏说明",
        body: ""
      },
      notice: { title: "公告", body: "" },
      settings: { title: "设置", body: "" },
      achievements: { title: "成就", body: "<p id='achievementText'></p>" },
      bag: { title: "我的背包", body: "<p>背包会收集徽章、图鉴卡和机器人装扮。完成第 1 关后会获得 AI入学徽章。</p>" },
      atlas: { title: "知识图鉴", body: "<p>图鉴会记录每关的知识总结。第 1 关总结：AI 是会帮我们完成一些聪明任务的工具。</p>" },
      shop: { title: "商店", body: "" }
    },
    levelOne: {
      title: "AI是什么？",
      subtitle: "帮助小机器人完成 AI 学院入学问答",
      mission: "判断哪些物品可能使用了 AI，认识 AI 不是魔法，而是能根据资料和规则完成任务的智能工具。",
      reward: "AI入学徽章 + 星星奖励"
    }
  },
  en: {
    htmlLang: "en",
    sceneSign: "AI Academy",
    countdown: (seconds) => `Defaulting to Chinese in ${seconds}s`,
    homeTitle: "AI Starter 01",
    homeSubtitle: "AI Five-Senses Adventure Academy",
    heroTagline: "Eyes, ears, mouth, hands, brain: know AI, find AI, use AI!",
    startGame: "▶ Start Game",
    guideButton: "📖 Game Guide",
    teacherEntry: "👩‍🏫 Teacher Mode",
    mapTitle: "AI Starter · Chapter Map",
    mapSubtitle: "Explore the world of AI and begin your smart adventure!",
    stageLabel: "Levels",
    questionLabel: "Question",
    missionRibbon: "Mission",
    rewardTitle: "Reward",
    hintButton: "💡 Hint",
    nextQuestion: "Next",
    finishLevel: "Finish Level",
    bagButton: "🎒 Backpack",
    atlasButton: "📖 Knowledge Atlas",
    achievementsButton: "🏆 Achievements",
    shopButton: "🏪 Shop",
    settingsButton: "⚙ Settings",
    teacherTitle: "Teacher Mode",
    teacherSubtitle: "Class prompts, level goals, and student observation points",
    levelInfo: "Level Info",
    welcome: "Welcome to AI Academy!",
    chooseLevel: "Choose a chapter to begin your AI learning adventure.",
    missionGoal: "Mission Goals",
    learnBasics: "Learn basic AI ideas",
    completeTasks: "Complete fun mini tasks",
    collectStars: "Collect stars and unlock new chapters",
    levelPrefix: "Level ",
    levelSuffix: "",
    reward: "Reward",
    currentStars: "Current stars",
    notCleared: "Not cleared yet",
    previewTitle: "Level Preview",
    previewBody: (title, mission) => `<p><strong>${title}</strong></p><p>Goal: ${mission}</p>`,
    levelCompleteTitle: "Level Complete!",
    levelCompleteBody: (stars) => `<p>You completed Level 1 and earned <strong>${"★".repeat(stars)}</strong> plus the AI Entry Badge.</p><p>Summary: AI is a tool that can help us do smart tasks, but it is not magic and it is not a person.</p><p><button class="primary-button small" id="backToMapFromModal">Back to Map</button></p>`,
    correctFeedback: "Correct! AI can use data and rules to help us complete smart tasks.",
    wrongFeedback: "Try again: AI often identifies, sorts, answers, or recommends.",
    hintPrefix: "Hint: ",
    teacherQuestion: "Class question: ",
    teacherObserve: "Observe: ",
    teacherActivity: "Activity: ",
    modalFallbackTitle: "Note",
    modalFallbackBody: "<p>Return to the chapter map to continue your AI learning adventure.</p>",
    achievementText: (stars, hasBadge) => `Stars: ${stars}. ${hasBadge ? "Unlocked: AI Entry Badge." : "Complete Level 1 to earn your first badge."}`,
    modals: {
      guide: {
        title: "Game Guide",
        body: ""
      },
      notice: { title: "Notice", body: "" },
      settings: { title: "Settings", body: "" },
      achievements: { title: "Achievements", body: "<p id='achievementText'></p>" },
      bag: { title: "Backpack", body: "<p>Your backpack will collect badges, atlas cards, and robot outfits. Complete Level 1 to earn the AI Entry Badge.</p>" },
      atlas: { title: "Knowledge Atlas", body: "<p>The atlas records each level summary. Level 1: AI is a tool that helps us complete smart tasks.</p>" },
      shop: { title: "Shop", body: "" }
    },
    levelOne: {
      title: "What is AI?",
      subtitle: "Help the little robot finish the AI Academy entrance quiz",
      mission: "Decide which items may use AI, and learn that AI is not magic. It is a smart tool that uses data and rules to complete tasks.",
      reward: "AI Entry Badge + Stars"
    }
  },
  ms: {
    htmlLang: "ms",
    sceneSign: "Akademi AI",
    countdown: (seconds) => `Akan guna Bahasa Cina dalam ${seconds}s`,
    homeTitle: "Peneroka AI 01",
    homeSubtitle: "Akademi Lima Deria AI",
    heroTagline: "Mata, telinga, mulut, tangan, otak: kenali AI, cari AI, guna AI!",
    startGame: "▶ Mula Permainan",
    guideButton: "📖 Panduan Permainan",
    teacherEntry: "👩‍🏫 Mod Guru",
    mapTitle: "Peneroka AI · Peta Bab",
    mapSubtitle: "Terokai dunia AI dan mulakan pengembaraan pintar!",
    stageLabel: "Tahap",
    questionLabel: "Soalan",
    missionRibbon: "Misi",
    rewardTitle: "Ganjaran",
    hintButton: "💡 Petunjuk",
    nextQuestion: "Seterusnya",
    finishLevel: "Selesaikan Tahap",
    bagButton: "🎒 Beg Saya",
    atlasButton: "📖 Atlas Ilmu",
    achievementsButton: "🏆 Pencapaian",
    shopButton: "🏪 Kedai",
    settingsButton: "⚙ Tetapan",
    teacherTitle: "Mod Guru",
    teacherSubtitle: "Panduan kelas, matlamat tahap dan pemerhatian murid",
    levelInfo: "Maklumat Tahap",
    welcome: "Selamat datang ke Akademi AI!",
    chooseLevel: "Pilih satu bab untuk mula belajar AI.",
    missionGoal: "Matlamat Misi",
    learnBasics: "Belajar asas AI",
    completeTasks: "Selesaikan tugasan mini",
    collectStars: "Kumpul bintang dan buka bab baharu",
    levelPrefix: "Tahap ",
    levelSuffix: "",
    reward: "Ganjaran",
    currentStars: "Bintang semasa",
    notCleared: "Belum selesai",
    previewTitle: "Pratonton Tahap",
    previewBody: (title, mission) => `<p><strong>${title}</strong></p><p>Matlamat: ${mission}</p>`,
    levelCompleteTitle: "Tahap Selesai!",
    levelCompleteBody: (stars) => `<p>Anda menyelesaikan Tahap 1 dan mendapat <strong>${"★".repeat(stars)}</strong> serta Lencana Masuk AI.</p><p>Ringkasan: AI ialah alat yang membantu kita membuat tugasan pintar, tetapi AI bukan magik dan bukan manusia.</p><p><button class="primary-button small" id="backToMapFromModal">Kembali ke Peta</button></p>`,
    correctFeedback: "Betul! AI boleh menggunakan data dan peraturan untuk membantu kita membuat tugasan pintar.",
    wrongFeedback: "Cuba fikir lagi: AI sering mengecam, menyusun, menjawab atau mencadangkan.",
    hintPrefix: "Petunjuk: ",
    teacherQuestion: "Soalan kelas: ",
    teacherObserve: "Pemerhatian: ",
    teacherActivity: "Aktiviti: ",
    modalFallbackTitle: "Nota",
    modalFallbackBody: "<p>Kembali ke peta bab untuk meneruskan pengembaraan pembelajaran AI.</p>",
    achievementText: (stars, hasBadge) => `Bintang: ${stars}. ${hasBadge ? "Dibuka: Lencana Masuk AI." : "Selesaikan Tahap 1 untuk mendapat lencana pertama."}`,
    modals: {
      guide: {
        title: "Panduan Permainan",
        body: ""
      },
      notice: { title: "Pengumuman", body: "" },
      settings: { title: "Tetapan", body: "" },
      achievements: { title: "Pencapaian", body: "<p id='achievementText'></p>" },
      bag: { title: "Beg Saya", body: "<p>Beg akan menyimpan lencana, kad atlas dan pakaian robot. Selesaikan Tahap 1 untuk mendapat Lencana Masuk AI.</p>" },
      atlas: { title: "Atlas Ilmu", body: "<p>Atlas merekod ringkasan setiap tahap. Tahap 1: AI ialah alat yang membantu kita membuat tugasan pintar.</p>" },
      shop: { title: "Kedai", body: "" }
    },
    levelOne: {
      title: "Apakah AI?",
      subtitle: "Bantu robot kecil menjawab kuiz masuk Akademi AI",
      mission: "Tentukan objek yang mungkin menggunakan AI, dan fahami bahawa AI bukan magik. AI ialah alat pintar yang menggunakan data dan peraturan untuk menyelesaikan tugasan.",
      reward: "Lencana Masuk AI + Bintang"
    }
  }
};

const levels = [
  {
    id: 1,
    zh: ["AI是什么？", "认识 AI 的基本含义", "帮助小机器人完成 AI 学院入学问答。", "你见过哪些看起来很聪明的机器？", "是否能用自己的话描述 AI。", "AI入学徽章"],
    en: ["What is AI?", "Understand the basic idea of AI", "Help the robot finish the AI Academy entrance quiz.", "What smart machines have you seen before?", "Can the student describe AI in their own words?", "AI Entry Badge"],
    ms: ["Apakah AI?", "Fahami maksud asas AI", "Bantu robot menjawab kuiz masuk Akademi AI.", "Mesin pintar apa yang pernah kamu lihat?", "Bolehkah murid menerangkan AI dengan kata sendiri?", "Lencana Masuk AI"]
  },
  {
    id: 2,
    zh: ["AI在哪里？", "发现生活中的 AI", "在校园、家庭和路上找出可能使用 AI 的工具。", "教室里有没有可能用到 AI 的地方？", "是否能从生活中发现 AI。", "生活侦探图鉴卡"],
    en: ["Where is AI?", "Find AI in daily life", "Find tools that may use AI at school, home, and on the road.", "Where could AI be used in the classroom?", "Can the student find AI in everyday life?", "Life Detective Atlas Card"],
    ms: ["Di manakah AI?", "Cari AI dalam kehidupan harian", "Cari alat yang mungkin guna AI di sekolah, rumah dan jalan raya.", "Di mana AI boleh digunakan dalam bilik darjah?", "Bolehkah murid mencari AI dalam kehidupan harian?", "Kad Atlas Detektif Harian"]
  },
  {
    id: 3,
    zh: ["AI和人不一样", "理解 AI 和人的区别", "把人类特点和 AI 特点拖到正确区域。", "AI 和小朋友最大的不同是什么？", "是否理解 AI 不是人。", "人机区别徽章"],
    en: ["AI and People Are Different", "Understand how AI differs from people", "Sort human traits and AI traits into the correct areas.", "What is the biggest difference between AI and children?", "Does the student understand that AI is not a person?", "Human-AI Difference Badge"],
    ms: ["AI dan Manusia Berbeza", "Fahami perbezaan AI dan manusia", "Susun ciri manusia dan ciri AI ke tempat yang betul.", "Apakah perbezaan terbesar antara AI dan kanak-kanak?", "Adakah murid faham AI bukan manusia?", "Lencana Beza Manusia-AI"]
  },
  {
    id: 4,
    zh: ["AI的眼睛", "认识图像识别", "帮助 AI 眼睛识别动物、水果和交通工具。", "AI 看图片会不会看错？为什么？", "是否能观察图像特征。", "AI眼睛图鉴卡"],
    en: ["AI's Eyes", "Learn image recognition", "Help AI eyes identify animals, fruits, and vehicles.", "Can AI make mistakes when looking at pictures? Why?", "Can the student observe image features?", "AI Eyes Atlas Card"],
    ms: ["Mata AI", "Belajar pengecaman imej", "Bantu mata AI mengecam haiwan, buah dan kenderaan.", "Bolehkah AI tersilap melihat gambar? Mengapa?", "Bolehkah murid memerhati ciri imej?", "Kad Atlas Mata AI"]
  },
  {
    id: 5,
    zh: ["AI的耳朵", "认识语音和声音识别", "听出声音来源，帮机器人整理花园声音。", "如果教室很吵，AI 听声音会怎样？", "是否能区分声音信息。", "AI耳朵徽章"],
    en: ["AI's Ears", "Learn speech and sound recognition", "Identify sound sources and help the robot sort garden sounds.", "What happens if a classroom is too noisy for AI?", "Can the student distinguish sound information?", "AI Ears Badge"],
    ms: ["Telinga AI", "Belajar pengecaman suara dan bunyi", "Kenal pasti sumber bunyi dan bantu robot menyusun bunyi taman.", "Apa berlaku jika kelas terlalu bising untuk AI?", "Bolehkah murid membezakan maklumat bunyi?", "Lencana Telinga AI"]
  },
  {
    id: 6,
    zh: ["AI的嘴巴", "认识语音生成和回答", "帮机器人选择清楚、友善的广播语言。", "AI 回答的话一定正确吗？", "是否能进行语言表达和判断。", "会说话的小助手"],
    en: ["AI's Mouth", "Learn voice generation and answers", "Help the robot choose clear and friendly announcement lines.", "Are AI answers always correct?", "Can the student express and judge language?", "Talking Helper Outfit"],
    ms: ["Mulut AI", "Belajar suara dan jawapan AI", "Bantu robot memilih ayat pengumuman yang jelas dan mesra.", "Adakah jawapan AI sentiasa betul?", "Bolehkah murid membuat ungkapan dan penilaian bahasa?", "Pembantu Bersuara"]
  },
  {
    id: 7,
    zh: ["AI会做吗？", "理解 AI 执行任务需要目标和步骤", "指挥 AI 小助手整理学院仓库。", "如果指令不清楚，AI 会发生什么？", "是否能理解任务步骤。", "任务执行徽章"],
    en: ["Can AI Do Tasks?", "AI needs goals and steps to do tasks", "Guide the AI helper to tidy the academy storage room.", "What happens if instructions are unclear?", "Can the student understand task steps?", "Task Badge"],
    ms: ["Bolehkah AI Buat Tugas?", "AI perlukan matlamat dan langkah", "Arahkan pembantu AI mengemas stor akademi.", "Apa berlaku jika arahan tidak jelas?", "Bolehkah murid faham langkah tugasan?", "Lencana Tugasan"]
  },
  {
    id: 8,
    zh: ["AI会想吗？", "认识规则和条件判断", "根据规则帮助机器人选择安全路线。", "判断一件事时，我们需要看哪些信息？", "是否能根据条件推理。", "小小判断员图鉴卡"],
    en: ["Can AI Think?", "Learn rules and conditions", "Use rules to help the robot choose a safe route.", "What information do we need when making a decision?", "Can the student reason with conditions?", "Little Judge Atlas Card"],
    ms: ["Bolehkah AI Berfikir?", "Belajar peraturan dan syarat", "Guna peraturan untuk bantu robot memilih laluan selamat.", "Maklumat apa perlu dilihat sebelum membuat keputusan?", "Bolehkah murid membuat penaakulan bersyarat?", "Kad Atlas Hakim Kecil"]
  },
  {
    id: 9,
    zh: ["AI会学吗？", "理解样本、训练和反馈", "训练机器人分辨苹果和橙子。", "为什么 AI 需要看很多例子？", "是否理解样本学习。", "训练师徽章"],
    en: ["Can AI Learn?", "Understand examples, training, and feedback", "Train the robot to tell apples from oranges.", "Why does AI need many examples?", "Does the student understand learning from examples?", "Trainer Badge"],
    ms: ["Bolehkah AI Belajar?", "Fahami contoh, latihan dan maklum balas", "Latih robot membezakan epal dan oren.", "Mengapa AI perlukan banyak contoh?", "Adakah murid faham pembelajaran melalui contoh?", "Lencana Jurulatih"]
  },
  {
    id: 10,
    zh: ["AI会变聪明吗？", "资料质量会影响 AI 表现", "找出机器人总答错的原因并改进。", "什么样的资料会让 AI 学错？", "是否能发现数据质量问题。", "AI升级星"],
    en: ["Can AI Get Smarter?", "Data quality affects AI performance", "Find why the robot keeps answering wrong and improve it.", "What kind of data makes AI learn wrongly?", "Can the student spot data quality problems?", "AI Upgrade Star"],
    ms: ["Bolehkah AI Jadi Lebih Pintar?", "Kualiti data mempengaruhi prestasi AI", "Cari sebab robot selalu salah dan baikinya.", "Data apakah boleh menyebabkan AI belajar salah?", "Bolehkah murid mengesan masalah kualiti data?", "Bintang Naik Taraf AI"]
  },
  {
    id: 11,
    zh: ["我教AI学", "通过标注和反馈教 AI", "成为 AI 小老师，教机器人认识校园物品。", "你会怎样教一个机器人认识书包？", "是否能清楚示范和反馈。", "AI小老师徽章"],
    en: ["I Teach AI", "Teach AI with labels and feedback", "Become an AI teacher and teach the robot school objects.", "How would you teach a robot to recognize a schoolbag?", "Can the student demonstrate and give feedback clearly?", "AI Little Teacher Badge"],
    ms: ["Saya Mengajar AI", "Ajar AI dengan label dan maklum balas", "Jadi guru kecil AI dan ajar robot mengenal objek sekolah.", "Bagaimana kamu mengajar robot mengenal beg sekolah?", "Bolehkah murid memberi contoh dan maklum balas dengan jelas?", "Lencana Guru Kecil AI"]
  },
  {
    id: 12,
    zh: ["AI会记忆吗？", "认识记录、偏好与隐私保护", "决定哪些资料可以记，哪些资料不能随便记。", "哪些资料不能随便告诉 AI？", "是否有基础隐私意识。", "AI安全毕业证"],
    en: ["Can AI Remember?", "Learn records, preferences, and privacy", "Decide what data can be saved and what should not be saved casually.", "What information should not be shared with AI casually?", "Does the student have basic privacy awareness?", "AI Safety Certificate"],
    ms: ["Bolehkah AI Mengingat?", "Belajar rekod, pilihan dan privasi", "Tentukan data yang boleh disimpan dan yang tidak patut disimpan sesuka hati.", "Maklumat apa tidak patut diberi kepada AI sesuka hati?", "Adakah murid ada kesedaran privasi asas?", "Sijil Keselamatan AI"]
  }
];

const levelOneQuestions = {
  zh: [
    ["下面哪一个最可能使用了 AI？", "它会听你说话，并根据你的话做出回答。", [["语音助手", "🎙️", "能听懂问题并回答", true], ["普通铅笔", "✏️", "需要人自己书写", false], ["纸杯", "🥤", "不会处理资料", false], ["橡皮擦", "🧽", "只是普通工具", false]]],
    ["AI 是什么？", "AI 不是魔法，也不是小朋友，它是一种会完成聪明任务的工具。", [["会根据资料完成任务的工具", "🤖", "这是本关核心概念", true], ["一定有身体的机器人", "🦾", "AI 不一定有身体", false], ["会真正生气的人", "😠", "AI 没有人的真实情感", false], ["只会发光的玩具", "💡", "发光不代表 AI", false]]],
    ["下面哪件事比较像 AI 能帮忙做的？", "想一想：AI 常常会识别、推荐、分类或回答。", [["相册自动找出小狗照片", "🐶", "这是图像识别", true], ["石头静静躺在地上", "🪨", "没有处理信息", false], ["普通尺子量长度", "📏", "这是普通工具", false], ["水杯装水", "💧", "没有智能判断", false]]],
    ["AI 的回答一定都正确吗？", "AI 很有用，但也可能看错、听错或答错。", [["不一定，要检查", "🔍", "使用 AI 要会判断", true], ["一定正确", "✅", "AI 也会出错", false], ["永远不能用", "🚫", "AI 可以帮忙，但要聪明使用", false], ["只要漂亮就正确", "🎨", "外观不能代表答案对错", false]]],
    ["如果想让 AI 认识更多东西，我们可以怎么做？", "AI 可以从例子、资料和反馈中学习。", [["给它更多正确例子", "🗂️", "好样本能帮助学习", true], ["对它大喊", "📢", "大喊不会让资料变好", false], ["把问题藏起来", "🫣", "AI 需要清楚资料", false], ["不给任何提示", "❔", "没有资料就难学习", false]]]
  ],
  en: [
    ["Which item is most likely to use AI?", "It listens to your voice and responds to what you say.", [["Voice assistant", "🎙️", "Understands questions and replies", true], ["Pencil", "✏️", "You write with it yourself", false], ["Paper cup", "🥤", "Does not process data", false], ["Eraser", "🧽", "A simple tool", false]]],
    ["What is AI?", "AI is not magic or a child. It is a tool that can do smart tasks.", [["A tool that uses data to complete tasks", "🤖", "This is the key idea", true], ["Always a robot with a body", "🦾", "AI does not always have a body", false], ["A person who can truly get angry", "😠", "AI does not have real human feelings", false], ["A toy that only lights up", "💡", "Lights do not mean AI", false]]],
    ["Which task is more like something AI can help with?", "AI often identifies, recommends, sorts, or answers.", [["An album finds dog photos automatically", "🐶", "This is image recognition", true], ["A stone sits on the ground", "🪨", "No information processing", false], ["A ruler measures length", "📏", "This is a simple tool", false], ["A cup holds water", "💧", "No smart judgement", false]]],
    ["Are AI answers always correct?", "AI is useful, but it can see, hear, or answer incorrectly.", [["Not always. We should check.", "🔍", "We need judgement when using AI", true], ["Always correct", "✅", "AI can make mistakes", false], ["Never use it", "🚫", "AI can help if used wisely", false], ["Pretty means correct", "🎨", "Looks do not prove correctness", false]]],
    ["How can we help AI recognize more things?", "AI can learn from examples, data, and feedback.", [["Give it more correct examples", "🗂️", "Good examples help learning", true], ["Shout at it", "📢", "Shouting does not improve data", false], ["Hide the question", "🫣", "AI needs clear data", false], ["Give no hints", "❔", "Learning is hard without data", false]]]
  ],
  ms: [
    ["Objek manakah paling mungkin menggunakan AI?", "Ia mendengar suara kamu dan menjawab berdasarkan kata-kata kamu.", [["Pembantu suara", "🎙️", "Faham soalan dan menjawab", true], ["Pensel biasa", "✏️", "Kita menulis sendiri", false], ["Cawan kertas", "🥤", "Tidak memproses data", false], ["Pemadam", "🧽", "Alat biasa sahaja", false]]],
    ["Apakah AI?", "AI bukan magik atau kanak-kanak. AI ialah alat yang boleh membuat tugasan pintar.", [["Alat yang guna data untuk tugasan", "🤖", "Ini idea utama tahap ini", true], ["Mesti robot berbadan", "🦾", "AI tidak semestinya ada badan", false], ["Manusia yang benar-benar marah", "😠", "AI tiada perasaan manusia sebenar", false], ["Mainan yang hanya bercahaya", "💡", "Cahaya tidak bermaksud AI", false]]],
    ["Tugasan mana lebih seperti bantuan AI?", "AI sering mengecam, mencadang, menyusun atau menjawab.", [["Album mencari foto anjing automatik", "🐶", "Ini pengecaman imej", true], ["Batu diam di atas tanah", "🪨", "Tiada pemprosesan maklumat", false], ["Pembaris mengukur panjang", "📏", "Ini alat biasa", false], ["Cawan menyimpan air", "💧", "Tiada penilaian pintar", false]]],
    ["Adakah jawapan AI sentiasa betul?", "AI berguna, tetapi AI boleh tersilap melihat, mendengar atau menjawab.", [["Tidak semestinya. Perlu semak.", "🔍", "Kita perlu menilai semasa guna AI", true], ["Sentiasa betul", "✅", "AI boleh salah", false], ["Jangan guna langsung", "🚫", "AI boleh membantu jika digunakan dengan bijak", false], ["Cantik bermaksud betul", "🎨", "Rupa tidak membuktikan jawapan betul", false]]],
    ["Bagaimana bantu AI mengenal lebih banyak benda?", "AI boleh belajar daripada contoh, data dan maklum balas.", [["Beri lebih banyak contoh betul", "🗂️", "Contoh baik membantu pembelajaran", true], ["Menjerit kepadanya", "📢", "Jeritan tidak membaiki data", false], ["Sembunyikan soalan", "🫣", "AI perlukan data jelas", false], ["Tidak beri petunjuk", "❔", "Sukar belajar tanpa data", false]]]
  ]
};

const equipmentItems = [
  { icon: "🎓", stats: { wisdom: 20, curiosity: 10 }, zh: ["启蒙学帽", "一顶代表智慧起航的学帽。佩戴后，小启将开启对人工智能基础概念的探索，点亮智慧的初显微光。"], en: ["Starter Scholar Cap", "A cap that marks the beginning of wisdom. It starts Xiaoqi's exploration of core AI concepts."], ms: ["Topi Pelajar Permulaan", "Topi yang menandakan permulaan kebijaksanaan dan penerokaan konsep asas AI."] },
  { icon: "🔎", stats: { hp: 50, curiosity: 15 }, zh: ["生活侦探镜", "具有特殊扫描功能的放大镜，帮助小启在日常生活中发现身边的 AI 技术与智能应用。"], en: ["Daily Detective Lens", "A special scanning lens that reveals AI technologies and smart applications hidden in daily life."], ms: ["Kanta Detektif Harian", "Kanta pengimbas khas untuk mencari teknologi AI dan aplikasi pintar dalam kehidupan harian."] },
  { icon: "🏅", stats: { defense: 15, wisdom: 25 }, zh: ["人机思辨徽章", "闪耀理性光芒的星型徽章，帮助小启理解人类情感与机器计算之间的本质区别。"], en: ["Human-AI Thinking Badge", "A rational star badge that helps distinguish human emotions from machine computation."], ms: ["Lencana Fikir Manusia-AI", "Lencana rasional yang membantu membezakan emosi manusia dengan pengiraan mesin."] },
  { icon: "🥽", stats: { attack: 15, wisdom: 20 }, zh: ["视觉观察镜", "充满未来科技感的护目镜，具象化计算机视觉能力，让小启识别、分类并理解图像与色彩。"], en: ["Vision Observation Goggles", "Futuristic goggles representing computer vision, image recognition, classification, and color understanding."], ms: ["Gogal Pemerhatian Visual", "Gogal futuristik yang melambangkan penglihatan komputer, pengecaman dan pengelasan imej."] },
  { icon: "🎧", stats: { hp: 60, defense: 10 }, zh: ["音波耳机", "具备高精度解码能力的科技耳机，让小启听懂语言并过滤复杂的背景杂音。"], en: ["Soundwave Headset", "High-precision decoding headphones that understand speech and filter background noise."], ms: ["Fon Kepala Gelombang Bunyi", "Fon kepala penyahkod tepat yang memahami pertuturan dan menapis bunyi latar."] },
  { icon: "🎤", stats: { attack: 20, wisdom: 15 }, zh: ["交流麦克风", "精致的动态麦克风，让小启能够流畅、生动且有礼貌地与人类实时交流。"], en: ["Communication Microphone", "A dynamic microphone that enables clear, lively, and polite real-time conversation."], ms: ["Mikrofon Komunikasi", "Mikrofon dinamik untuk komunikasi masa nyata yang jelas, hidup dan sopan."] },
  { icon: "🧰", stats: { hp: 80, defense: 20 }, zh: ["任务执行腰带", "带有 AI 核心标识的科技腰带，把复杂算法转化为高效的自动化任务。"], en: ["Task Action Belt", "A technology belt that turns complex algorithms into efficient automated actions."], ms: ["Tali Pinggang Tugas", "Tali pinggang teknologi yang menukar algoritma kompleks kepada tugas automatik."] },
  { icon: "📘", stats: { wisdom: 35, defense: 15 }, zh: ["判断图鉴手册", "厚重的 AI 逻辑宝典，蕴含条件判断与逻辑分类算法，帮助小启做出精准决策。"], en: ["Judgement Atlas Manual", "An AI logic manual containing conditional reasoning and classification algorithms for accurate decisions."], ms: ["Manual Atlas Penilaian", "Manual logik AI dengan penaakulan bersyarat dan algoritma pengelasan untuk keputusan tepat."] },
  { icon: "🎒", stats: { hp: 100, wisdom: 30 }, zh: ["训练数据背包", "存储海量训练数据的科技背包。数据越丰富，小启的知识储备就越强大。"], en: ["Training Data Backpack", "A technology backpack storing massive training data. More data builds stronger knowledge."], ms: ["Beg Data Latihan", "Beg teknologi yang menyimpan data latihan; lebih banyak data membina pengetahuan lebih kuat."] },
  { icon: "👑", stats: { attack: 40, wisdom: 45 }, zh: ["升级星冠", "闪耀星光的华丽王冠，代表深度学习与神经网络带来的智能大升级。"], en: ["Upgrade Star Crown", "A radiant crown representing the major intelligence upgrade of deep learning and neural networks."], ms: ["Mahkota Bintang Naik Taraf", "Mahkota bercahaya yang melambangkan peningkatan besar pembelajaran mendalam dan rangkaian neural."] },
  { icon: "🦸", stats: { hp: 120, curiosity: 25 }, zh: ["教学披风", "编织知识符号的紫色导师披风，让小启成为能够分享知识并指导他人的小老师。"], en: ["Teaching Cape", "A purple mentor cape woven with knowledge symbols, turning Xiaoqi into a teacher and guide."], ms: ["Jubah Guru Kecil", "Jubah mentor ungu dengan simbol ilmu yang menjadikan Xiaoqi seorang guru dan pembimbing."] },
  { icon: "🛡️", stats: { defense: 50, hp: 150 }, zh: ["安全守护盾", "蕴含伦理防火墙与 AI 对齐技术的传奇护盾，抵御恶意代码、偏见与网络威胁。"], en: ["Safety Guardian Shield", "A legendary shield with ethical firewalls and AI alignment protection against malicious code, bias, and cyber threats."], ms: ["Perisai Penjaga Selamat", "Perisai legenda dengan tembok api etika dan penjajaran AI untuk menangkis kod jahat, bias dan ancaman siber."] }
];

const mapPositions = [
  { x: 13, y: 33 },
  { x: 27, y: 31 },
  { x: 43, y: 25 },
  { x: 75, y: 28 },
  { x: 75, y: 50 },
  { x: 49, y: 49 },
  { x: 15, y: 61 },
  { x: 35, y: 57 },
  { x: 33, y: 81 },
  { x: 55, y: 82 },
  { x: 75, y: 73 },
  { x: 63, y: 63 }
];

const state = {
  language: LANG_DEFAULT,
  languageChosen: false,
  languageTimer: null,
  countdownRemaining: LANG_TIMEOUT_SECONDS,
  screen: "language",
  selectedLevel: 1,
  currentPlayLevel: 1,
  currentQuestion: 0,
  runCorrect: 0,
  answered: false,
  pendingEncounter: null,
  progress: loadProgress()
};

let battleState = null;

const battleMonsters = [
  { id: "bias", icon: "🦠", hp: 260, attack: 42, reward: 20, skill: "bias", zh: "偏见病毒", en: "Bias Virus", ms: "Virus Bias" },
  { id: "malware", icon: "🕷️", hp: 320, attack: 48, reward: 28, skill: "malware", zh: "恶意代码蛛", en: "Malware Spider", ms: "Labah-labah Kod Jahat" },
  { id: "fog", icon: "🌫️", hp: 380, attack: 55, reward: 36, skill: "fog", zh: "假消息迷雾", en: "Misinformation Fog", ms: "Kabus Maklumat Palsu" },
  { id: "rogue", icon: "🤖", hp: 450, attack: 62, reward: 50, skill: "rogue", zh: "失控AI机甲", en: "Rogue AI Mech", ms: "Mecha AI Liar" }
];

function text() {
  return i18n[state.language] || i18n[LANG_DEFAULT];
}

function levelText(level) {
  const data = level[state.language] || level[LANG_DEFAULT];
  return {
    title: data[0],
    concept: data[1],
    mission: data[2],
    teacher: data[3],
    observe: data[4],
    reward: data[5]
  };
}

function equipmentText(levelId) {
  const item = equipmentItems[levelId - 1] || equipmentItems[0];
  const data = item[state.language] || item[LANG_DEFAULT] || item.zh;
  return {
    icon: item.icon,
    name: data[0],
    description: data[1],
    stats: item.stats || {}
  };
}

function playerStats() {
  const base = { hp: 500, attack: 80, defense: 50, wisdom: 60, curiosity: 0 };
  equippedItemList().forEach(({ levelId }) => {
    const stats = equipmentItems[levelId - 1].stats || {};
    Object.entries(stats).forEach(([key, value]) => {
      base[key] = (base[key] || 0) + value;
    });
  });
  const upgrades = state.progress.shopUpgrades || {};
  const applyShopUpgrades = (stats) => ({
    ...stats,
    attack: stats.attack + (upgrades.powerCore ? 20 : 0),
    defense: stats.defense + (upgrades.armorPlate ? 20 : 0)
  });
  if (equippedItemList().length === levels.length) {
    return applyShopUpgrades({ hp: 1200, attack: 220, defense: 180, wisdom: 300, curiosity: 100, fullSet: true });
  }
  return applyShopUpgrades({ ...base, fullSet: false });
}

function statLabels() {
  return {
    zh: { hp: "生命", attack: "攻击", defense: "防御", wisdom: "智慧", curiosity: "好奇心" },
    en: { hp: "HP", attack: "Attack", defense: "Defense", wisdom: "Wisdom", curiosity: "Curiosity" },
    ms: { hp: "Nyawa", attack: "Serangan", defense: "Pertahanan", wisdom: "Kebijaksanaan", curiosity: "Rasa Ingin Tahu" }
  }[state.language] || {};
}

function renderStatBonuses(stats) {
  const labels = statLabels();
  return Object.entries(stats).filter(([key]) => labels[key]).map(([key, value]) =>
    `<span class="stat-chip stat-${key}">${labels[key]} +${value}${key === "curiosity" ? "%" : ""}</span>`
  ).join("");
}

const challengeCopy = {
  zh: {
    qConcept: "这一关主要学习什么？",
    hConcept: "看看右侧任务目标，找出最符合本关的学习重点。",
    qMission: "下面哪一个行动最符合本关任务？",
    hMission: "选择最像小机器人在本关要完成的事情。",
    qReward: "完成这一关后，玩家会获得什么？",
    hReward: "奖励通常写在关卡资讯里。",
    wrongA: "随便点击，不看任务",
    wrongADetail: "这不是好的闯关方式",
    wrongB: "跳过学习内容",
    wrongBDetail: "闯关需要完成学习目标",
    wrongC: "只看颜色，不思考",
    wrongCDetail: "AI 学习需要观察和判断",
    rewardPrefix: "获得："
  },
  en: {
    qConcept: "What is the main idea of this level?",
    hConcept: "Check the mission goal and choose the best learning focus.",
    qMission: "Which action best matches this level?",
    hMission: "Choose what the little robot should do in this challenge.",
    qReward: "What reward do players earn after this level?",
    hReward: "Rewards are shown in the level information.",
    wrongA: "Tap randomly without reading",
    wrongADetail: "That is not a good challenge strategy",
    wrongB: "Skip the learning goal",
    wrongBDetail: "A level needs a learning goal",
    wrongC: "Only look at colors",
    wrongCDetail: "AI learning needs observation and judgement",
    rewardPrefix: "Earn: "
  },
  ms: {
    qConcept: "Apakah idea utama tahap ini?",
    hConcept: "Lihat matlamat misi dan pilih fokus pembelajaran yang betul.",
    qMission: "Tindakan mana paling sesuai dengan tahap ini?",
    hMission: "Pilih perkara yang patut dibuat oleh robot kecil dalam cabaran ini.",
    qReward: "Apakah ganjaran selepas tahap ini?",
    hReward: "Ganjaran ditunjukkan dalam maklumat tahap.",
    wrongA: "Tekan secara rawak tanpa membaca",
    wrongADetail: "Ini bukan strategi cabaran yang baik",
    wrongB: "Langkau matlamat pembelajaran",
    wrongBDetail: "Tahap perlu ada matlamat pembelajaran",
    wrongC: "Hanya lihat warna",
    wrongCDetail: "Pembelajaran AI perlu pemerhatian dan penilaian",
    rewardPrefix: "Dapat: "
  }
};

function questions() {
  const levelId = state.currentPlayLevel || 1;
  if (levelId === 1) return levelOneQuestions[state.language] || levelOneQuestions[LANG_DEFAULT];
  return buildSpecializedQuestions(levelId);
}

function buildSpecializedQuestions(levelId) {
  const languageIndex = { zh: 0, en: 1, ms: 2 };
  const language = levelChallengeCopy[state.language] ? state.language : LANG_DEFAULT;
  const entries = levelChallengeLibrary[levelId];
  if (!entries) return buildLevelQuestions(levelId);
  const copy = levelChallengeCopy[language];
  const textIndex = languageIndex[language];

  return entries.map((entry, questionIndex) => {
    const [typeIndex, icon, prompts, correctAnswers] = entry;
    const answers = [
      [correctAnswers[textIndex], icon, copy.correct, true],
      ...copy.wrong.map(([label, wrongIcon, detail]) => [label, wrongIcon, detail, false])
    ];
    const shift = (levelId + questionIndex) % answers.length;
    return [
      prompts[textIndex],
      copy.hints[typeIndex],
      answers.slice(shift).concat(answers.slice(0, shift)),
      copy.types[typeIndex],
      typeIndex
    ];
  });
}

function buildLevelQuestions(levelId) {
  const copy = challengeCopy[state.language] || challengeCopy[LANG_DEFAULT];
  const level = levels[levelId - 1];
  const data = levelText(level);
  const distractorLevels = [levelId + 3, levelId + 6, levelId + 9]
    .map((id) => ((id - 1) % levels.length) + 1)
    .filter((id) => id !== levelId)
    .slice(0, 3)
    .map((id) => levelText(levels[id - 1]));

  return [
    [
      copy.qConcept,
      copy.hConcept,
      [
        [data.concept, "🎯", data.title, true],
        [distractorLevels[0].concept, "🌟", distractorLevels[0].title, false],
        [distractorLevels[1].concept, "📘", distractorLevels[1].title, false],
        [distractorLevels[2].concept, "🧩", distractorLevels[2].title, false]
      ]
    ],
    [
      copy.qMission,
      copy.hMission,
      [
        [data.mission, "🤖", data.concept, true],
        [copy.wrongA, "🎲", copy.wrongADetail, false],
        [copy.wrongB, "⏭️", copy.wrongBDetail, false],
        [copy.wrongC, "🎨", copy.wrongCDetail, false]
      ]
    ],
    [
      copy.qReward,
      copy.hReward,
      [
        [`${copy.rewardPrefix}${data.reward}`, "🏅", data.title, true],
        [copy.wrongA, "🎲", copy.wrongADetail, false],
        [copy.wrongB, "⏭️", copy.wrongBDetail, false],
        [copy.wrongC, "🎨", copy.wrongCDetail, false]
      ]
    ]
  ];
}

function renderStars(stars) {
  const earned = Math.max(0, Math.min(3, Number(stars) || 0));
  return Array.from({ length: 3 }, (_, index) => {
    const filled = index < earned;
    return `<span class="${filled ? "star-filled" : "star-empty"}">${filled ? "★" : "☆"}</span>`;
  }).join("");
}

function equippedItemList() {
  return equipmentItems
    .map((_, index) => ({ levelId: index + 1, stars: state.progress.stars[index] || 0 }))
    .filter((item) => item.stars >= 3);
}

function renderEquippedBadges() {
  const equippedItems = equippedItemList();
  const equippedIds = new Set(equippedItems.map((item) => item.levelId));

  const visualSlots = [
    ["crown", [10]],
    ["cape", [11]],
    ["backpack", [9]],
    ["head", [1]],
    ["visor", [4]],
    ["ear", [5]],
    ["mic", [6]],
    ["chest", [3]],
    ["belt", [7]],
    ["book", [8]],
    ["magnifier", [2]],
    ["shield", [12]]
  ];

  return visualSlots
    .map(([slot, levelIds]) => {
      const levelId = levelIds.find((id) => equippedIds.has(id));
      if (!levelId) return "";
      const equipment = equipmentText(levelId);
      return `<span class="wearable-layer wearable-${slot}" title="${equipment.name}" data-level="${levelId}"></span>`;
    })
    .filter(Boolean)
    .join("");
}

function progressStats() {
  const stars = state.progress.stars;
  const equipped = stars.filter((value) => value >= 3).length;
  return {
    totalStars: stars.reduce((sum, value) => sum + value, 0),
    cleared: stars.filter((value) => value > 0).length,
    equipped,
    certificate: equipped === levels.length,
    unlocked: state.progress.unlocked,
    maxStars: levels.length * 3
  };
}

function modalCopy() {
  const copy = {
    zh: {
      emptyBag: "还没有获得道具。完成关卡后，奖励会放进背包。",
      earned: "已获得",
      locked: "未解锁",
      atlasHint: "通关后会自动加入图鉴。",
      progress: "整体进度",
      cleared: "已通关",
      stars: "星星",
      badges: "奖励徽章",
      language: "界面语言",
      current: "当前",
      shopHint: "使用怪物战斗与成就获得的星币购买实用道具。",
      enough: "可兑换",
      need: "需要",
      shopCoins: "我的星币",
      shopBuy: "购买",
      shopOwned: "已拥有",
      shopQuantity: "持有",
      shopInsufficient: "星币不足",
      shopPurchased: "购买成功",
      shopPermanent: "永久升级",
      shopConsumable: "战斗道具",
      repairAction: "使用修复包",
      repairEmpty: "没有修复包",
      repairFull: "生命值已经满了",
      repairUsed: "修复包恢复了生命",
      equipment: "关卡装备",
      robot: "机器人主角",
      viewEquipment: "查看目前装备用",
      equipped: "已穿戴",
      owned: "已获得",
      notOwned: "未获得",
      threeStarRule: "三星通关后自动穿戴",
      certificate: "关卡证书",
      certificateReady: "12 件装备已全部穿戴，证书已解锁！",
      certificateLocked: "集齐并三星穿戴 12 件装备后解锁证书。",
      treasure: "宝物说明",
      battle: "AI怪物战斗",
      battleButton: "⚔ AI怪物",
      attackAction: "普通攻击",
      wisdomAction: "智慧技能",
      defendAction: "防御",
      newMonster: "随机怪物",
      battleTurn: "你的回合",
      enemyTurn: "怪物反击",
      victory: "战斗胜利！",
      defeat: "小启需要重新充能",
      rewardCoins: "获得星币",
      battleWins: "战斗胜利",
      cooldown: "冷却",
      heal: "修复",
      battleIntro: "选择技能，击退危害 AI 世界的怪物。",
      retry: "重新挑战",
      encounterAlert: "发现 AI 怪物！",
      encounterBody: "知识能量引来了附近的怪物。现在挑战可获得额外星币。",
      encounterAction: "立即挑战",
      encounterSkip: "稍后可从地图选单进入 AI 怪物战斗。",
      encounterFrom: "关卡遭遇",
      starBonus: "星级加成",
      monsterRecord: "怪物讨伐记录",
      defeatedTimes: "次",
      noDefeats: "尚未讨伐",
      certificateOpen: "查看正式证书",
      certificateTitle: "AI 思维小达人证书",
      certificateAward: "兹证明 AI小启 已完成 AI 启蒙家十二关学习旅程",
      certificateHonor: "并成功掌握观察、思考、判断、学习与安全使用 AI 的核心能力。",
      certificateStats: "学习成果",
      certificateDate: "颁发日期",
      certificateMissing: "尚缺三星装备",
      certificateLockedHint: "把以下关卡提升至三星，即可解锁正式证书。",
      certificateComplete: "十二关装备全部集齐",
      certificateSeal: "AI 五感探险学院",
      achievementUnlocked: "成就已解锁",
      achievementReward: "奖励星币",
      achievementLocked: "继续冒险即可解锁",
      achievementCount: "成就完成",
      achievementDate: "解锁于"
    },
    en: {
      emptyBag: "No items yet. Clear levels to add rewards to your backpack.",
      earned: "Earned",
      locked: "Locked",
      atlasHint: "Clear a level to add its card to the atlas.",
      progress: "Overall Progress",
      cleared: "Cleared",
      stars: "Stars",
      badges: "Reward Badges",
      language: "Interface Language",
      current: "Current",
      shopHint: "Spend coins earned from battles and achievements on useful items.",
      enough: "Available",
      need: "Need",
      shopCoins: "My Star Coins",
      shopBuy: "Buy",
      shopOwned: "Owned",
      shopQuantity: "Owned",
      shopInsufficient: "Not enough coins",
      shopPurchased: "Purchase complete",
      shopPermanent: "Permanent Upgrade",
      shopConsumable: "Battle Item",
      repairAction: "Use Repair Kit",
      repairEmpty: "No repair kits",
      repairFull: "HP is already full",
      repairUsed: "Repair kit restored HP",
      equipment: "Level Equipment",
      robot: "Robot Hero",
      viewEquipment: "View current equipment",
      equipped: "Equipped",
      owned: "Owned",
      notOwned: "Not owned",
      threeStarRule: "Auto-equips after a 3-star clear",
      certificate: "Level Certificate",
      certificateReady: "All 12 equipment pieces are equipped. Certificate unlocked!",
      certificateLocked: "Earn and 3-star all 12 equipment pieces to unlock the certificate.",
      treasure: "Treasure Details",
      battle: "AI Monster Battle",
      battleButton: "⚔ AI Monsters",
      attackAction: "Attack",
      wisdomAction: "Wisdom Skill",
      defendAction: "Defend",
      newMonster: "Random Monster",
      battleTurn: "Your Turn",
      enemyTurn: "Monster Counterattack",
      victory: "Victory!",
      defeat: "Xiaoqi needs to recharge",
      rewardCoins: "Star coins earned",
      battleWins: "Battle Wins",
      cooldown: "Cooldown",
      heal: "Repair",
      battleIntro: "Choose skills and defeat threats to the AI world.",
      retry: "Try Again",
      encounterAlert: "AI Monster Detected!",
      encounterBody: "Your knowledge energy attracted a nearby monster. Battle now for bonus star coins.",
      encounterAction: "Battle Now",
      encounterSkip: "You can also enter AI Monster Battle later from the map menu.",
      encounterFrom: "Level Encounter",
      starBonus: "Star Bonus",
      monsterRecord: "Monster Defeat Record",
      defeatedTimes: "wins",
      noDefeats: "Not defeated",
      certificateOpen: "View Official Certificate",
      certificateTitle: "AI Thinking Explorer Certificate",
      certificateAward: "This certifies that AI Xiaoqi has completed all twelve AI Starter learning levels",
      certificateHonor: "and demonstrated the core skills to observe, reason, judge, learn, and use AI safely.",
      certificateStats: "Learning Results",
      certificateDate: "Date Awarded",
      certificateMissing: "Missing 3-Star Equipment",
      certificateLockedHint: "Raise the following levels to three stars to unlock the official certificate.",
      certificateComplete: "All twelve equipment pieces collected",
      certificateSeal: "AI Five-Senses Adventure Academy",
      achievementUnlocked: "Achievement Unlocked",
      achievementReward: "Star Coin Reward",
      achievementLocked: "Keep adventuring to unlock",
      achievementCount: "Achievements",
      achievementDate: "Unlocked"
    },
    ms: {
      emptyBag: "Belum ada item. Selesaikan tahap untuk menyimpan ganjaran dalam beg.",
      earned: "Diperoleh",
      locked: "Dikunci",
      atlasHint: "Selesaikan tahap untuk menambah kad ke atlas.",
      progress: "Kemajuan Keseluruhan",
      cleared: "Selesai",
      stars: "Bintang",
      badges: "Lencana Ganjaran",
      language: "Bahasa Antara Muka",
      current: "Semasa",
      shopHint: "Gunakan syiling daripada pertarungan dan pencapaian untuk membeli item berguna.",
      enough: "Boleh ditebus",
      need: "Perlu",
      shopCoins: "Syiling Bintang Saya",
      shopBuy: "Beli",
      shopOwned: "Dimiliki",
      shopQuantity: "Dimiliki",
      shopInsufficient: "Syiling tidak mencukupi",
      shopPurchased: "Pembelian berjaya",
      shopPermanent: "Naik Taraf Kekal",
      shopConsumable: "Item Pertarungan",
      repairAction: "Guna Kit Pembaikan",
      repairEmpty: "Tiada kit pembaikan",
      repairFull: "Nyawa sudah penuh",
      repairUsed: "Kit pembaikan memulihkan nyawa",
      equipment: "Peralatan Tahap",
      robot: "Hero Robot",
      viewEquipment: "Lihat peralatan semasa",
      equipped: "Dipakai",
      owned: "Dimiliki",
      notOwned: "Belum dimiliki",
      threeStarRule: "Dipakai automatik selepas 3 bintang",
      certificate: "Sijil Tahap",
      certificateReady: "Semua 12 peralatan telah dipakai. Sijil dibuka!",
      certificateLocked: "Dapatkan dan pakai 12 peralatan dengan 3 bintang untuk membuka sijil.",
      treasure: "Butiran Harta",
      battle: "Pertarungan Raksasa AI",
      battleButton: "⚔ Raksasa AI",
      attackAction: "Serang",
      wisdomAction: "Kemahiran Bijak",
      defendAction: "Bertahan",
      newMonster: "Raksasa Rawak",
      battleTurn: "Giliran Kamu",
      enemyTurn: "Serangan Balas Raksasa",
      victory: "Menang!",
      defeat: "Xiaoqi perlu dicas semula",
      rewardCoins: "Syiling bintang diperoleh",
      battleWins: "Kemenangan",
      cooldown: "Tunggu",
      heal: "Baiki",
      battleIntro: "Pilih kemahiran dan kalahkan ancaman dunia AI.",
      retry: "Cuba Lagi",
      encounterAlert: "Raksasa AI Dikesan!",
      encounterBody: "Tenaga ilmu menarik raksasa berdekatan. Bertarung sekarang untuk syiling bonus.",
      encounterAction: "Lawan Sekarang",
      encounterSkip: "Pertarungan Raksasa AI juga boleh dibuka kemudian dari menu peta.",
      encounterFrom: "Pertemuan Tahap",
      starBonus: "Bonus Bintang",
      monsterRecord: "Rekod Kekalahan Raksasa",
      defeatedTimes: "kali",
      noDefeats: "Belum dikalahkan",
      certificateOpen: "Lihat Sijil Rasmi",
      certificateTitle: "Sijil Peneroka Pemikiran AI",
      certificateAward: "Dengan ini disahkan bahawa AI Xiaoqi telah menamatkan kesemua dua belas tahap AI Starter",
      certificateHonor: "serta menguasai kemahiran memerhati, berfikir, menilai, belajar dan menggunakan AI dengan selamat.",
      certificateStats: "Hasil Pembelajaran",
      certificateDate: "Tarikh Dikeluarkan",
      certificateMissing: "Peralatan 3 Bintang Belum Lengkap",
      certificateLockedHint: "Tingkatkan tahap berikut kepada tiga bintang untuk membuka sijil rasmi.",
      certificateComplete: "Kesemua dua belas peralatan dikumpulkan",
      certificateSeal: "Akademi Pengembaraan Lima Deria AI",
      achievementUnlocked: "Pencapaian Dibuka",
      achievementReward: "Ganjaran Syiling",
      achievementLocked: "Teruskan pengembaraan untuk membuka",
      achievementCount: "Pencapaian",
      achievementDate: "Dibuka"
    }
  };
  return copy[state.language] || copy.zh;
}

function buildBagModalBody() {
  const label = modalCopy();
  const stats = progressStats();
  const cards = levels.map((level) => {
    const data = levelText(level);
    const equipment = equipmentText(level.id);
    const stars = state.progress.stars[level.id - 1] || 0;
    const status = stars >= 3 ? label.equipped : stars > 0 ? label.owned : label.notOwned;
    const className = stars >= 3 ? "equipped" : stars > 0 ? "earned" : "locked";
    return `
      <article class="inventory-card ${className}">
        <span class="item-icon">${equipment.icon}</span>
        <strong>${equipment.name}</strong>
        <small>${text().levelPrefix}${level.id}${text().levelSuffix} · ${status}</small>
        <p>${equipment.description}</p>
        <span class="inline-stars">${renderStars(stars)}</span>
      </article>
    `;
  }).join("");
  const certificateClass = stats.certificate ? "earned" : "locked";
  return `
    <div class="certificate-card ${certificateClass}">
      <span class="item-icon">📜</span>
      <div>
        <strong>${label.certificate}</strong>
        <p>${stats.certificate ? label.certificateReady : label.certificateLocked}</p>
      </div>
    </div>
    <p>${label.threeStarRule}</p>
    <div class="modal-grid">${cards}</div>
  `;
}

function buildRobotModalBody() {
  const label = modalCopy();
  const stats = progressStats();

  const equipmentCards = levels.map((level) => {
    const equipment = equipmentText(level.id);
    const stars = state.progress.stars[level.id - 1] || 0;
    const isEquipped = stars >= 3;
    const isOwned = stars > 0;
    const status = isEquipped ? label.equipped : isOwned ? label.owned : label.threeStarRule;
    return `
      <article class="equipment-slot-card ${isEquipped ? "equipped" : isOwned ? "owned" : "locked"}">
        <span class="equipment-check">${isEquipped ? "✓" : stars > 0 ? "•" : "–"}</span>
        <span class="item-icon">${equipment.icon}</span>
        <div>
          <strong>${equipment.name}</strong>
          <small>${status}</small>
        </div>
        <span class="inline-stars">${renderStars(stars)}</span>
      </article>
    `;
  });
  const leftCards = equipmentCards.slice(0, 6).join("");
  const rightCards = equipmentCards.slice(6).join("");
  const characterStats = playerStats();
  const power = characterStats.attack * 3 + characterStats.defense * 2 + characterStats.wisdom * 2 + Math.round(characterStats.hp * 0.35);
  const certificateClass = stats.certificate ? "earned" : "locked";

  return `
    <div class="robot-equipment-screen">
      <div class="equipment-hero-banner">
        <span>${label.equipment}</span>
        <strong>${stats.equipped}/${levels.length}</strong>
        <small>${label.threeStarRule}</small>
      </div>

      <div class="equipment-layout">
        <div class="equipment-column">${leftCards}</div>

        <section class="robot-equipment-stage">
          <div class="robot-preview-wrap robot-large-preview">
            <img src="assets/robot-mascot.png" alt="">
            <div class="robot-wearable-layers preview-wearables">${renderEquippedBadges()}</div>
          </div>
          <div class="robot-nameplate">
            <strong>${label.robot}</strong>
            <span>${label.stars}: ${stats.totalStars}/${stats.maxStars}</span>
          </div>
          <div class="robot-power">${label.progress}: <strong>${power}</strong></div>
          <div class="stat-chip-row">${renderStatBonuses(characterStats)}</div>
          <button class="certificate-card certificate-launch ${certificateClass}" data-certificate-open type="button">
            <span class="item-icon">📜</span>
            <div>
              <strong>${label.certificate}</strong>
              <p>${stats.certificate ? label.certificateReady : label.certificateLocked}</p>
              <small>${label.certificateOpen}</small>
            </div>
          </button>
        </section>

        <div class="equipment-column">${rightCards}</div>
      </div>
    </div>
  `;
}

function certificateDateText() {
  const locale = state.language === "en" ? "en-US" : state.language === "ms" ? "ms-MY" : "zh-CN";
  return new Intl.DateTimeFormat(locale, { year: "numeric", month: "long", day: "numeric" }).format(new Date());
}

function buildCertificateModalBody() {
  const label = modalCopy();
  const stats = progressStats();
  const characterStats = playerStats();
  const missing = levels.filter((level) => (state.progress.stars[level.id - 1] || 0) < 3);
  const power = characterStats.attack * 3 + characterStats.defense * 2
    + characterStats.wisdom * 2 + Math.round(characterStats.hp * 0.35);

  if (!stats.certificate) {
    return `
      <section class="certificate-locked-view">
        <div class="certificate-lock-icon">🔒</div>
        <h4>${label.certificateMissing}: ${missing.length}</h4>
        <p>${label.certificateLockedHint}</p>
        <div class="certificate-missing-grid">
          ${missing.map((level) => {
            const equipment = equipmentText(level.id);
            const stars = state.progress.stars[level.id - 1] || 0;
            return `
              <article>
                <span>${equipment.icon}</span>
                <div>
                  <strong>${text().levelPrefix}${level.id}${text().levelSuffix} · ${equipment.name}</strong>
                  <small class="inline-stars">${renderStars(stars)}</small>
                </div>
              </article>
            `;
          }).join("")}
        </div>
      </section>
    `;
  }

  return `
    <section class="official-certificate">
      <div class="certificate-corner corner-a">★</div>
      <div class="certificate-corner corner-b">★</div>
      <div class="certificate-crown">🏆</div>
      <span class="certificate-academy">${label.certificateSeal}</span>
      <h4>${label.certificateTitle}</h4>
      <div class="certificate-divider"><span>★</span></div>
      <p class="certificate-award">${label.certificateAward}</p>
      <div class="certificate-robot">
        <img src="assets/robot-mascot.png" alt="">
        <div class="robot-wearable-layers preview-wearables">${renderEquippedBadges()}</div>
      </div>
      <p class="certificate-honor">${label.certificateHonor}</p>
      <strong class="certificate-complete">✓ ${label.certificateComplete}</strong>
      <div class="certificate-result-grid" aria-label="${label.certificateStats}">
        <span>★ <b>${stats.totalStars}/${stats.maxStars}</b></span>
        <span>⚔ <b>${state.progress.battleWins || 0}</b></span>
        <span>🪙 <b>${state.progress.coins || 0}</b></span>
        <span>⚡ <b>${power}</b></span>
      </div>
      <div class="certificate-signature">
        <span><b>${label.certificateDate}</b>${certificateDateText()}</span>
        <span class="certificate-seal">AI<br>01</span>
        <span><b>${label.robot}</b>AI Xiaoqi</span>
      </div>
    </section>
  `;
}

function buildAtlasModalBody() {
  const label = modalCopy();
  const cards = levels.map((level) => {
    const data = levelText(level);
    const stars = state.progress.stars[level.id - 1] || 0;
    const isUnlocked = stars > 0;
    return `
      <article class="atlas-card ${isUnlocked ? "earned" : "locked"}">
        <strong>${level.id}. ${data.title}</strong>
        <p>${isUnlocked ? data.concept : label.atlasHint}</p>
        <span class="inline-stars">${renderStars(stars)}</span>
      </article>
    `;
  }).join("");
  return `<div class="modal-grid atlas-grid">${cards}</div>`;
}

function achievementDefinitions() {
  const shared = {
    zh: [
      ["first-clear", "🎓", "AI 新学员", "完成第一个关卡", 10, (s) => s.cleared >= 1, (s) => `${s.cleared}/1`],
      ["six-clear", "🧭", "AI 探索家", "完成六个关卡", 20, (s) => s.cleared >= 6, (s) => `${s.cleared}/6`],
      ["all-clear", "🏆", "AI 冒险大师", "完成全部十二个关卡", 50, (s) => s.cleared >= 12, (s) => `${s.cleared}/12`],
      ["first-three", "⭐", "三星初体验", "任一关获得三星", 15, (s) => s.equipped >= 1, (s) => `${s.equipped}/1`],
      ["six-equipped", "🎒", "装备收藏家", "穿戴六件三星装备", 30, (s) => s.equipped >= 6, (s) => `${s.equipped}/6`],
      ["full-set", "👑", "AI 完全体", "集齐十二件三星装备", 80, (s) => s.certificate, (s) => `${s.equipped}/12`],
      ["first-battle", "⚔️", "怪物净化者", "赢得第一场 AI 怪物战斗", 15, () => (state.progress.battleWins || 0) >= 1, () => `${state.progress.battleWins || 0}/1`],
      ["monster-master", "🛡️", "四域守护者", "讨伐全部四种 AI 怪物", 60, () => battleMonsters.every((m) => (state.progress.monsterWins?.[m.id] || 0) > 0), () => `${battleMonsters.filter((m) => (state.progress.monsterWins?.[m.id] || 0) > 0).length}/4`]
    ],
    en: [
      ["first-clear", "🎓", "AI Newcomer", "Complete your first level", 10, (s) => s.cleared >= 1, (s) => `${s.cleared}/1`],
      ["six-clear", "🧭", "AI Explorer", "Complete six levels", 20, (s) => s.cleared >= 6, (s) => `${s.cleared}/6`],
      ["all-clear", "🏆", "AI Adventure Master", "Complete all twelve levels", 50, (s) => s.cleared >= 12, (s) => `${s.cleared}/12`],
      ["first-three", "⭐", "First Three Stars", "Earn three stars on any level", 15, (s) => s.equipped >= 1, (s) => `${s.equipped}/1`],
      ["six-equipped", "🎒", "Equipment Collector", "Equip six 3-star items", 30, (s) => s.equipped >= 6, (s) => `${s.equipped}/6`],
      ["full-set", "👑", "Complete AI Form", "Collect all twelve 3-star items", 80, (s) => s.certificate, (s) => `${s.equipped}/12`],
      ["first-battle", "⚔️", "Monster Purifier", "Win your first AI monster battle", 15, () => (state.progress.battleWins || 0) >= 1, () => `${state.progress.battleWins || 0}/1`],
      ["monster-master", "🛡️", "Guardian of Four Realms", "Defeat all four AI monster types", 60, () => battleMonsters.every((m) => (state.progress.monsterWins?.[m.id] || 0) > 0), () => `${battleMonsters.filter((m) => (state.progress.monsterWins?.[m.id] || 0) > 0).length}/4`]
    ],
    ms: [
      ["first-clear", "🎓", "Pelajar AI Baharu", "Selesaikan tahap pertama", 10, (s) => s.cleared >= 1, (s) => `${s.cleared}/1`],
      ["six-clear", "🧭", "Peneroka AI", "Selesaikan enam tahap", 20, (s) => s.cleared >= 6, (s) => `${s.cleared}/6`],
      ["all-clear", "🏆", "Jaguh Pengembaraan AI", "Selesaikan semua dua belas tahap", 50, (s) => s.cleared >= 12, (s) => `${s.cleared}/12`],
      ["first-three", "⭐", "Tiga Bintang Pertama", "Dapatkan tiga bintang pada mana-mana tahap", 15, (s) => s.equipped >= 1, (s) => `${s.equipped}/1`],
      ["six-equipped", "🎒", "Pengumpul Peralatan", "Pakai enam peralatan 3 bintang", 30, (s) => s.equipped >= 6, (s) => `${s.equipped}/6`],
      ["full-set", "👑", "Bentuk AI Lengkap", "Kumpul semua dua belas peralatan 3 bintang", 80, (s) => s.certificate, (s) => `${s.equipped}/12`],
      ["first-battle", "⚔️", "Pembersih Raksasa", "Menang pertarungan raksasa AI pertama", 15, () => (state.progress.battleWins || 0) >= 1, () => `${state.progress.battleWins || 0}/1`],
      ["monster-master", "🛡️", "Penjaga Empat Alam", "Kalahkan keempat-empat jenis raksasa AI", 60, () => battleMonsters.every((m) => (state.progress.monsterWins?.[m.id] || 0) > 0), () => `${battleMonsters.filter((m) => (state.progress.monsterWins?.[m.id] || 0) > 0).length}/4`]
    ]
  };
  return shared[state.language] || shared.zh;
}

function syncAchievements() {
  const stats = progressStats();
  state.progress.achievements = state.progress.achievements || {};
  const unlockedNow = [];
  achievementDefinitions().forEach(([id, , , , reward, qualifies]) => {
    if (!qualifies(stats) || state.progress.achievements[id]) return;
    state.progress.achievements[id] = { unlockedAt: new Date().toISOString(), reward };
    state.progress.coins = (Number(state.progress.coins) || 0) + reward;
    unlockedNow.push(id);
  });
  return unlockedNow;
}

function achievementDate(iso) {
  if (!iso) return "";
  const locale = state.language === "en" ? "en-US" : state.language === "ms" ? "ms-MY" : "zh-CN";
  return new Intl.DateTimeFormat(locale, { year: "numeric", month: "short", day: "numeric" }).format(new Date(iso));
}

function buildAchievementsModalBody() {
  const label = modalCopy();
  const unlockedNow = syncAchievements();
  localStorage.setItem("ai-starter-progress", JSON.stringify(state.progress));
  const stats = progressStats();
  const clearPercent = Math.round((stats.cleared / levels.length) * 100);
  const starPercent = Math.round((stats.totalStars / stats.maxStars) * 100);
  const definitions = achievementDefinitions();
  const unlockedCount = definitions.filter(([id]) => state.progress.achievements?.[id]).length;
  const newBanner = unlockedNow.length
    ? `<div class="achievement-toast">✨ ${label.achievementUnlocked}: ${unlockedNow.length}</div>`
    : "";
  const cards = definitions.map(([id, icon, title, description, reward, , progress]) => {
    const record = state.progress.achievements?.[id];
    return `
      <article class="achievement-card ${record ? "earned" : "locked"}">
        <span class="achievement-icon">${icon}</span>
        <div class="achievement-copy">
          <strong>${title}</strong>
          <p>${description}</p>
          <small>${record ? `${label.achievementDate}: ${achievementDate(record.unlockedAt)}` : `${label.achievementLocked} · ${progress(stats)}`}</small>
        </div>
        <span class="achievement-reward">🪙 +${reward}</span>
        <span class="achievement-status">${record ? "✓" : "🔒"}</span>
      </article>
    `;
  }).join("");
  return `
    ${newBanner}
    <div class="achievement-summary">
      <div class="achievement-summary-title">
        <strong>${label.progress}</strong>
        <span>${label.achievementCount}: ${unlockedCount}/${definitions.length}</span>
        <span>🪙 ${state.progress.coins || 0}</span>
      </div>
      <div class="progress-line"><span>${label.cleared}: ${stats.cleared}/${levels.length}</span><i style="--value:${clearPercent}%"></i></div>
      <div class="progress-line"><span>${label.stars}: ${stats.totalStars}/${stats.maxStars}</span><i style="--value:${starPercent}%"></i></div>
      <div class="progress-line"><span>${label.equipment}: ${stats.equipped}/${levels.length}</span><i style="--value:${Math.round((stats.equipped / levels.length) * 100)}%"></i></div>
    </div>
    <div class="achievement-grid">${cards}</div>
  `;
}

function buildSettingsModalBody() {
  const label = modalCopy();
  const settings = settingsText();
  const preferences = state.progress.preferences || {};
  const languages = [
    ["zh", "简体中文", "Chinese"],
    ["en", "English", "英文"],
    ["ms", "Melayu", "马来西亚文"]
  ];
  const buttons = languages.map(([code, name, note]) => `
    <button class="modal-language ${state.language === code ? "active" : ""}" data-modal-lang="${code}">
      <strong>${name}</strong>
      <span>${state.language === code ? label.current : note}</span>
    </button>
  `).join("");
  return `
    <div class="settings-block">
      <strong>${label.language}</strong>
      <div class="modal-language-grid">${buttons}</div>
    </div>
    <div class="settings-options">
      <button class="setting-toggle ${preferences.sound !== false ? "active" : ""}" data-setting="sound">
        <span>🔊</span><strong>${settings.sound}</strong><small>${preferences.sound !== false ? settings.on : settings.off}</small>
      </button>
      <button class="setting-toggle ${preferences.largeText ? "active" : ""}" data-setting="largeText">
        <span>Aa</span><strong>${settings.largeText}</strong><small>${preferences.largeText ? settings.on : settings.off}</small>
      </button>
      <button class="setting-toggle ${preferences.reducedMotion ? "active" : ""}" data-setting="reducedMotion">
        <span>◉</span><strong>${settings.reducedMotion}</strong><small>${preferences.reducedMotion ? settings.on : settings.off}</small>
      </button>
    </div>
    <div class="settings-reset">
      <strong>${settings.storage}</strong>
      <p>${settings.storageNote}</p>
      <button data-reset-progress>${settings.reset}</button>
      <div id="settingsMessage" aria-live="polite"></div>
    </div>
  `;
}

function settingsText() {
  return {
    zh: { sound: "游戏音效", largeText: "大字模式", reducedMotion: "减少动态", on: "开启", off: "关闭", storage: "本机进度", storageNote: "星星、装备、成就与星币储存在这台设备的浏览器中。", reset: "重置全部进度", confirm: "再次点击确认重置", resetDone: "进度已重置" },
    en: { sound: "Game Sound", largeText: "Large Text", reducedMotion: "Reduce Motion", on: "On", off: "Off", storage: "Local Progress", storageNote: "Stars, equipment, achievements, and coins are stored in this browser.", reset: "Reset All Progress", confirm: "Click again to confirm reset", resetDone: "Progress reset" },
    ms: { sound: "Bunyi Permainan", largeText: "Teks Besar", reducedMotion: "Kurangkan Gerakan", on: "Hidup", off: "Mati", storage: "Kemajuan Tempatan", storageNote: "Bintang, peralatan, pencapaian dan syiling disimpan dalam pelayar ini.", reset: "Tetapkan Semula Semua", confirm: "Klik lagi untuk mengesahkan", resetDone: "Kemajuan ditetapkan semula" }
  }[state.language];
}

function buildGuideModalBody() {
  const copy = {
    zh: ["完成 12 个循序解锁的 AI 关卡，每关包含 5 个互动挑战。", "答对 5 题获得三星；三星会穿戴本关装备。", "装备会提升战斗属性，击败 AI 怪物可获得星币。", "星币可在商店购买修复包和永久升级。", "集齐 12 件三星装备即可获得正式结业证书。"],
    en: ["Complete 12 sequential AI levels with five interactive challenges each.", "Answer all five correctly for three stars and equip that level's item.", "Equipment improves battle stats; defeating AI monsters earns coins.", "Spend coins on repair kits and permanent upgrades in the shop.", "Collect all 12 three-star items to unlock the official certificate."],
    ms: ["Selesaikan 12 tahap AI berturutan dengan lima cabaran interaktif setiap tahap.", "Jawab kelima-lima soalan dengan betul untuk tiga bintang dan memakai item tahap.", "Peralatan meningkatkan statistik; kalahkan raksasa AI untuk mendapat syiling.", "Gunakan syiling untuk kit pembaikan dan naik taraf kekal di kedai.", "Kumpul semua 12 item tiga bintang untuk membuka sijil rasmi."]
  }[state.language];
  return `<section class="guide-flow">${copy.map((item, index) => `<article><span>${index + 1}</span><p>${item}</p></article>`).join("")}</section>`;
}

function buildNoticeModalBody() {
  const stats = progressStats();
  const label = modalCopy();
  const copy = {
    zh: ["AI启蒙家 01 完整版", "十二关学习、装备收集、怪物战斗、成就、商店与结业证书均已开放。"],
    en: ["AI Starter 01 Complete Edition", "All twelve learning levels, equipment, monster battles, achievements, shop, and certificate are available."],
    ms: ["Peneroka AI 01 Edisi Lengkap", "Semua dua belas tahap, peralatan, pertarungan, pencapaian, kedai dan sijil kini tersedia."]
  }[state.language];
  return `<section class="release-notice"><strong>${copy[0]}</strong><p>${copy[1]}</p><div><span>${label.cleared} ${stats.cleared}/12</span><span>★ ${stats.totalStars}/36</span><span>${label.equipment} ${stats.equipped}/12</span></div></section>`;
}

function shopCatalog() {
  const copy = {
    zh: {
      repairKit: ["能量修复包", "战斗中恢复 30% 最大生命，可重复购买。"],
      powerCore: ["勇气动力核心", "永久增加 20 点攻击。"],
      armorPlate: ["智慧防护甲", "永久增加 20 点防御。"],
      coinBooster: ["星币增幅器", "永久增加 20% 怪物战斗星币奖励。"]
    },
    en: {
      repairKit: ["Energy Repair Kit", "Restores 30% maximum HP in battle. Can be purchased repeatedly."],
      powerCore: ["Courage Power Core", "Permanently adds 20 Attack."],
      armorPlate: ["Wisdom Armor Plate", "Permanently adds 20 Defense."],
      coinBooster: ["Star Coin Booster", "Permanently adds 20% monster battle coin rewards."]
    },
    ms: {
      repairKit: ["Kit Pembaikan Tenaga", "Pulihkan 30% nyawa maksimum dalam pertarungan. Boleh dibeli berulang kali."],
      powerCore: ["Teras Kuasa Keberanian", "Tambah 20 Serangan secara kekal."],
      armorPlate: ["Perisai Kebijaksanaan", "Tambah 20 Pertahanan secara kekal."],
      coinBooster: ["Penggalak Syiling Bintang", "Tambah 20% ganjaran syiling pertarungan secara kekal."]
    }
  }[state.language] || {};
  return [
    { id: "repairKit", icon: "🧰", cost: 10, type: "consumable", text: copy.repairKit },
    { id: "powerCore", icon: "⚡", cost: 35, type: "upgrade", text: copy.powerCore },
    { id: "armorPlate", icon: "🛡️", cost: 35, type: "upgrade", text: copy.armorPlate },
    { id: "coinBooster", icon: "🪙", cost: 50, type: "upgrade", text: copy.coinBooster }
  ];
}

function buildShopModalBody() {
  const label = modalCopy();
  const coins = Number(state.progress.coins) || 0;
  const inventory = state.progress.inventory || {};
  const upgrades = state.progress.shopUpgrades || {};
  const cards = shopCatalog().map((item) => {
    const owned = item.type === "upgrade" && Boolean(upgrades[item.id]);
    const quantity = Number(inventory[item.id]) || 0;
    const affordable = coins >= item.cost;
    const disabled = owned || !affordable;
    return `
      <article class="shop-card ${owned ? "owned" : ""} ${!affordable && !owned ? "locked" : ""}">
        <span class="shop-item-icon">${item.icon}</span>
        <div class="shop-item-copy">
          <span class="shop-type">${item.type === "upgrade" ? label.shopPermanent : label.shopConsumable}</span>
          <strong>${item.text[0]}</strong>
          <p>${item.text[1]}</p>
          ${item.type === "consumable" ? `<small>${label.shopQuantity}: ${quantity}</small>` : ""}
        </div>
        <button class="shop-buy-button" data-shop-buy="${item.id}" ${disabled ? "disabled" : ""}>
          ${owned ? `✓ ${label.shopOwned}` : `${item.icon === "🪙" ? "⭐" : "🪙"} ${item.cost} · ${affordable ? label.shopBuy : label.shopInsufficient}`}
        </button>
      </article>
    `;
  }).join("");
  return `
    <div class="shop-wallet"><span>🪙</span><strong>${label.shopCoins}</strong><b>${coins}</b></div>
    <div class="shop-message" id="shopMessage" aria-live="polite"></div>
    <div class="shop-grid">${cards}</div>
  `;
}

function purchaseShopItem(itemId) {
  const item = shopCatalog().find((entry) => entry.id === itemId);
  if (!item) return;
  const label = modalCopy();
  const coins = Number(state.progress.coins) || 0;
  state.progress.inventory = state.progress.inventory || {};
  state.progress.shopUpgrades = state.progress.shopUpgrades || {};
  if (item.type === "upgrade" && state.progress.shopUpgrades[item.id]) return;
  if (coins < item.cost) {
    const message = document.getElementById("shopMessage");
    if (message) message.textContent = label.shopInsufficient;
    return;
  }
  state.progress.coins = coins - item.cost;
  if (item.type === "upgrade") {
    state.progress.shopUpgrades[item.id] = true;
  } else {
    state.progress.inventory[item.id] = (Number(state.progress.inventory[item.id]) || 0) + 1;
  }
  saveProgress();
  const bodyNode = document.getElementById("modalBody");
  if (bodyNode) bodyNode.innerHTML = buildShopModalBody();
  const message = document.getElementById("shopMessage");
  if (message) message.textContent = `${label.shopPurchased}: ${item.text[0]}`;
}

function buildTreasureModalBody(levelId = state.selectedLevel) {
  const level = levels[levelId - 1];
  const levelData = levelText(level);
  const equipment = equipmentText(levelId);
  const stars = state.progress.stars[levelId - 1] || 0;
  return `
    <section class="treasure-detail">
      <div class="treasure-art">${equipment.icon}</div>
      <div class="treasure-copy">
        <span class="treasure-level">${text().levelPrefix}${levelId}${text().levelSuffix}</span>
        <h4>${equipment.name}</h4>
        <strong>${levelData.title}</strong>
        <p>${equipment.description}</p>
        <div class="stat-chip-row">${renderStatBonuses(equipment.stats)}</div>
        <div class="inline-stars">${renderStars(stars)}</div>
      </div>
    </section>
  `;
}

function resetBattle(options = {}) {
  const monster = options.monster || battleMonsters[Math.floor(Math.random() * battleMonsters.length)];
  const stats = playerStats();
  const encounterStars = Number(options.stars) || 0;
  battleState = {
    monster,
    monsterHp: monster.hp,
    heroHp: stats.hp,
    defending: false,
    turn: "player",
    status: "active",
    wisdomCooldown: 0,
    effect: "",
    heroDamage: null,
    monsterDamage: null,
    rewardClaimed: false,
    sourceLevel: Number(options.levelId) || 0,
    encounterStars,
    rewardBonus: encounterStars * 3,
    log: []
  };
}

function buildMonsterRecord() {
  const label = modalCopy();
  const records = state.progress.monsterWins || {};
  return battleMonsters.map((monster) => {
    const count = Number(records[monster.id]) || 0;
    const name = monster[state.language] || monster.zh;
    return `
      <span class="monster-record-item ${count ? "defeated" : ""}" title="${name}">
        <b>${monster.icon}</b>
        <small>${count ? `${count} ${label.defeatedTimes}` : label.noDefeats}</small>
      </span>
    `;
  }).join("");
}

function buildBattleModalBody() {
  if (!battleState) resetBattle();
  const label = modalCopy();
  const stats = playerStats();
  const monsterName = battleState.monster[state.language] || battleState.monster.zh;
  const heroPercent = Math.max(0, Math.round((battleState.heroHp / stats.hp) * 100));
  const monsterPercent = Math.max(0, Math.round((battleState.monsterHp / battleState.monster.hp) * 100));
  const isActive = battleState.status === "active";
  const isVictory = battleState.status === "victory";
  const turnLabel = isVictory ? label.victory : battleState.status === "defeat" ? label.defeat
    : battleState.turn === "enemy" ? label.enemyTurn : label.battleTurn;
  const rewardBonus = Number(battleState.rewardBonus) || 0;
  const baseReward = battleState.monster.reward + rewardBonus;
  const reward = state.progress.shopUpgrades?.coinBooster ? Math.ceil(baseReward * 1.2) : baseReward;
  const repairKits = Number(state.progress.inventory?.repairKit) || 0;
  const encounterLabel = battleState.sourceLevel
    ? `${label.encounterFrom} ${battleState.sourceLevel} · ${label.starBonus} +${rewardBonus}`
    : label.battleIntro;
  return `
    <section class="battle-arena effect-${battleState.effect || "idle"} ${battleState.status}">
      <div class="battle-hud">
        <span class="battle-turn">${turnLabel}</span>
        <span>🏆 ${label.battleWins}: <strong>${state.progress.battleWins || 0}</strong></span>
        <span>🪙 <strong>${state.progress.coins || 0}</strong></span>
      </div>
      <div class="battle-encounter-source">${encounterLabel}</div>
      <div class="battle-stats">
        ${Object.entries(stats).filter(([key]) => key !== "fullSet").map(([key, value]) =>
          `<span>${statLabels()[key]} <strong>${value}${key === "curiosity" ? "%" : ""}</strong></span>`
        ).join("")}
      </div>
      <div class="battle-stage">
        <div class="battle-energy energy-left"></div>
        <div class="battle-energy energy-right"></div>
        <div class="fighters">
        <article class="fighter hero-fighter">
          <div class="fighter-name">${modalCopy().robot}</div>
          <div class="battle-character hero-character">
            <img src="assets/robot-mascot.png" alt="">
            ${renderEquippedBadges()}
            ${battleState.heroDamage !== null ? `<b class="damage-number hero-damage">-${battleState.heroDamage}</b>` : ""}
          </div>
          <div class="health-bar"><i style="width:${heroPercent}%"></i></div>
          <small>${Math.max(0, battleState.heroHp)} / ${stats.hp}</small>
        </article>
        <div class="battle-vs">VS</div>
        <article class="fighter monster-fighter">
          <div class="fighter-name">${monsterName}</div>
          <div class="battle-character monster-character monster-${battleState.monster.skill}">
            <div class="monster-avatar">${battleState.monster.icon}</div>
            ${battleState.monsterDamage !== null ? `<b class="damage-number monster-damage">-${battleState.monsterDamage}</b>` : ""}
          </div>
          <div class="health-bar monster-health"><i style="width:${monsterPercent}%"></i></div>
          <small>${Math.max(0, battleState.monsterHp)} / ${battleState.monster.hp}</small>
        </article>
        </div>
      </div>
      <div class="battle-log">${battleState.log.slice(-3).join("<br>") || label.battleIntro}</div>
      ${isVictory ? `<div class="battle-result victory-result">🏆 ${label.rewardCoins}: <strong>+${reward}</strong></div>` : ""}
      ${battleState.status === "defeat" ? `<div class="battle-result defeat-result">🔋 ${label.defeat}</div>` : ""}
      <section class="monster-record">
        <strong>${label.monsterRecord}</strong>
        <div>${buildMonsterRecord()}</div>
      </section>
      <div class="battle-actions">
        <button data-battle-action="attack" ${!isActive || battleState.turn !== "player" ? "disabled" : ""}>⚔ <span>${label.attackAction}</span><small>ATK</small></button>
        <button data-battle-action="wisdom" ${!isActive || battleState.turn !== "player" || battleState.wisdomCooldown > 0 ? "disabled" : ""}>✨ <span>${label.wisdomAction}</span><small>${battleState.wisdomCooldown ? `${label.cooldown} ${battleState.wisdomCooldown}` : "WIS"}</small></button>
        <button data-battle-action="defend" ${!isActive || battleState.turn !== "player" ? "disabled" : ""}>🛡 <span>${label.defendAction}</span><small>DEF + ${label.heal}</small></button>
        <button data-battle-action="repair" ${!isActive || battleState.turn !== "player" || repairKits < 1 || battleState.heroHp >= stats.hp ? "disabled" : ""}>🧰 <span>${label.repairAction}</span><small>×${repairKits}</small></button>
        <button data-battle-action="reset">🎲 <span>${battleState.status === "defeat" ? label.retry : label.newMonster}</span><small>NEW</small></button>
      </div>
    </section>
  `;
}

function battleMessage(key, values = {}) {
  const messages = {
    zh: {
      attack: `小启发动攻击，造成 ${values.damage} 点伤害！`,
      wisdom: `智慧光束命中，造成 ${values.damage} 点伤害！`,
      defend: `小启展开护盾并修复 ${values.heal} 点生命！`,
      enemy: `${values.monster} 反击，造成 ${values.damage} 点伤害！`,
      blocked: `护盾削弱了怪物的攻击！`,
      win: `成功净化 ${values.monster}！`,
      lose: `能量耗尽，重新充能后再挑战。`
    },
    en: {
      attack: `Xiaoqi attacks for ${values.damage} damage!`,
      wisdom: `Wisdom beam hits for ${values.damage} damage!`,
      defend: `Xiaoqi raises a shield and repairs ${values.heal} HP!`,
      enemy: `${values.monster} counters for ${values.damage} damage!`,
      blocked: `The shield weakened the monster attack!`,
      win: `${values.monster} has been purified!`,
      lose: `Energy depleted. Recharge and try again.`
    },
    ms: {
      attack: `Xiaoqi menyerang dengan ${values.damage} kerosakan!`,
      wisdom: `Sinar bijak memberi ${values.damage} kerosakan!`,
      defend: `Xiaoqi membuka perisai dan membaiki ${values.heal} HP!`,
      enemy: `${values.monster} membalas dengan ${values.damage} kerosakan!`,
      blocked: `Perisai mengurangkan serangan raksasa!`,
      win: `${values.monster} berjaya dibersihkan!`,
      lose: `Tenaga habis. Cas semula dan cuba lagi.`
    }
  };
  return (messages[state.language] || messages.zh)[key];
}

function renderBattle() {
  const bodyNode = document.getElementById("modalBody");
  if (bodyNode) bodyNode.innerHTML = buildBattleModalBody();
}

function clearBattleEffects() {
  if (!battleState) return;
  battleState.effect = "";
  battleState.heroDamage = null;
  battleState.monsterDamage = null;
}

async function performBattleAction(action) {
  if (!battleState || battleState.status !== "active" || battleState.turn !== "player") return;
  const activeBattle = battleState;
  const stats = playerStats();
  const monsterName = battleState.monster[state.language] || battleState.monster.zh;
  battleState.turn = "animating";
  clearBattleEffects();

  if (action === "repair") {
    const kits = Number(state.progress.inventory?.repairKit) || 0;
    if (kits < 1 || battleState.heroHp >= stats.hp) return;
    const heal = Math.max(1, Math.round(stats.hp * 0.3));
    state.progress.inventory.repairKit = kits - 1;
    battleState.heroHp = Math.min(stats.hp, battleState.heroHp + heal);
    battleState.defending = false;
    battleState.effect = "defend";
    battleState.log.push(`🧰 ${modalCopy().repairUsed} +${heal}`);
    saveProgress();
  } else if (action === "defend") {
    const heal = Math.max(8, Math.round(stats.wisdom * 0.08 + stats.defense * 0.06));
    battleState.heroHp = Math.min(stats.hp, battleState.heroHp + heal);
    battleState.defending = true;
    battleState.effect = "defend";
    battleState.log.push(`🛡 ${battleMessage("defend", { heal })}`);
  } else {
    const variance = 0.9 + Math.random() * 0.2;
    const damage = action === "wisdom"
      ? Math.max(18, Math.round((stats.wisdom * 0.76 + stats.curiosity * 0.34) * variance))
      : Math.max(12, Math.round(stats.attack * 0.84 * variance));
    battleState.monsterHp = Math.max(0, battleState.monsterHp - damage);
    battleState.monsterDamage = damage;
    battleState.effect = action;
    if (action === "wisdom") battleState.wisdomCooldown = 2;
    battleState.log.push(`${action === "wisdom" ? "✨" : "⚔"} ${battleMessage(action, { damage })}`);
  }
  renderBattle();
  await new Promise((resolve) => window.setTimeout(resolve, 650));
  if (battleState !== activeBattle) return;

  if (battleState.monsterHp <= 0) {
    battleState.status = "victory";
    battleState.turn = "complete";
    battleState.effect = "victory";
    battleState.log.push(`🏆 ${battleMessage("win", { monster: monsterName })}`);
    if (!battleState.rewardClaimed) {
      state.progress.battleWins = (state.progress.battleWins || 0) + 1;
      const baseReward = battleState.monster.reward + (Number(battleState.rewardBonus) || 0);
      const reward = state.progress.shopUpgrades?.coinBooster ? Math.ceil(baseReward * 1.2) : baseReward;
      state.progress.coins = (state.progress.coins || 0) + reward;
      state.progress.monsterWins = state.progress.monsterWins || {};
      state.progress.monsterWins[battleState.monster.id] =
        (Number(state.progress.monsterWins[battleState.monster.id]) || 0) + 1;
      battleState.rewardClaimed = true;
      saveProgress();
    }
    renderBattle();
    return;
  }

  battleState.turn = "enemy";
  clearBattleEffects();
  battleState.effect = "enemy";
  renderBattle();
  await new Promise((resolve) => window.setTimeout(resolve, 480));
  if (battleState !== activeBattle) return;

  const defenseFactor = battleState.defending ? 0.82 : 0.42;
  const incoming = Math.max(4, Math.round(
    battleState.monster.attack * (0.9 + Math.random() * 0.2) - stats.defense * defenseFactor
  ));
  battleState.heroHp = Math.max(0, battleState.heroHp - incoming);
  battleState.heroDamage = incoming;
  battleState.log.push(`💥 ${battleMessage("enemy", { monster: monsterName, damage: incoming })}`);
  if (battleState.defending) battleState.log.push(`🛡 ${battleMessage("blocked")}`);
  battleState.defending = false;
  if (battleState.wisdomCooldown > 0) battleState.wisdomCooldown -= 1;

  if (battleState.heroHp <= 0) {
    battleState.status = "defeat";
    battleState.turn = "complete";
    battleState.effect = "defeat";
    battleState.log.push(`🔋 ${battleMessage("lose")}`);
  } else {
    battleState.turn = "player";
  }
  renderBattle();
  window.setTimeout(() => {
    if (!battleState || battleState !== activeBattle || battleState.status !== "active") return;
    clearBattleEffects();
    renderBattle();
  }, 700);
}

function dynamicModalBody(key) {
  const builders = {
    guide: buildGuideModalBody,
    notice: buildNoticeModalBody,
    bag: buildBagModalBody,
    robot: buildRobotModalBody,
    certificate: buildCertificateModalBody,
    atlas: buildAtlasModalBody,
    achievements: buildAchievementsModalBody,
    battle: buildBattleModalBody,
    settings: buildSettingsModalBody,
    shop: buildShopModalBody
  };
  return builders[key] ? builders[key]() : null;
}

function loadProgress() {
  try {
    const saved = JSON.parse(localStorage.getItem("ai-starter-progress"));
    if (saved && Array.isArray(saved.stars)) {
      return {
        ...saved,
        battleWins: Number(saved.battleWins) || 0,
        coins: Number(saved.coins) || 0,
        monsterWins: saved.monsterWins && typeof saved.monsterWins === "object" ? saved.monsterWins : {},
        achievements: saved.achievements && typeof saved.achievements === "object" ? saved.achievements : {},
        inventory: saved.inventory && typeof saved.inventory === "object" ? saved.inventory : {},
        shopUpgrades: saved.shopUpgrades && typeof saved.shopUpgrades === "object" ? saved.shopUpgrades : {},
        preferences: saved.preferences && typeof saved.preferences === "object" ? saved.preferences : { sound: true, largeText: false, reducedMotion: false }
      };
    }
  } catch (error) {
    // Ignore broken local progress and start fresh.
  }
  return {
    unlocked: 1,
    stars: Array(12).fill(0),
    battleWins: 0,
    coins: 0,
    monsterWins: {},
    achievements: {},
    inventory: {},
    shopUpgrades: {},
    preferences: { sound: true, largeText: false, reducedMotion: false }
  };
}

function saveProgress() {
  syncAchievements();
  localStorage.setItem("ai-starter-progress", JSON.stringify(state.progress));
}

function applyPreferences() {
  const preferences = state.progress.preferences || {};
  document.body.classList.toggle("large-text", Boolean(preferences.largeText));
  document.body.classList.toggle("reduced-motion", Boolean(preferences.reducedMotion));
}

function playTone(type = "tap") {
  if (state.progress.preferences?.sound === false) return;
  try {
    const AudioEngine = window.AudioContext || window.webkitAudioContext;
    if (!AudioEngine) return;
    const audio = new AudioEngine();
    const oscillator = audio.createOscillator();
    const gain = audio.createGain();
    const frequencies = { tap: 420, correct: 720, wrong: 220, reward: 880 };
    oscillator.frequency.value = frequencies[type] || frequencies.tap;
    gain.gain.setValueAtTime(0.06, audio.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, audio.currentTime + 0.16);
    oscillator.connect(gain).connect(audio.destination);
    oscillator.start();
    oscillator.stop(audio.currentTime + 0.16);
  } catch (error) {
    // Sound is optional; gameplay continues when audio is unavailable.
  }
}

function setText(id, value) {
  const element = document.getElementById(id);
  if (element) element.textContent = value;
}

function applyLanguage() {
  const t = text();
  document.documentElement.lang = t.htmlLang;
  document.body.dataset.lang = state.language;
  document.title = `${t.homeTitle} · ${t.homeSubtitle}`;
  applyPreferences();
  setText("homeTitle", t.homeTitle);
  setText("heroMainTitle", t.homeTitle);
  setText("heroSubTitle", t.homeSubtitle);
  setText("heroTagline", t.heroTagline);
  setText("languageSceneSign", t.sceneSign);
  setText("homeSceneSign", t.sceneSign);
  setText("homeSubtitle", t.homeSubtitle);
  setText("startGame", t.startGame);
  setText("guideButton", t.guideButton);
  setText("teacherEntry", t.teacherEntry);
  setText("mapTitle", t.mapTitle);
  setText("mapSubtitle", t.mapSubtitle);
  setText("stageLabel", t.stageLabel);
  setText("questionLabel", t.questionLabel);
  setText("hintButton", t.hintButton);
  setText("missionRibbon", t.missionRibbon);
  setText("missionText", t.levelOne.mission);
  setText("rewardTitle", t.rewardTitle);
  setText("rewardText", t.levelOne.reward);
  setText("bagButton", t.bagButton);
  setText("atlasButton", t.atlasButton);
  setText("achievementsButton", t.achievementsButton);
  setText("battleButton", modalCopy().battleButton);
  setText("shopButton", t.shopButton);
  setText("settingsButton", t.settingsButton);
  setText("menuToggle", state.language === "zh" ? "☰ 选单" : "☰ Menu");
  setText("teacherTitle", t.teacherTitle);
  setText("teacherSubtitle", t.teacherSubtitle);
  document.querySelectorAll("[data-open='notice']").forEach((button) => button.setAttribute("aria-label", t.modals.notice.title));
  document.querySelectorAll("[data-open='settings']").forEach((button) => button.setAttribute("aria-label", t.modals.settings.title));
  document.querySelectorAll("[data-open='achievements']").forEach((button) => button.setAttribute("aria-label", t.modals.achievements.title));

  if (state.screen === "map") {
    renderMap();
    renderLevelInfo(state.selectedLevel);
  }
  if (state.screen === "level") renderQuestion();
  if (state.screen === "teacher") renderTeacherMode();
}

function startLanguageCountdown() {
  updateCountdown();
  state.languageTimer = window.setInterval(() => {
    state.countdownRemaining -= 1;
    updateCountdown();
    if (state.countdownRemaining <= 0) {
      chooseLanguage(LANG_DEFAULT);
    }
  }, 1000);
}

function updateCountdown() {
  const seconds = Math.max(0, state.countdownRemaining);
  setText("languageCountdown", i18n[LANG_DEFAULT].countdown(seconds));
  const fill = document.getElementById("countdownFill");
  if (fill) fill.style.width = `${(seconds / LANG_TIMEOUT_SECONDS) * 100}%`;
}

function chooseLanguage(language) {
  if (state.languageChosen) return;
  state.languageChosen = true;
  state.language = language || LANG_DEFAULT;
  if (state.languageTimer) window.clearInterval(state.languageTimer);
  applyLanguage();
  showScreen("home");
}

function switchLanguage(language) {
  if (!i18n[language]) return;
  state.language = language;
  state.languageChosen = true;
  if (state.languageTimer) window.clearInterval(state.languageTimer);
  applyLanguage();
}

function showScreen(name) {
  closeModal();
  state.screen = name;
  document.querySelectorAll(".screen").forEach((screen) => {
    screen.classList.toggle("active", screen.dataset.screen === name);
  });
  if (name === "map") {
    renderMap();
    renderLevelInfo(state.selectedLevel);
  }
  if (name === "teacher") renderTeacherMode();
}

function renderMap() {
  const grid = document.getElementById("levelGrid");
  if (!grid) return;
  grid.innerHTML = "";
  const robotTargetId = getRobotLevelId();
  levels.forEach((level) => {
    const data = levelText(level);
    const stars = state.progress.stars[level.id - 1] || 0;
    const unlocked = level.id <= state.progress.unlocked;
    const position = mapPositions[level.id - 1];
    const node = document.createElement("button");
    node.className = `level-node ${unlocked ? "" : "locked"} ${level.id === robotTargetId ? "current" : ""}`;
    node.style.setProperty("--x", `${position.x}%`);
    node.style.setProperty("--y", `${position.y}%`);
    node.disabled = !unlocked;
    node.innerHTML = `
      <span class="badge-num">${level.id}</span>
      <span class="node-title">${data.title}</span>
      <span class="node-stars">${renderStars(stars)}</span>
    `;
    node.addEventListener("click", () => {
      state.selectedLevel = level.id;
      renderMap();
      renderLevelInfo(level.id);
      startLevel(level.id);
    });
    grid.appendChild(node);
  });
  renderRobotEquipmentLayer();
  const clearCount = state.progress.stars.filter(Boolean).length;
  const totalStars = state.progress.stars.reduce((sum, value) => sum + value, 0);
  setText("clearCount", `${clearCount}/12`);
  setText("levelProgress", `${state.progress.unlocked}/12`);
  setText("totalStars", totalStars);
}

function renderRobotEquipmentLayer() {
  const layer = document.getElementById("robotEquipmentLayer");
  const summary = document.getElementById("robotEquipSummary");
  const label = modalCopy();
  const stats = progressStats();
  if (layer) layer.innerHTML = renderEquippedBadges();
  if (summary) summary.textContent = `${label.equipment} ${stats.equipped}/${levels.length}`;
}

function getRobotLevelId() {
  const nextIndex = state.progress.stars.findIndex((stars, index) => stars === 0 && index < state.progress.unlocked);
  if (nextIndex >= 0) return nextIndex + 1;
  return Math.min(state.selectedLevel || 1, levels.length);
}

function renderLevelInfo(id) {
  const t = text();
  const data = levelText(levels[id - 1]);
  const equipment = equipmentText(id);
  const label = modalCopy();
  const panel = document.getElementById("levelInfo");
  const stars = state.progress.stars[id - 1] || 0;
  const equipmentStatus = stars >= 3 ? label.equipped : stars > 0 ? label.owned : label.notOwned;
  if (!panel) return;
  panel.innerHTML = `
    <div class="ribbon">${t.levelInfo}</div>
    <h3>${t.levelPrefix}${levels[id - 1].id}${t.levelSuffix} · ${data.title}</h3>
    <p>${data.mission}</p>
    <div class="task-card">
      <strong>${t.missionGoal}</strong>
      <ul>
        <li>${data.concept}</li>
        <li>${t.reward}：${data.reward}</li>
        <li>${label.equipment}：${equipment.icon} ${equipment.name} (${equipmentStatus})</li>
        <li>${t.currentStars}：<span class="inline-stars">${renderStars(stars)}</span></li>
      </ul>
    </div>
    <div class="stat-chip-row">${renderStatBonuses(equipment.stats)}</div>
    <button class="treasure-detail-button" data-treasure-level="${id}">${equipment.icon} ${label.treasure}</button>
  `;
}

function startLevel(levelId) {
  state.currentPlayLevel = levelId;
  state.selectedLevel = levelId;
  state.currentQuestion = 0;
  state.runCorrect = 0;
  state.answered = false;
  showScreen("level");
  renderQuestion();
}

function renderQuestion() {
  const t = text();
  const qList = questions();
  const question = qList[state.currentQuestion];
  const level = levels[state.currentPlayLevel - 1];
  const data = levelText(level);
  state.answered = false;
  setText("playTitle", `${t.levelPrefix}${level.id}${t.levelSuffix} · ${data.title}`);
  setText("playSubtitle", data.mission);
  setText("questionText", question[0]);
  setText("challengeType", question[3] || "");
  setText("questionIndex", `${state.currentQuestion + 1}/${qList.length}`);
  setText("runStars", estimateStars(state.runCorrect, state.currentQuestion));
  setText("feedback", "");
  setText("missionText", data.mission);
  setText("rewardText", data.reward);
  const nextButton = document.getElementById("nextQuestion");
  if (nextButton) {
    nextButton.disabled = true;
    nextButton.textContent = state.currentQuestion === qList.length - 1 ? t.finishLevel : t.nextQuestion;
  }

  const answerGrid = document.getElementById("answerGrid");
  const interactionArea = document.getElementById("interactionArea");
  const typeIndex = question[4];
  answerGrid.className = "answer-grid";
  answerGrid.innerHTML = "";
  interactionArea.className = "interaction-area";
  interactionArea.innerHTML = "";

  if (typeIndex === 2 && renderSequenceChallenge(question, answerGrid, interactionArea)) {
    renderProgressDots();
    return;
  }

  const usesVisionLab = state.currentPlayLevel === 4 && state.currentQuestion < 3;
  const usesSoundLab = state.currentPlayLevel === 5 && state.currentQuestion < 3;
  const usesClassification = typeIndex === 1 && !usesVisionLab && !usesSoundLab;

  if (usesVisionLab) {
    renderVisionChallenge(answerGrid, interactionArea);
  } else if (usesSoundLab) {
    renderSoundChallenge(answerGrid, interactionArea);
  } else if (typeIndex === 0) {
    renderScanChallenge(answerGrid, interactionArea);
  } else if (usesClassification) {
    renderClassificationZone(interactionArea);
  }

  question[2].forEach((answer) => {
    const card = document.createElement("button");
    card.className = "answer-card";
    card.draggable = usesClassification;
    card.dataset.correct = answer[3] ? "true" : "false";
    card.innerHTML = `
      <span class="emoji">${answer[1]}</span>
      <span><strong>${answer[0]}</strong><span>${answer[2]}</span></span>
    `;
    card.addEventListener("click", () => {
      if (card.dataset.justDragged === "true") {
        delete card.dataset.justDragged;
        return;
      }
      chooseAnswer(card, answer);
    });
    if (usesClassification) {
      card.addEventListener("dragstart", (event) => {
        event.dataTransfer.setData("text/plain", String(question[2].indexOf(answer)));
        card.classList.add("dragging");
      });
      card.addEventListener("dragend", () => card.classList.remove("dragging"));
      attachPointerDrag(card, answer, interactionArea.querySelector(".classification-drop"));
    }
    answerGrid.appendChild(card);
  });

  renderProgressDots();
}

function visualEvidenceForQuestion(questionIndex) {
  const languageIndex = { zh: 0, en: 1, ms: 2 }[state.language] ?? 0;
  const evidence = [
    [["🍎", ["红色圆形", "Red and round", "Merah dan bulat"]], ["🍊", ["橙色圆形", "Orange and round", "Jingga dan bulat"]], ["🔍", ["纹理特征", "Surface texture", "Tekstur permukaan"]]],
    [["🚌", ["校车", "School bus", "Bas sekolah"]], ["🚲", ["自行车", "Bicycle", "Basikal"]], ["🚗", ["汽车", "Car", "Kereta"]]],
    [["🌙", ["低光环境", "Low light", "Cahaya rendah"]], ["📷", ["模糊影像", "Blurred image", "Imej kabur"]], ["☀️", ["清晰影像", "Clear image", "Imej jelas"]]]
  ][questionIndex] || [];
  return evidence.map(([icon, labels]) => [icon, labels[languageIndex]]);
}

function renderVisionChallenge(answerGrid, interactionArea) {
  const copy = interactiveCopy();
  const evidence = visualEvidenceForQuestion(state.currentQuestion);
  answerGrid.classList.add("sense-locked", "visual-answer-grid");
  interactionArea.classList.add("vision-console");
  interactionArea.innerHTML = `
    <div class="sense-console-heading">
      <strong>👁️ ${copy.visionTitle}</strong>
      <span>${copy.visionHint}</span>
    </div>
    <div class="vision-samples">
      ${evidence.map(([icon, label], index) => `
        <button type="button" class="vision-sample" data-vision-index="${index}">
          <span>${icon}</span><small>${label}</small>
        </button>
      `).join("")}
    </div>
    <div class="sense-status" aria-live="polite"></div>
  `;
  const status = interactionArea.querySelector(".sense-status");
  interactionArea.querySelectorAll(".vision-sample").forEach((sample) => {
    sample.addEventListener("click", () => {
      interactionArea.querySelectorAll(".vision-sample").forEach((item) => item.classList.remove("scanning"));
      sample.classList.add("scanning", "scanned");
      window.setTimeout(() => {
        sample.classList.remove("scanning");
        answerGrid.classList.remove("sense-locked");
        status.textContent = `✓ ${copy.visionReady}`;
        interactionArea.classList.add("sense-ready");
      }, 520);
    });
  });
}

function renderSoundChallenge(answerGrid, interactionArea) {
  const copy = interactiveCopy();
  answerGrid.classList.add("sense-locked", "sound-answer-grid");
  interactionArea.classList.add("sound-console");
  interactionArea.innerHTML = `
    <div class="sense-console-heading">
      <strong>🎧 ${copy.soundTitle}</strong>
      <span>${copy.soundHint}</span>
    </div>
    <div class="sound-player">
      <button type="button" class="primary-button small sound-play">▶ ${copy.playSound}</button>
      <div class="sound-wave" aria-hidden="true">${Array.from({ length: 16 }, () => "<i></i>").join("")}</div>
    </div>
    <div class="sense-status" aria-live="polite"></div>
  `;
  const button = interactionArea.querySelector(".sound-play");
  const status = interactionArea.querySelector(".sense-status");
  button.addEventListener("click", async () => {
    button.disabled = true;
    interactionArea.classList.add("is-playing");
    await playQuestionSound(state.currentQuestion);
    interactionArea.classList.remove("is-playing");
    answerGrid.classList.remove("sense-locked");
    interactionArea.classList.add("sense-ready");
    status.textContent = `✓ ${copy.soundReady}`;
    button.textContent = `↻ ${copy.replaySound}`;
    button.disabled = false;
  });
}

async function playQuestionSound(questionIndex) {
  const AudioContextClass = window.AudioContext || window.webkitAudioContext;
  if (!AudioContextClass) {
    await new Promise((resolve) => window.setTimeout(resolve, 650));
    return;
  }
  const context = new AudioContextClass();
  const master = context.createGain();
  master.gain.value = 0.16;
  master.connect(context.destination);
  const start = context.currentTime + 0.03;

  if (questionIndex === 0) {
    [0, 0.18, 0.42].forEach((offset, index) => {
      const oscillator = context.createOscillator();
      const gain = context.createGain();
      oscillator.type = "sine";
      oscillator.frequency.setValueAtTime(1450 + index * 170, start + offset);
      oscillator.frequency.exponentialRampToValueAtTime(2300, start + offset + 0.12);
      gain.gain.setValueAtTime(0.001, start + offset);
      gain.gain.exponentialRampToValueAtTime(0.8, start + offset + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, start + offset + 0.15);
      oscillator.connect(gain).connect(master);
      oscillator.start(start + offset);
      oscillator.stop(start + offset + 0.16);
    });
  } else if (questionIndex === 1) {
    [0, 0.34].forEach((offset) => {
      const oscillator = context.createOscillator();
      const gain = context.createGain();
      oscillator.type = "square";
      oscillator.frequency.value = 210;
      gain.gain.setValueAtTime(0.001, start + offset);
      gain.gain.linearRampToValueAtTime(0.55, start + offset + 0.03);
      gain.gain.linearRampToValueAtTime(0.001, start + offset + 0.24);
      oscillator.connect(gain).connect(master);
      oscillator.start(start + offset);
      oscillator.stop(start + offset + 0.25);
    });
  } else {
    const duration = 0.85;
    const buffer = context.createBuffer(1, context.sampleRate * duration, context.sampleRate);
    const data = buffer.getChannelData(0);
    for (let index = 0; index < data.length; index += 1) {
      data[index] = (Math.random() * 2 - 1) * (1 - index / data.length);
    }
    const source = context.createBufferSource();
    const filter = context.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.value = 900;
    source.buffer = buffer;
    source.connect(filter).connect(master);
    source.start(start);
  }
  await new Promise((resolve) => window.setTimeout(resolve, 950));
  await context.close();
}

function attachPointerDrag(card, answer, dropZone) {
  let startPoint = null;
  let ghost = null;
  let moved = false;

  const removeGhost = () => {
    ghost?.remove();
    ghost = null;
    card.classList.remove("dragging");
    dropZone.classList.remove("drag-over");
  };
  card.addEventListener("pointerdown", (event) => {
    if (state.answered || event.button !== 0) return;
    startPoint = { x: event.clientX, y: event.clientY, pointerId: event.pointerId };
    moved = false;
    card.setPointerCapture?.(event.pointerId);
    document.addEventListener("pointerup", finishPointerDrag, { once: true });
    document.addEventListener("pointercancel", finishPointerDrag, { once: true });
  });
  card.addEventListener("pointermove", (event) => {
    if (!startPoint || event.pointerId !== startPoint.pointerId) return;
    const distance = Math.hypot(event.clientX - startPoint.x, event.clientY - startPoint.y);
    if (distance < 8 && !moved) return;
    event.preventDefault();
    moved = true;
    if (!ghost) {
      ghost = card.cloneNode(true);
      ghost.className = "answer-card drag-ghost";
      ghost.removeAttribute("id");
      document.body.appendChild(ghost);
      card.classList.add("dragging");
    }
    ghost.style.left = `${event.clientX}px`;
    ghost.style.top = `${event.clientY}px`;
    const rect = dropZone.getBoundingClientRect();
    const overDrop = event.clientX >= rect.left && event.clientX <= rect.right
      && event.clientY >= rect.top && event.clientY <= rect.bottom;
    dropZone.classList.toggle("drag-over", overDrop);
  });
  const finishPointerDrag = (event) => {
    if (!startPoint || event.pointerId !== startPoint.pointerId) return;
    document.removeEventListener("pointerup", finishPointerDrag);
    document.removeEventListener("pointercancel", finishPointerDrag);
    if (moved) {
      const rect = dropZone.getBoundingClientRect();
      const dropped = event.clientX >= rect.left && event.clientX <= rect.right
        && event.clientY >= rect.top && event.clientY <= rect.bottom;
      card.dataset.justDragged = "true";
      if (dropped) chooseAnswer(card, answer);
    }
    removeGhost();
    startPoint = null;
  };
}

function interactiveCopy() {
  return levelChallengeCopy[state.language] || levelChallengeCopy[LANG_DEFAULT];
}

function renderScanChallenge(answerGrid, interactionArea) {
  const copy = interactiveCopy();
  answerGrid.classList.add("scan-locked");
  interactionArea.classList.add("scan-console");
  interactionArea.innerHTML = `
    <span class="scan-beam" aria-hidden="true"></span>
    <span>${copy.scanHint}</span>
    <button class="secondary-button small scan-button" type="button">🔎 ${copy.scan}</button>
  `;
  const scanButton = interactionArea.querySelector(".scan-button");
  scanButton.addEventListener("click", () => {
    answerGrid.classList.remove("scan-locked");
    interactionArea.classList.add("scan-complete");
    scanButton.disabled = true;
  });
}

function renderClassificationZone(interactionArea) {
  const copy = interactiveCopy();
  interactionArea.classList.add("classification-console");
  interactionArea.innerHTML = `
    <div class="classification-drop" tabindex="0">
      <strong>📥 ${copy.drop}</strong>
      <span>${copy.dropHint}</span>
    </div>
  `;
  const dropZone = interactionArea.querySelector(".classification-drop");
  ["dragenter", "dragover"].forEach((eventName) => {
    dropZone.addEventListener(eventName, (event) => {
      event.preventDefault();
      dropZone.classList.add("drag-over");
    });
  });
  ["dragleave", "drop"].forEach((eventName) => {
    dropZone.addEventListener(eventName, () => dropZone.classList.remove("drag-over"));
  });
  dropZone.addEventListener("drop", (event) => {
    event.preventDefault();
    const answerIndex = Number(event.dataTransfer.getData("text/plain"));
    const card = document.querySelectorAll(".answer-card")[answerIndex];
    const answer = questions()[state.currentQuestion][2][answerIndex];
    if (card && answer) chooseAnswer(card, answer);
  });
}

function renderSequenceChallenge(question, answerGrid, interactionArea) {
  const correctAnswer = question[2].find((answer) => answer[3]);
  const steps = correctAnswer?.[0].split(/\s*(?:→|->)\s*/).filter(Boolean);
  if (!steps || steps.length < 3) return false;
  const copy = interactiveCopy();
  const shuffled = [...steps].sort((a, b) => ((a.length + state.currentQuestion) % 3) - ((b.length + state.currentQuestion) % 3));
  if (shuffled.every((step, index) => step === steps[index])) {
    shuffled.push(shuffled.shift());
  }
  const chosen = [];
  answerGrid.classList.add("sequence-grid");
  interactionArea.classList.add("sequence-console");
  interactionArea.innerHTML = `
    <strong>${copy.order}</strong>
    <div class="sequence-tray"></div>
    <div class="sequence-actions">
      <button class="secondary-button small sequence-reset" type="button">↻ ${copy.resetOrder}</button>
      <button class="primary-button small sequence-check" type="button" disabled>✓ ${copy.checkOrder}</button>
    </div>
  `;
  const tray = interactionArea.querySelector(".sequence-tray");
  const checkButton = interactionArea.querySelector(".sequence-check");
  const resetButton = interactionArea.querySelector(".sequence-reset");

  const updateTray = () => {
    tray.innerHTML = chosen.length
      ? chosen.map((step, index) => `<span><b>${index + 1}</b>${step}</span>`).join("")
      : `<em>${copy.order}</em>`;
    checkButton.disabled = chosen.length !== steps.length;
  };
  const renderStepCards = () => {
    answerGrid.innerHTML = "";
    shuffled.forEach((step) => {
      const button = document.createElement("button");
      button.className = "sequence-step";
      button.innerHTML = `<span>${chosen.length + 1}</span><strong>${step}</strong>`;
      button.disabled = chosen.includes(step);
      button.addEventListener("click", () => {
        if (chosen.includes(step) || state.answered) return;
        chosen.push(step);
        button.disabled = true;
        updateTray();
      });
      answerGrid.appendChild(button);
    });
  };
  resetButton.addEventListener("click", () => {
    if (state.answered) return;
    chosen.splice(0);
    updateTray();
    renderStepCards();
  });
  checkButton.addEventListener("click", () => {
    if (state.answered || chosen.length !== steps.length) return;
    const isCorrect = chosen.every((step, index) => step === steps[index]);
    finishAnswer(isCorrect);
    tray.classList.add(isCorrect ? "correct" : "wrong");
    if (!isCorrect) {
      tray.innerHTML = steps.map((step, index) => `<span><b>${index + 1}</b>${step}</span>`).join("");
    }
    checkButton.disabled = true;
    resetButton.disabled = true;
    document.querySelectorAll(".sequence-step").forEach((item) => { item.disabled = true; });
  });
  updateTray();
  renderStepCards();
  return true;
}

function chooseAnswer(card, answer) {
  if (state.answered) return;
  finishAnswer(answer[3], card);
}

function finishAnswer(isCorrect, card = null) {
  if (state.answered) return;
  const t = text();
  state.answered = true;
  document.querySelectorAll(".answer-card").forEach((item) => {
    item.disabled = true;
    item.draggable = false;
  });
  if (isCorrect) {
    state.runCorrect += 1;
    playTone("correct");
    if (card) card.classList.add("correct");
    setText("feedback", t.correctFeedback);
  } else {
    playTone("wrong");
    if (card) card.classList.add("wrong");
    document.querySelectorAll(".answer-card").forEach((item, index) => {
      if (questions()[state.currentQuestion][2][index][3]) {
        item.classList.add("correct");
      }
    });
    setText("feedback", t.wrongFeedback);
  }
  setText("runStars", estimateStars(state.runCorrect, state.currentQuestion + 1));
  document.getElementById("nextQuestion").disabled = false;
  renderProgressDots();
}

function nextQuestion() {
  if (!state.answered) return;
  if (state.currentQuestion < questions().length - 1) {
    state.currentQuestion += 1;
    renderQuestion();
    return;
  }
  completeLevel();
}

function completeLevel() {
  const levelId = state.currentPlayLevel || 1;
  const level = levels[levelId - 1];
  const data = levelText(level);
  const stars = Math.max(1, estimateStars(state.runCorrect, questions().length));
  state.progress.stars[levelId - 1] = Math.max(state.progress.stars[levelId - 1], stars);
  state.progress.unlocked = Math.max(state.progress.unlocked, Math.min(levelId + 1, levels.length));
  const encounterMonster = battleMonsters[(levelId - 1) % battleMonsters.length];
  state.pendingEncounter = {
    levelId,
    stars,
    monsterId: encounterMonster.id
  };
  saveProgress();
  const t = text();
  openModal(t.levelCompleteTitle, buildCompleteBody(level, data, stars));
  document.getElementById("backToMapFromModal").addEventListener("click", () => {
    closeModal();
    showScreen("map");
  });
}

function buildCompleteBody(level, data, stars) {
  const starText = `<span class="inline-stars">${renderStars(stars)}</span>`;
  const equipment = equipmentText(level.id);
  const label = modalCopy();
  const equipmentLine = `<p><strong>${label.equipment}:</strong> ${equipment.icon} ${equipment.name} · ${stars >= 3 ? label.equipped : label.owned}</p>`;
  const certificateLine = progressStats().certificate ? `<p class="certificate-unlocked">📜 ${label.certificateReady}</p>` : "";
  const encounterMonster = battleMonsters[(level.id - 1) % battleMonsters.length];
  const monsterName = encounterMonster[state.language] || encounterMonster.zh;
  const encounterCard = `
    <section class="completion-encounter">
      <div class="completion-monster">${encounterMonster.icon}</div>
      <div>
        <strong>${label.encounterAlert}</strong>
        <p>${label.encounterBody}</p>
        <small>${monsterName} · 🪙 +${encounterMonster.reward + stars * 3}</small>
      </div>
      <button class="primary-button small" data-start-encounter="${level.id}">${label.encounterAction}</button>
    </section>
    <p class="encounter-skip">${label.encounterSkip}</p>
  `;
  if (state.language === "en") {
    return `<p>You completed Level ${level.id}: <strong>${data.title}</strong>.</p><p>You earned <strong>${starText}</strong> and unlocked: ${data.reward}.</p>${equipmentLine}${certificateLine}<p>Summary: ${data.concept}.</p>${encounterCard}<p><button class="secondary-button small" id="backToMapFromModal">Back to Map</button></p>`;
  }
  if (state.language === "ms") {
    return `<p>Anda menyelesaikan Tahap ${level.id}: <strong>${data.title}</strong>.</p><p>Anda mendapat <strong>${starText}</strong> dan membuka: ${data.reward}.</p>${equipmentLine}${certificateLine}<p>Ringkasan: ${data.concept}.</p>${encounterCard}<p><button class="secondary-button small" id="backToMapFromModal">Kembali ke Peta</button></p>`;
  }
  return `<p>你完成了第 ${level.id} 关：<strong>${data.title}</strong>。</p><p>获得 <strong>${starText}</strong>，解锁奖励：${data.reward}。</p>${equipmentLine}${certificateLine}<p>本关总结：${data.concept}。</p>${encounterCard}<p><button class="secondary-button small" id="backToMapFromModal">回到地图</button></p>`;
}

function estimateStars(correct, answeredCount) {
  if (answeredCount === 0) return 0;
  const rate = correct / questions().length;
  if (rate >= 0.8) return 3;
  if (rate >= 0.6) return 2;
  return 1;
}

function renderProgressDots() {
  const dots = document.getElementById("progressDots");
  if (!dots) return;
  dots.innerHTML = "";
  questions().forEach((_, index) => {
    const dot = document.createElement("span");
    dot.textContent = index + 1;
    if (index < state.currentQuestion || (index === state.currentQuestion && state.answered)) {
      dot.classList.add("done");
    }
    dots.appendChild(dot);
  });
}

function showHint() {
  const t = text();
  const question = questions()[state.currentQuestion];
  setText("feedback", `${t.hintPrefix}${question[1]}`);
}

function renderTeacherMode() {
  const t = text();
  const list = document.getElementById("teacherList");
  if (!list) return;
  const stats = progressStats();
  const labels = {
    zh: ["班级学习总览", "已通关", "三星装备", "总星星", "建议：使用每关课堂提问进行讨论，再让学生独立完成互动挑战。"],
    en: ["Class Learning Overview", "Cleared", "3-Star Equipment", "Total Stars", "Tip: discuss each class prompt before students complete the interactive challenge independently."],
    ms: ["Ringkasan Pembelajaran Kelas", "Selesai", "Peralatan 3 Bintang", "Jumlah Bintang", "Cadangan: bincangkan soalan kelas sebelum murid menyelesaikan cabaran secara kendiri."]
  }[state.language];
  list.innerHTML = `<section class="teacher-summary"><strong>${labels[0]}</strong><div><span>${labels[1]} <b>${stats.cleared}/12</b></span><span>${labels[2]} <b>${stats.equipped}/12</b></span><span>${labels[3]} <b>${stats.totalStars}/36</b></span></div><p>${labels[4]}</p></section>`;
  levels.forEach((level) => {
    const data = levelText(level);
    const card = document.createElement("article");
    card.className = "teacher-card";
    card.dataset.status = state.progress.stars[level.id - 1] > 0 ? "cleared" : "pending";
    card.innerHTML = `
      <h3>${t.levelPrefix}${level.id}${t.levelSuffix} · ${data.title}<span class="teacher-stars">${renderStars(state.progress.stars[level.id - 1] || 0)}</span></h3>
      <span class="tag">${data.concept}</span>
      <p><strong>${t.teacherQuestion}</strong>${data.teacher}</p>
      <p><strong>${t.teacherObserve}</strong>${data.observe}</p>
      <p><strong>${t.teacherActivity}</strong>${data.mission}</p>
    `;
    list.appendChild(card);
  });
}

function openModal(keyOrTitle, body) {
  const t = text();
  const backdrop = document.getElementById("modalBackdrop");
  const titleNode = document.getElementById("modalTitle");
  const bodyNode = document.getElementById("modalBody");
  const modalNode = backdrop ? backdrop.querySelector(".modal") : null;
  if (!backdrop || !titleNode || !bodyNode) return;
  backdrop.classList.toggle("robot-backdrop", keyOrTitle === "robot" || keyOrTitle === "certificate");
  if (modalNode) {
    modalNode.classList.toggle("robot-modal", keyOrTitle === "robot");
    modalNode.classList.toggle("battle-modal", keyOrTitle === "battle");
    modalNode.classList.toggle("certificate-modal", keyOrTitle === "certificate");
    modalNode.classList.toggle("achievements-modal", keyOrTitle === "achievements");
    modalNode.classList.toggle("shop-modal", keyOrTitle === "shop");
  }
  const content = t.modals[keyOrTitle];
  const dynamicBody = dynamicModalBody(keyOrTitle);
  if (keyOrTitle === "robot") {
    titleNode.textContent = modalCopy().robot;
    bodyNode.innerHTML = buildRobotModalBody();
  } else if (keyOrTitle === "battle") {
    titleNode.textContent = modalCopy().battle;
    bodyNode.innerHTML = dynamicBody;
  } else if (keyOrTitle === "certificate") {
    titleNode.textContent = modalCopy().certificate;
    bodyNode.innerHTML = dynamicBody;
  } else if (content) {
    titleNode.textContent = content.title;
    bodyNode.innerHTML = dynamicBody || content.body;
    if (keyOrTitle === "achievements") {
      const totalStars = state.progress.stars.reduce((sum, value) => sum + value, 0);
      const badge = state.progress.stars[0] > 0;
      const achievementText = document.getElementById("achievementText");
      if (achievementText) achievementText.textContent = t.achievementText(totalStars, badge);
    }
  } else if (keyOrTitle && body) {
    titleNode.textContent = keyOrTitle;
    bodyNode.innerHTML = body;
  } else {
    titleNode.textContent = t.modalFallbackTitle;
    bodyNode.innerHTML = t.modalFallbackBody;
  }
  backdrop.hidden = false;
  backdrop.classList.add("is-open");
}

function closeModal() {
  const backdrop = document.getElementById("modalBackdrop");
  const titleNode = document.getElementById("modalTitle");
  const bodyNode = document.getElementById("modalBody");
  const modalNode = backdrop ? backdrop.querySelector(".modal") : null;
  if (!backdrop) return;
  backdrop.classList.remove("is-open");
  backdrop.classList.remove("robot-backdrop");
  backdrop.hidden = true;
  if (modalNode) modalNode.classList.remove("robot-modal");
  if (modalNode) modalNode.classList.remove("certificate-modal");
  if (modalNode) modalNode.classList.remove("achievements-modal");
  if (modalNode) modalNode.classList.remove("shop-modal");
  if (titleNode) titleNode.textContent = "";
  if (bodyNode) bodyNode.innerHTML = "";
}

document.querySelectorAll(".language-option").forEach((button) => {
  button.addEventListener("click", () => chooseLanguage(button.dataset.lang));
});

document.getElementById("startGame").addEventListener("click", (event) => {
  event.preventDefault();
  event.stopPropagation();
  showScreen("map");
});

document.getElementById("teacherEntry").addEventListener("click", (event) => {
  event.preventDefault();
  event.stopPropagation();
  showScreen("teacher");
});

document.getElementById("hintButton").addEventListener("click", showHint);
document.getElementById("nextQuestion").addEventListener("click", nextQuestion);
document.getElementById("modalClose").addEventListener("click", closeModal);
document.getElementById("modalBackdrop").addEventListener("click", (event) => {
  if (event.target.id === "modalBackdrop") closeModal();
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeModal();
  if (event.key === "Escape") {
    document.getElementById("topMenu")?.classList.remove("open");
    document.getElementById("menuToggle")?.setAttribute("aria-expanded", "false");
  }
});

document.addEventListener("click", (event) => {
  const menu = document.getElementById("topMenu");
  if (!menu || menu.contains(event.target)) return;
  menu.classList.remove("open");
  document.getElementById("menuToggle")?.setAttribute("aria-expanded", "false");
});

document.querySelectorAll("[data-screen-target]").forEach((button) => {
  button.addEventListener("click", (event) => {
    event.preventDefault();
    event.stopPropagation();
    showScreen(button.dataset.screenTarget);
  });
});

document.querySelectorAll("[data-open]").forEach((button) => {
  button.addEventListener("click", (event) => {
    event.preventDefault();
    event.stopPropagation();
    document.getElementById("topMenu")?.classList.remove("open");
    document.getElementById("menuToggle")?.setAttribute("aria-expanded", "false");
    openModal(button.dataset.open);
  });
});

document.addEventListener("click", (event) => {
  const settingButton = event.target.closest("[data-setting]");
  if (!settingButton) return;
  event.preventDefault();
  const key = settingButton.dataset.setting;
  state.progress.preferences = state.progress.preferences || { sound: true, largeText: false, reducedMotion: false };
  state.progress.preferences[key] = !state.progress.preferences[key];
  saveProgress();
  applyPreferences();
  openModal("settings");
  if (key === "sound" && state.progress.preferences.sound) playTone("tap");
});

document.addEventListener("click", (event) => {
  const resetButton = event.target.closest("[data-reset-progress]");
  if (!resetButton) return;
  event.preventDefault();
  const labels = settingsText();
  if (resetButton.dataset.confirm !== "true") {
    resetButton.dataset.confirm = "true";
    resetButton.textContent = labels.confirm;
    return;
  }
  const preferences = state.progress.preferences;
  state.progress = { unlocked: 1, stars: Array(12).fill(0), battleWins: 0, coins: 0, monsterWins: {}, achievements: {}, inventory: {}, shopUpgrades: {}, preferences };
  state.pendingEncounter = null;
  battleState = null;
  saveProgress();
  renderMap();
  renderTeacherMode();
  openModal("settings");
  const message = document.getElementById("settingsMessage");
  if (message) message.textContent = labels.resetDone;
});

document.addEventListener("click", (event) => {
  const languageButton = event.target.closest("[data-modal-lang]");
  if (!languageButton) return;
  event.preventDefault();
  event.stopPropagation();
  switchLanguage(languageButton.dataset.modalLang);
  openModal("settings");
});

document.addEventListener("click", (event) => {
  const certificateButton = event.target.closest("[data-certificate-open]");
  if (!certificateButton) return;
  event.preventDefault();
  event.stopPropagation();
  openModal("certificate");
});

document.addEventListener("click", (event) => {
  const treasureButton = event.target.closest("[data-treasure-level]");
  if (!treasureButton) return;
  event.preventDefault();
  const levelId = Number(treasureButton.dataset.treasureLevel);
  openModal(modalCopy().treasure, buildTreasureModalBody(levelId));
});

document.addEventListener("click", (event) => {
  const shopButton = event.target.closest("[data-shop-buy]");
  if (!shopButton) return;
  event.preventDefault();
  event.stopPropagation();
  purchaseShopItem(shopButton.dataset.shopBuy);
});

document.addEventListener("click", (event) => {
  const encounterButton = event.target.closest("[data-start-encounter]");
  if (!encounterButton) return;
  event.preventDefault();
  event.stopPropagation();
  const levelId = Number(encounterButton.dataset.startEncounter);
  const pending = state.pendingEncounter && state.pendingEncounter.levelId === levelId
    ? state.pendingEncounter
    : { levelId, stars: state.progress.stars[levelId - 1] || 1 };
  const monster = battleMonsters.find((item) => item.id === pending.monsterId)
    || battleMonsters[(levelId - 1) % battleMonsters.length];
  resetBattle({ monster, levelId, stars: pending.stars });
  state.pendingEncounter = null;
  openModal("battle");
});

document.addEventListener("click", (event) => {
  const actionButton = event.target.closest("[data-battle-action]");
  if (!actionButton) return;
  event.preventDefault();
  const action = actionButton.dataset.battleAction;
  if (action === "reset" || !battleState) {
    resetBattle();
    renderBattle();
  } else {
    performBattleAction(action);
  }
});

document.getElementById("menuToggle")?.addEventListener("click", (event) => {
  event.preventDefault();
  event.stopPropagation();
  const menu = document.getElementById("topMenu");
  const isOpen = menu?.classList.toggle("open") || false;
  event.currentTarget.setAttribute("aria-expanded", String(isOpen));
});

applyLanguage();
renderMap();
renderTeacherMode();
startLanguageCountdown();
