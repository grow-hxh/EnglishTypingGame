// ============================================================
// SpellQuest 词库 — 小学 & 初中英语词汇
// ============================================================

const PRIMARY_WORDS = [
  // ── 动物 ──
  { en: "cat", cn: "猫", phonetic: "/kæt/" },
  { en: "dog", cn: "狗", phonetic: "/dɒɡ/" },
  { en: "bird", cn: "鸟", phonetic: "/bɜːrd/" },
  { en: "fish", cn: "鱼", phonetic: "/fɪʃ/" },
  { en: "rabbit", cn: "兔子", phonetic: "/ˈræbɪt/" },
  { en: "elephant", cn: "大象", phonetic: "/ˈelɪfənt/" },
  { en: "monkey", cn: "猴子", phonetic: "/ˈmʌŋki/" },
  { en: "tiger", cn: "老虎", phonetic: "/ˈtaɪɡər/" },
  { en: "panda", cn: "熊猫", phonetic: "/ˈpændə/" },
  { en: "duck", cn: "鸭子", phonetic: "/dʌk/" },

  // ── 水果 & 食物 ──
  { en: "apple", cn: "苹果", phonetic: "/ˈæpəl/" },
  { en: "banana", cn: "香蕉", phonetic: "/bəˈnænə/" },
  { en: "orange", cn: "橙子", phonetic: "/ˈɒrɪndʒ/" },
  { en: "grape", cn: "葡萄", phonetic: "/ɡreɪp/" },
  { en: "bread", cn: "面包", phonetic: "/bred/" },
  { en: "milk", cn: "牛奶", phonetic: "/mɪlk/" },
  { en: "water", cn: "水", phonetic: "/ˈwɔːtər/" },
  { en: "rice", cn: "米饭", phonetic: "/raɪs/" },
  { en: "cake", cn: "蛋糕", phonetic: "/keɪk/" },
  { en: "chicken", cn: "鸡肉", phonetic: "/ˈtʃɪkɪn/" },

  // ── 学校 ──
  { en: "school", cn: "学校", phonetic: "/skuːl/" },
  { en: "teacher", cn: "老师", phonetic: "/ˈtiːtʃər/" },
  { en: "student", cn: "学生", phonetic: "/ˈstjuːdənt/" },
  { en: "book", cn: "书", phonetic: "/bʊk/" },
  { en: "pencil", cn: "铅笔", phonetic: "/ˈpensəl/" },
  { en: "desk", cn: "课桌", phonetic: "/desk/" },
  { en: "ruler", cn: "尺子", phonetic: "/ˈruːlər/" },
  { en: "homework", cn: "家庭作业", phonetic: "/ˈhoʊmwɜːrk/" },
  { en: "classroom", cn: "教室", phonetic: "/ˈklæsruːm/" },
  { en: "library", cn: "图书馆", phonetic: "/ˈlaɪbreri/" },

  // ── 家庭 ──
  { en: "mother", cn: "妈妈", phonetic: "/ˈmʌðər/" },
  { en: "father", cn: "爸爸", phonetic: "/ˈfɑːðər/" },
  { en: "brother", cn: "兄弟", phonetic: "/ˈbrʌðər/" },
  { en: "sister", cn: "姐妹", phonetic: "/ˈsɪstər/" },
  { en: "family", cn: "家庭", phonetic: "/ˈfæməli/" },
  { en: "friend", cn: "朋友", phonetic: "/frend/" },

  // ── 颜色 ──
  { en: "red", cn: "红色", phonetic: "/red/" },
  { en: "blue", cn: "蓝色", phonetic: "/bluː/" },
  { en: "green", cn: "绿色", phonetic: "/ɡriːn/" },
  { en: "yellow", cn: "黄色", phonetic: "/ˈjeloʊ/" },
  { en: "purple", cn: "紫色", phonetic: "/ˈpɜːrpəl/" },
  { en: "white", cn: "白色", phonetic: "/waɪt/" },
  { en: "black", cn: "黑色", phonetic: "/blæk/" },

  // ── 身体 ──
  { en: "head", cn: "头", phonetic: "/hed/" },
  { en: "hand", cn: "手", phonetic: "/hænd/" },
  { en: "mouth", cn: "嘴巴", phonetic: "/maʊθ/" },
  { en: "nose", cn: "鼻子", phonetic: "/noʊz/" },
  { en: "eye", cn: "眼睛", phonetic: "/aɪ/" },

  // ── 动作 ──
  { en: "run", cn: "跑", phonetic: "/rʌn/" },
  { en: "jump", cn: "跳", phonetic: "/dʒʌmp/" },
  { en: "swim", cn: "游泳", phonetic: "/swɪm/" },
  { en: "read", cn: "阅读", phonetic: "/riːd/" },
  { en: "write", cn: "写", phonetic: "/raɪt/" },
  { en: "sing", cn: "唱歌", phonetic: "/sɪŋ/" },
  { en: "dance", cn: "跳舞", phonetic: "/dæns/" },
  { en: "play", cn: "玩", phonetic: "/pleɪ/" },
  { en: "eat", cn: "吃", phonetic: "/iːt/" },
  { en: "drink", cn: "喝", phonetic: "/drɪŋk/" },

  // ── 形容词 ──
  { en: "happy", cn: "开心的", phonetic: "/ˈhæpi/" },
  { en: "big", cn: "大的", phonetic: "/bɪɡ/" },
  { en: "small", cn: "小的", phonetic: "/smɔːl/" },
  { en: "beautiful", cn: "美丽的", phonetic: "/ˈbjuːtɪfəl/" },
  { en: "fast", cn: "快的", phonetic: "/fæst/" },
  { en: "tall", cn: "高的", phonetic: "/tɔːl/" },
  { en: "young", cn: "年轻的", phonetic: "/jʌŋ/" },
  { en: "cold", cn: "冷的", phonetic: "/koʊld/" },

  // ── 其他 ──
  { en: "house", cn: "房子", phonetic: "/haʊs/" },
  { en: "morning", cn: "早晨", phonetic: "/ˈmɔːrnɪŋ/" },
  { en: "night", cn: "夜晚", phonetic: "/naɪt/" },
  { en: "summer", cn: "夏天", phonetic: "/ˈsʌmər/" },
  { en: "winter", cn: "冬天", phonetic: "/ˈwɪntər/" },
  { en: "flower", cn: "花", phonetic: "/ˈflaʊər/" },
  { en: "tree", cn: "树", phonetic: "/triː/" },
  { en: "sun", cn: "太阳", phonetic: "/sʌn/" },
  { en: "moon", cn: "月亮", phonetic: "/muːn/" },
  { en: "star", cn: "星星", phonetic: "/stɑːr/" },
  { en: "rain", cn: "雨", phonetic: "/reɪn/" },
  { en: "music", cn: "音乐", phonetic: "/ˈmjuːzɪk/" },
  { en: "computer", cn: "电脑", phonetic: "/kəmˈpjuːtər/" },
  { en: "garden", cn: "花园", phonetic: "/ˈɡɑːrdən/" },
  { en: "birthday", cn: "生日", phonetic: "/ˈbɜːrθdeɪ/" },
];

const MIDDLE_WORDS = [
  // ── 科学 & 技术 ──
  { en: "technology", cn: "技术", phonetic: "/tekˈnɒlədʒi/" },
  { en: "environment", cn: "环境", phonetic: "/ɪnˈvaɪrənmənt/" },
  { en: "experiment", cn: "实验", phonetic: "/ɪkˈsperɪmənt/" },
  { en: "discover", cn: "发现", phonetic: "/dɪˈskʌvər/" },
  { en: "science", cn: "科学", phonetic: "/ˈsaɪəns/" },
  { en: "energy", cn: "能量", phonetic: "/ˈenərdʒi/" },
  { en: "machine", cn: "机器", phonetic: "/məˈʃiːn/" },
  { en: "material", cn: "材料", phonetic: "/məˈtɪriəl/" },
  { en: "temperature", cn: "温度", phonetic: "/ˈtemprətʃər/" },
  { en: "satellite", cn: "卫星", phonetic: "/ˈsætəlaɪt/" },

  // ── 教育 & 学习 ──
  { en: "education", cn: "教育", phonetic: "/ˌedʒuˈkeɪʃən/" },
  { en: "knowledge", cn: "知识", phonetic: "/ˈnɒlɪdʒ/" },
  { en: "language", cn: "语言", phonetic: "/ˈlæŋɡwɪdʒ/" },
  { en: "dictionary", cn: "词典", phonetic: "/ˈdɪkʃəneri/" },
  { en: "paragraph", cn: "段落", phonetic: "/ˈpærəɡræf/" },
  { en: "grammar", cn: "语法", phonetic: "/ˈɡræmər/" },
  { en: "practice", cn: "练习", phonetic: "/ˈpræktɪs/" },
  { en: "attention", cn: "注意力", phonetic: "/əˈtenʃən/" },
  { en: "excellent", cn: "优秀的", phonetic: "/ˈeksələnt/" },
  { en: "understand", cn: "理解", phonetic: "/ˌʌndərˈstænd/" },

  // ── 社会 & 生活 ──
  { en: "restaurant", cn: "餐厅", phonetic: "/ˈrestrɒnt/" },
  { en: "government", cn: "政府", phonetic: "/ˈɡʌvərnmənt/" },
  { en: "hospital", cn: "医院", phonetic: "/ˈhɒspɪtəl/" },
  { en: "volunteer", cn: "志愿者", phonetic: "/ˌvɒlənˈtɪər/" },
  { en: "passenger", cn: "乘客", phonetic: "/ˈpæsɪndʒər/" },
  { en: "customer", cn: "顾客", phonetic: "/ˈkʌstəmər/" },
  { en: "neighbor", cn: "邻居", phonetic: "/ˈneɪbər/" },
  { en: "accident", cn: "事故", phonetic: "/ˈæksɪdənt/" },
  { en: "furniture", cn: "家具", phonetic: "/ˈfɜːrnɪtʃər/" },
  { en: "apartment", cn: "公寓", phonetic: "/əˈpɑːrtmənt/" },

  // ── 自然 & 地理 ──
  { en: "mountain", cn: "山", phonetic: "/ˈmaʊntɪn/" },
  { en: "ocean", cn: "海洋", phonetic: "/ˈoʊʃən/" },
  { en: "island", cn: "岛屿", phonetic: "/ˈaɪlənd/" },
  { en: "earthquake", cn: "地震", phonetic: "/ˈɜːrθkweɪk/" },
  { en: "geography", cn: "地理", phonetic: "/dʒiˈɒɡrəfi/" },
  { en: "climate", cn: "气候", phonetic: "/ˈklaɪmət/" },
  { en: "weather", cn: "天气", phonetic: "/ˈweðər/" },
  { en: "natural", cn: "自然的", phonetic: "/ˈnætʃərəl/" },
  { en: "pollution", cn: "污染", phonetic: "/pəˈluːʃən/" },
  { en: "recycle", cn: "回收利用", phonetic: "/riːˈsaɪkəl/" },

  // ── 抽象概念 ──
  { en: "adventure", cn: "冒险", phonetic: "/ədˈventʃər/" },
  { en: "experience", cn: "经验", phonetic: "/ɪkˈspɪriəns/" },
  { en: "challenge", cn: "挑战", phonetic: "/ˈtʃælɪndʒ/" },
  { en: "opportunity", cn: "机会", phonetic: "/ˌɒpərˈtuːnɪti/" },
  { en: "decision", cn: "决定", phonetic: "/dɪˈsɪʒən/" },
  { en: "freedom", cn: "自由", phonetic: "/ˈfriːdəm/" },
  { en: "responsibility", cn: "责任", phonetic: "/rɪˌspɒnsəˈbɪləti/" },
  { en: "communication", cn: "交流", phonetic: "/kəˌmjuːnɪˈkeɪʃən/" },
  { en: "imagination", cn: "想象力", phonetic: "/ɪˌmædʒɪˈneɪʃən/" },
  { en: "achievement", cn: "成就", phonetic: "/əˈtʃiːvmənt/" },

  // ── 动作 & 能力 ──
  { en: "communicate", cn: "沟通", phonetic: "/kəˈmjuːnɪkeɪt/" },
  { en: "encourage", cn: "鼓励", phonetic: "/ɪnˈkʌrɪdʒ/" },
  { en: "celebrate", cn: "庆祝", phonetic: "/ˈselɪbreɪt/" },
  { en: "organize", cn: "组织", phonetic: "/ˈɔːrɡənaɪz/" },
  { en: "imagine", cn: "想象", phonetic: "/ɪˈmædʒɪn/" },
  { en: "describe", cn: "描述", phonetic: "/dɪˈskraɪb/" },
  { en: "improve", cn: "提高", phonetic: "/ɪmˈpruːv/" },
  { en: "continue", cn: "继续", phonetic: "/kənˈtɪnjuː/" },
  { en: "consider", cn: "考虑", phonetic: "/kənˈsɪdər/" },
  { en: "remember", cn: "记住", phonetic: "/rɪˈmembər/" },

  // ── 形容词 ──
  { en: "important", cn: "重要的", phonetic: "/ɪmˈpɔːrtənt/" },
  { en: "different", cn: "不同的", phonetic: "/ˈdɪfərənt/" },
  { en: "wonderful", cn: "精彩的", phonetic: "/ˈwʌndərfəl/" },
  { en: "dangerous", cn: "危险的", phonetic: "/ˈdeɪndʒərəs/" },
  { en: "necessary", cn: "必要的", phonetic: "/ˈnesəseri/" },
  { en: "possible", cn: "可能的", phonetic: "/ˈpɒsəbəl/" },
  { en: "creative", cn: "有创意的", phonetic: "/kriˈeɪtɪv/" },
  { en: "confident", cn: "自信的", phonetic: "/ˈkɒnfɪdənt/" },
  { en: "brilliant", cn: "辉煌的", phonetic: "/ˈbrɪliənt/" },
  { en: "ordinary", cn: "普通的", phonetic: "/ˈɔːrdɪneri/" },

  // ── 其他 ──
  { en: "calendar", cn: "日历", phonetic: "/ˈkælɪndər/" },
  { en: "magazine", cn: "杂志", phonetic: "/ˌmæɡəˈziːn/" },
  { en: "engineer", cn: "工程师", phonetic: "/ˌendʒɪˈnɪər/" },
  { en: "progress", cn: "进步", phonetic: "/ˈprɒɡres/" },
  { en: "character", cn: "角色/性格", phonetic: "/ˈkærɪktər/" },
  { en: "situation", cn: "情况", phonetic: "/ˌsɪtʃuˈeɪʃən/" },
  { en: "condition", cn: "条件", phonetic: "/kənˈdɪʃən/" },
  { en: "document", cn: "文件", phonetic: "/ˈdɒkjʊmənt/" },
  { en: "physical", cn: "身体的", phonetic: "/ˈfɪzɪkəl/" },
  { en: "pleasure", cn: "快乐", phonetic: "/ˈpleʒər/" },
];
