const questions = [
  { type: "reading", q: "食べる", hint: "选择读音", a: "たべる", options: ["たべる", "のむ", "かく", "みる"], tag: "N5" },
  { type: "reading", q: "水", hint: "选择读音", a: "みず", options: ["みず", "ひ", "やま", "かね"], tag: "N5" },
  { type: "meaning", q: "行く", hint: "选择意思 / いく", a: "去", options: ["去", "来", "回家", "休息"], tag: "N5" },
  { type: "grammar", q: "行く → て形", hint: "语法变形", a: "行って", options: ["行って", "行いて", "行くて", "行った"], tag: "grammar" },
  { type: "reading", q: "必要", hint: "选择读音", a: "ひつよう", options: ["ひつよう", "けいけん", "せつめい", "よやく"], tag: "N4" },
  { type: "meaning", q: "経験", hint: "选择意思 / けいけん", a: "经验", options: ["经验", "计划", "理由", "结果"], tag: "N4" },
  { type: "adverb", q: "突然", hint: "副词副本词", a: "とつぜん", options: ["とつぜん", "ゆっくり", "たぶん", "かなり"], tag: "adverb" },
  { type: "onomatope", q: "ドキドキ", hint: "拟声词副本", a: "心跳紧张", options: ["心跳紧张", "闪闪发光", "黏糊糊", "慢吞吞"], tag: "onomatope" },
  { type: "grammar", q: "食べる → 可能形", hint: "语法变形", a: "食べられる", options: ["食べられる", "食べさせる", "食べれば", "食べよう"], tag: "grammar" },
  { type: "reading", q: "認識", hint: "选择读音", a: "にんしき", options: ["にんしき", "ぶんせき", "かいぜん", "せいげん"], tag: "N2" },
  { type: "reading", q: "曖昧", hint: "选择读音", a: "あいまい", options: ["あいまい", "ふへん", "だきょう", "むじゅん"], tag: "N1" },
  { type: "reading", q: "矛盾", hint: "N1 读音", a: "むじゅん", options: ["むじゅん", "もうら", "けんちょ", "だきょう"], tag: "N1" },
  { type: "reading", q: "網羅", hint: "N1 读音", a: "もうら", options: ["もうら", "そがい", "いつだつ", "ちみつ"], tag: "N1" },
  { type: "reading", q: "緻密", hint: "N1 读音", a: "ちみつ", options: ["ちみつ", "けんちょ", "ふへん", "すいこう"], tag: "N1" },
  { type: "reading", q: "逸脱", hint: "N1 读音", a: "いつだつ", options: ["いつだつ", "そくしん", "むじゅん", "もうら"], tag: "N1" },
  { type: "reading", q: "遂行", hint: "N1 读音", a: "すいこう", options: ["すいこう", "だきょう", "ちみつ", "そがい"], tag: "N1" },
  { type: "reading", q: "顕著", hint: "N1 读音", a: "けんちょ", options: ["けんちょ", "あいまい", "ふへん", "がいねん"], tag: "N1" },
  { type: "meaning", q: "妥協", hint: "N1 意思 / だきょう", a: "妥协", options: ["妥协", "阻碍", "偏离", "执行"], tag: "N1" },
  { type: "meaning", q: "阻害", hint: "N1 意思 / そがい", a: "阻碍", options: ["阻碍", "促进", "网罗", "显著"], tag: "N1" },
  { type: "meaning", q: "普遍", hint: "N1 意思 / ふへん", a: "普遍", options: ["普遍", "暧昧", "矛盾", "缜密"], tag: "N1" },
  { type: "meaning", q: "概念", hint: "N1 意思 / がいねん", a: "概念", options: ["概念", "现象", "妥协", "制约"], tag: "N1" },
  { type: "grammar", q: "〜に足る", hint: "N1 语法含义", a: "值得……", options: ["值得……", "不但……而且", "刚一……就", "越发……"], tag: "N1" },
  { type: "grammar", q: "〜を余儀なくされる", hint: "N1 语法含义", a: "被迫……", options: ["被迫……", "即使……也", "正因为……", "与其……不如"], tag: "N1" },
  { type: "grammar", q: "〜に即して", hint: "N1 语法含义", a: "依据……", options: ["依据……", "尽管……", "趁着……", "反而……"], tag: "N1" },
  { type: "grammar", q: "〜べく", hint: "N1 语法含义", a: "为了……", options: ["为了……", "没有必要……", "恐怕……", "只有……"], tag: "N1" },
  { type: "grammar", q: "契約内容___、対応を決める。", hint: "N1 语法填空", a: "に即して", options: ["に即して", "に足る", "を余儀なくされ", "べく"], tag: "N1" },
  { type: "grammar", q: "信頼___人物とは言いがたい。", hint: "N1 语法填空", a: "に足る", options: ["に足る", "に即して", "べく", "を余儀なくされる"], tag: "N1" },
  { type: "grammar", q: "台風で計画変更___。", hint: "N1 语法填空", a: "を余儀なくされた", options: ["を余儀なくされた", "に足った", "に即した", "べくした"], tag: "N1" },
  { type: "grammar", q: "合格する___、毎日復習している。", hint: "N1 语法填空", a: "べく", options: ["べく", "に即して", "に足る", "を余儀なく"], tag: "N1" },
  { type: "meaning", q: "顕著な差", hint: "N1 搭配意思", a: "明显的差异", options: ["明显的差异", "暧昧的差异", "被迫的差异", "全面的差异"], tag: "N1" },
  { type: "meaning", q: "緻密な計画", hint: "N1 搭配意思", a: "缜密的计划", options: ["缜密的计划", "矛盾的计划", "普遍的计划", "妥协的计划"], tag: "N1" },
];

const vocabRows = [
  ["N5", "学校", "がっこう", "学校"], ["N5", "先生", "せんせい", "老师"], ["N5", "電車", "でんしゃ", "电车"], ["N5", "友達", "ともだち", "朋友"],
  ["N5", "買う", "かう", "买"], ["N5", "読む", "よむ", "读"], ["N5", "高い", "たかい", "高/贵"], ["N5", "安い", "やすい", "便宜"],
  ["N4", "説明", "せつめい", "说明"], ["N4", "準備", "じゅんび", "准备"], ["N4", "予約", "よやく", "预约"], ["N4", "連絡", "れんらく", "联系"],
  ["N4", "残念", "ざんねん", "遗憾"], ["N4", "季節", "きせつ", "季节"], ["N4", "比べる", "くらべる", "比较"], ["N4", "集める", "あつめる", "收集"],
  ["N3", "影響", "えいきょう", "影响"], ["N3", "確認", "かくにん", "确认"], ["N3", "実際", "じっさい", "实际上"], ["N3", "条件", "じょうけん", "条件"],
  ["N3", "努力", "どりょく", "努力"], ["N3", "判断", "はんだん", "判断"], ["N3", "関係", "かんけい", "关系"], ["N3", "突然", "とつぜん", "突然"],
  ["N2", "分析", "ぶんせき", "分析"], ["N2", "解決", "かいけつ", "解决"], ["N2", "維持", "いじ", "维持"], ["N2", "仮定", "かてい", "假定"],
  ["N2", "供給", "きょうきゅう", "供给"], ["N2", "需要", "じゅよう", "需求"], ["N2", "抽象", "ちゅうしょう", "抽象"], ["N2", "具体", "ぐたい", "具体"],
  ["N1", "概念", "がいねん", "概念"], ["N1", "妥協", "だきょう", "妥协"], ["N1", "促進", "そくしん", "促进"], ["N1", "阻害", "そがい", "阻碍"],
  ["N1", "普遍", "ふへん", "普遍"], ["N1", "顕著", "けんちょ", "显著"], ["N1", "曖昧", "あいまい", "暧昧"], ["N1", "遂行", "すいこう", "执行"],
];

function buildGeneratedQuestions() {
  const readings = vocabRows.map(([tag, word, kana, meaning], index) => ({
    type: "reading",
    q: word,
    hint: `${tag} 读音 / ${meaning}`,
    a: kana,
    options: optionSet(kana, vocabRows.map((row) => row[2]), index),
    tag,
  }));
  const meanings = vocabRows.map(([tag, word, kana, meaning], index) => ({
    type: "meaning",
    q: word,
    hint: `${tag} 意思 / ${kana}`,
    a: meaning,
    options: optionSet(meaning, vocabRows.map((row) => row[3]), index + 3),
    tag,
  }));
  return readings.concat(meanings);
}

function optionSet(answer, source, seed) {
  const unique = [...new Set(source.filter((item) => item !== answer))];
  const picks = [answer];
  for (let i = 0; picks.length < 4 && i < unique.length; i += 1) {
    picks.push(unique[(seed + i * 7) % unique.length]);
  }
  return picks
    .map((item, index) => ({ item, sort: (seed + index * 11) % 4 }))
    .sort((a, b) => a.sort - b.sort)
    .map((entry) => entry.item);
}

questions.push(...buildGeneratedQuestions());

const baseEquipment = [
  { id: "bronzeBlade", slot: "weapon", job: "warrior", name: "青銅かなブレード", rarity: "R", atk: 12, magic: 0, hp: 0, effect: "战士基础剑，稳定切入" },
  { id: "rubyKatana", slot: "weapon", job: "assassin", name: "紅蓮ルビー短刀", rarity: "SR", atk: 22, magic: 0, hp: 0, effect: "刺客武器，快速答题爆发" },
  { id: "moonGrammar", slot: "weapon", job: "mage", name: "月読语法法杖", rarity: "SSR", atk: 8, magic: 34, hp: 0, effect: "法师武器，语法题魔法爆发" },
  { id: "windBow", slot: "weapon", job: "archer", name: "疾風かな弓", rarity: "SR", atk: 18, magic: 4, hp: 0, effect: "弓箭手武器，时间奖励更宽" },
  { id: "kanaHelm", slot: "armor", name: "假名星冠", rarity: "R", atk: 0, hp: 28, effect: "提高容错血量" },
  { id: "onomatopeCloak", slot: "armor", name: "オノマトペ幻彩斗篷", rarity: "SR", atk: 4, hp: 44, effect: "拟声词副本掉落" },
  { id: "bossAegis", slot: "armor", name: "魔王文法铠", rarity: "SSR", atk: 8, hp: 80, effect: "Boss 稀有掉落" },
  { id: "adverbRing", slot: "trinket", name: "副词疾风戒", rarity: "SR", atk: 8, hp: 12, effect: "缩短答题奖励阈值" },
  { id: "reviewCharm", slot: "trinket", name: "错题复习护符", rarity: "R", atk: 2, hp: 18, effect: "适合复习流" },
  { id: "verbTowerSpear", slot: "weapon", job: "warrior", name: "活用塔龙枪", rarity: "SR", atk: 24, magic: 6, hp: 8, effect: "语法塔掉落，打变形怪更稳" },
  { id: "syntaxMeteor", slot: "weapon", job: "mage", name: "統語メテオ法典", rarity: "SSR", atk: 6, magic: 46, hp: 0, effect: "法师终局武器，语法题爆裂" },
  { id: "moraLongbow", slot: "weapon", job: "archer", name: "拍音银月长弓", rarity: "SSR", atk: 30, magic: 8, hp: 0, effect: "读音速答专用，克制飞行怪" },
  { id: "shadowKana", slot: "weapon", job: "assassin", name: "影かな双刃", rarity: "SSR", atk: 36, magic: 0, hp: -8, effect: "刺客高暴击，容错降低" },
  { id: "rubyArmor", slot: "armor", name: "紅玉反復铠", rarity: "SR", atk: 4, hp: 62, effect: "连续复习越打越稳" },
  { id: "sageRobe", slot: "armor", name: "賢者の薄明ローブ", rarity: "SSR", atk: 0, magic: 14, hp: 48, effect: "法师高阶护甲" },
  { id: "bossCrown", slot: "trinket", name: "塔王荣誉冠", rarity: "SSR", atk: 12, magic: 12, hp: 36, effect: "Boss 连胜纪念品" },
  { id: "mimicBell", slot: "trinket", name: "宝箱怪铃铛", rarity: "R", atk: 5, magic: 3, hp: 10, effect: "让宝箱路线更有收益" },
];

const classes = {
  warrior: { name: "战士", icon: "剣", atk: 1.08, magic: 0.8, defense: 0.72, speed: 1, crit: 0.04, desc: "防御高，稳定，适合硬抗 Boss。" },
  archer: { name: "弓箭手", icon: "弓", atk: 1, magic: 0.95, defense: 0.95, speed: 1.35, crit: 0.1, desc: "时间奖励宽，适合读音速答。" },
  mage: { name: "法师", icon: "杖", atk: 0.78, magic: 1.45, defense: 1.25, speed: 1, crit: 0.06, desc: "魔法伤害高，防御低，克制物理怪。" },
  assassin: { name: "刺客", icon: "刃", atk: 1.15, magic: 0.9, defense: 1.08, speed: 1.55, crit: 0.22, desc: "暴击高，快答收益最大，容错较低。" },
};

const roomIcons = { start: "S", monster: "M", chest: "C", event: "?", miniboss: "mB", dungeon: "D", boss: "B" };

const monsterCatalog = [
  { id: "kanaSlime", name: "假名史莱姆", room: "monster", tags: ["reading"], hp: 0, atk: 0, armor: "soft", weakness: "physical", className: "monster-slime" },
  { id: "particleGhost", name: "助词幽灵", room: "monster", tags: ["grammar"], hp: 8, atk: 2, armor: "ethereal", weakness: "magic", className: "monster-ghost" },
  { id: "rootMushroom", name: "词根蘑菇", room: "monster", tags: ["meaning"], hp: 5, atk: 1, armor: "soft", weakness: "physical", className: "monster-mushroom" },
  { id: "kanaBat", name: "假名蝙蝠", room: "monster", tags: ["reading"], hp: -4, atk: 4, armor: "flying", weakness: "ranged", className: "monster-bat" },
  { id: "kanjiGolem", name: "漢字石像兵", room: "monster", tags: ["reading"], hp: 16, atk: 4, armor: "plate", weakness: "magic", className: "monster-golem" },
  { id: "meaningMimic", name: "语义宝箱怪", room: "monster", tags: ["meaning"], hp: 12, atk: 5, armor: "soft", weakness: "physical", className: "monster-mimic" },
  { id: "keigoMask", name: "敬语假面", room: "monster", tags: ["grammar"], hp: 18, atk: 5, armor: "ethereal", weakness: "magic", className: "monster-mask" },
  { id: "adverbNinja", name: "副词疾风忍者", room: "dungeon", tags: ["adverb"], hp: 12, atk: 4, armor: "agile", weakness: "ranged", className: "monster-ninja" },
  { id: "dokidokiHeart", name: "ドキドキ心脏", room: "dungeon", tags: ["onomatope"], hp: 10, atk: 3, armor: "soft", weakness: "magic", className: "monster-heart" },
  { id: "onomatopeDrum", name: "ざわざわ太鼓", room: "dungeon", tags: ["onomatope"], hp: 18, atk: 5, armor: "soft", weakness: "ranged", className: "monster-drum" },
  { id: "adverbCrow", name: "副词乌鸦术士", room: "dungeon", tags: ["adverb"], hp: 20, atk: 6, armor: "flying", weakness: "ranged", className: "monster-crow" },
  { id: "grammarKnight", name: "变形语法骑士", room: "miniboss", tags: ["grammar"], hp: 22, atk: 5, armor: "plate", weakness: "magic", className: "monster-knight" },
  { id: "readingHydra", name: "读音双头蛇", room: "miniboss", tags: ["reading"], hp: 30, atk: 6, armor: "scale", weakness: "ranged", className: "monster-hydra" },
  { id: "mirrorShade", name: "语义镜像怪", room: "miniboss", tags: ["meaning"], hp: 26, atk: 5, armor: "ethereal", weakness: "magic", className: "monster-mirror" },
  { id: "reviewOni", name: "错题赤鬼", room: "miniboss", tags: ["reading", "grammar"], hp: 34, atk: 7, armor: "demon", weakness: "physical", className: "monster-oni" },
  { id: "n5King", name: "N5 平原王", room: "boss", tags: ["reading"], hp: 50, atk: 8, armor: "plate", weakness: "physical", className: "monster-king" },
  { id: "machineJudge", name: "N2 机械判官", room: "boss", tags: ["grammar"], hp: 58, atk: 10, armor: "machine", weakness: "magic", className: "monster-machine" },
  { id: "grammarDemon", name: "N1 文法魔王", room: "boss", tags: ["grammar"], hp: 70, atk: 12, armor: "demon", weakness: "magic", className: "monster-demon" },
  { id: "towerSeraph", name: "N1 塔顶审判天使", room: "boss", tags: ["N1", "grammar"], hp: 78, atk: 13, armor: "ethereal", weakness: "ranged", className: "monster-seraph" },
];

const state = {
  floor: 1,
  level: 1,
  exp: 0,
  current: 0,
  unlocked: [0, 1, 5],
  cleared: [],
  rooms: [],
  mode: "explore",
  classId: "warrior",
  hero: { hp: 120, maxHp: 120, stamina: 12, maxStamina: 12, potions: 3, rations: 2, bombs: 1, focus: 1 },
  keyFragments: 0,
  enemy: null,
  question: null,
  questionStartedAt: 0,
  locked: false,
  owned: ["bronzeBlade", "kanaHelm", "reviewCharm"],
  seenMonsters: [],
  equipped: { weapon: "bronzeBlade", armor: "kanaHelm", trinket: "reviewCharm" },
  log: [],
  mistakes: [],
  history: [],
  reviewQueue: [],
  aiProfile: {
    weakType: "reading",
    weakTag: "N5",
    slowType: "reading",
    dangerWords: [],
    nextTheme: "读音基础",
    report: "AI 导演正在观察你的第一轮爬塔。",
    bossLine: "我会从你的弱点里诞生。",
  },
  music: "off",
};

const els = {
  floorLabel: document.querySelector("#floorLabel"),
  towerMap: document.querySelector("#towerMap"),
  musicBtn: document.querySelector("#musicBtn"),
  newRunBtn: document.querySelector("#newRunBtn"),
  scene: document.querySelector("#scene"),
  scenePop: document.querySelector("#scenePop"),
  heroSprite: document.querySelector("#heroSprite"),
  enemySprite: document.querySelector("#enemySprite"),
  heroName: document.querySelector("#heroName"),
  heroHpText: document.querySelector("#heroHpText"),
  heroHpBar: document.querySelector("#heroHpBar"),
  enemyName: document.querySelector("#enemyName"),
  enemyHpText: document.querySelector("#enemyHpText"),
  enemyHpBar: document.querySelector("#enemyHpBar"),
  roomType: document.querySelector("#roomType"),
  timerText: document.querySelector("#timerText"),
  questionHint: document.querySelector("#questionHint"),
  questionText: document.querySelector("#questionText"),
  choices: document.querySelector("#choices"),
  log: document.querySelector("#log"),
  stats: document.querySelector("#stats"),
  classPanel: document.querySelector("#classPanel"),
  levelText: document.querySelector("#levelText"),
  powerText: document.querySelector("#powerText"),
  equipment: document.querySelector("#equipment"),
  bagText: document.querySelector("#bagText"),
  bag: document.querySelector("#bag"),
  aiMood: document.querySelector("#aiMood"),
  aiReport: document.querySelector("#aiReport"),
  bestiaryCount: document.querySelector("#bestiaryCount"),
  bestiary: document.querySelector("#bestiary"),
  mistakeCount: document.querySelector("#mistakeCount"),
  review: document.querySelector("#review"),
};

const audio = { ctx: null, timer: null, step: 0 };

function generateRooms() {
  const template = aiRoomTemplate();
  state.rooms = template.map(([type, links, role], index) => ({ id: index, type, links, role, cleared: index === 0 }));
  state.current = 0;
  state.unlocked = [0, 1, 2];
  state.cleared = [0];
}

function aiRoomTemplate() {
  const profile = analyzePlayer();
  const weakRoom = profile.weakType === "grammar" ? "miniboss" : profile.weakType === "adverb" || profile.weakType === "onomatope" ? "dungeon" : "monster";
  const supportRoom = profile.slowType === "grammar" ? "event" : "chest";
  return [
    ["start", [1, 2], "main"],
    [weakRoom, [3, 4], "main"],
    ["chest", [5], "side"],
    ["monster", [6, 8], "main"],
    ["dungeon", [7], "side"],
    [supportRoom, [7], "side"],
    [profile.weakTag === "N1" ? "miniboss" : "monster", [10, 9], "main"],
    ["monster", [10], "merge"],
    ["chest", [10], "side"],
    ["dungeon", [13], "side"],
    [weakRoom, [13, 11, 12], "main"],
    ["miniboss", [13], "side"],
    ["event", [13], "side"],
    [profile.slowType === "reading" ? "monster" : "dungeon", [14], "main"],
    ["boss", [], "boss"],
  ];
}

function roomInfo(type, role = "main") {
  const info = {
    start: ["起点", "无消耗。整理路线，准备爬塔。"],
    monster: ["普通怪", "推进主线，给 EXP 和钥匙碎片。"],
    chest: ["宝箱", "消耗钥匙碎片或机关题，换装备/补给。"],
    event: ["事件", "可能恢复，也可能触发意外战斗。"],
    dungeon: ["副本", "高消耗，高主题掉落，偏副词/拟声词/弱点题。"],
    miniboss: ["小 Boss", "高风险，高掉落，适合想贪装备时挑战。"],
    boss: ["楼层 Boss", "必须击破才能进入下一层。"],
  }[type];
  return {
    title: info[0],
    desc: `${role === "side" ? "支线：" : role === "main" ? "主线：" : ""}${info[1]}`,
  };
}

function roomLinks(id) {
  return state.rooms[id]?.links || [];
}

function isAvailableRoom(id) {
  if (!state.unlocked.includes(id)) return false;
  if (state.cleared.includes(id)) return true;
  return roomLinks(state.current).includes(id) || roomLinks(id).includes(state.current);
}

function enterRoom(id) {
  if (!isAvailableRoom(id)) {
    writeLog("不能直接跳到那里。只能沿当前房间连线前进，或回到已清理房间。");
    return;
  }
  state.current = id;
  const room = state.rooms[id];
  if (state.cleared.includes(id) || room.type === "start") {
    unlockNext(id);
    writeLog("房间已清理，可以继续前进。");
    render();
    return;
  }
  if (!spendStamina(roomCost(room.type))) {
    render();
    return;
  }
  if (room.type === "chest") openChest(false);
  if (room.type === "event") randomEvent();
  if (["monster", "miniboss", "dungeon", "boss"].includes(room.type)) startBattle(room.type);
  render();
}

function roomCost(type) {
  return { monster: 2, dungeon: 3, miniboss: 4, boss: 5, chest: 1, event: 1 }[type] || 1;
}

function spendStamina(cost) {
  if (state.hero.stamina < cost) {
    writeLog(`行动力不足，需要 ${cost} 点。使用干粮或寻找事件房恢复。`);
    return false;
  }
  state.hero.stamina -= cost;
  writeLog(`消耗 ${cost} 行动力。`);
  return true;
}

function startBattle(type) {
  const hpByType = { monster: 32, dungeon: 42, miniboss: 80, boss: 150 };
  const monster = pickMonster(type);
  state.mode = "battle";
  state.enemy = {
    type,
    monsterId: monster.id,
    visual: monster.className,
    name: monster.name,
    maxHp: hpByType[type] + state.floor * 8 + monster.hp,
    hp: hpByType[type] + state.floor * 8 + monster.hp,
    atk: (type === "boss" ? 20 : type === "miniboss" ? 14 : 9) + monster.atk,
    timeLimit: type === "boss" ? 5.2 : type === "miniboss" ? 6.2 : 8,
  };
  if (!state.seenMonsters.includes(monster.id)) {
    state.seenMonsters.push(monster.id);
  }
  setMusic(type === "boss" ? "boss" : "battle");
  nextQuestion();
  if (type === "boss") {
    writeLog(state.aiProfile.bossLine);
  }
  pop(type === "boss" ? "BOSS" : "BATTLE");
}

function pickMonster(type) {
  const room = type === "dungeon" ? "dungeon" : type === "boss" ? "boss" : type === "miniboss" ? "miniboss" : "monster";
  const candidates = monsterCatalog.filter((monster) => monster.room === room);
  const index = (state.floor + state.current + state.level + state.log.length) % candidates.length;
  return candidates[index] || monsterCatalog[0];
}

function nextQuestion() {
  const room = state.rooms[state.current];
  const pool = questionPoolForRoom(room.type);
  const reviewQuestion = dueReviewQuestion();
  state.question = reviewQuestion || pool[(state.floor + state.current + state.log.length) % pool.length];
  state.questionStartedAt = performance.now();
  state.locked = false;
}

function dueReviewQuestion() {
  const due = state.reviewQueue
    .filter((item) => item.dueStep <= state.history.length)
    .sort((a, b) => b.misses - a.misses || a.dueStep - b.dueStep)[0];
  if (!due) return null;
  const found = questions.find((q) => questionId(q) === due.id) || questions.find((q) => q.q === due.q && q.a === due.answer);
  if (!found) return null;
  return { ...found, hint: `AI 复习追击 · ${found.hint}` };
}

function questionPoolForRoom(roomType) {
  const profile = state.aiProfile || analyzePlayer();
  if (roomType === "dungeon") {
    const dungeonPool = questions.filter((q) => q.tag === "adverb" || q.tag === "onomatope" || q.type === profile.weakType);
    return dungeonPool.length ? dungeonPool : questions;
  }

  if (roomType === "boss" || roomType === "miniboss" || state.floor >= 3) {
    const bossPool = questions.filter((q) => q.tag === "N1" || q.type === "grammar" || q.tag === profile.weakTag || q.type === profile.weakType);
    return bossPool.length ? bossPool : questions;
  }

  const hardBase = questions.filter((q) => q.tag === "N1" || q.type === "grammar" || q.type === profile.weakType || q.tag === profile.weakTag);
  return hardBase.length >= 6 ? hardBase : questions;
}

function answer(choice, button) {
  if (state.locked || !["battle", "lock"].includes(state.mode)) return;
  state.locked = true;
  const seconds = (performance.now() - state.questionStartedAt) / 1000;
  const correct = choice === state.question.a;
  recordAnswer(choice, correct, seconds);
  button.classList.add(correct ? "correct" : "wrong");
  if (state.mode === "lock") {
    if (correct) {
      writeLog("机关题解除，宝箱打开。");
      openChest(true);
    } else {
      state.hero.hp = Math.max(1, state.hero.hp - 12);
      state.mistakes.push({ q: state.question.q, answer: state.question.a, picked: choice, type: "lock" });
      writeLog("机关失败，受到 12 伤害。宝箱仍然锁着。");
      state.mode = "explore";
      save();
    }
    setTimeout(render, 450);
    return;
  }
  if (correct) {
    const damage = calcDamage(seconds, state.question.type);
    state.enemy.hp = Math.max(0, state.enemy.hp - damage);
    animateHit("enemy");
    writeLog(`命中！${seconds.toFixed(1)} 秒，造成 ${damage} 伤害。`);
    if (state.enemy.hp === 0) {
      setTimeout(winBattle, 450);
    } else {
      setTimeout(nextQuestionAndRender, 500);
    }
  } else {
    const loss = Math.round((state.enemy.atk + Math.max(0, seconds - state.enemy.timeLimit) * 3) * classes[state.classId].defense);
    const staminaLoss = seconds > state.enemy.timeLimit ? 2 : 1;
    state.hero.stamina = Math.max(0, state.hero.stamina - staminaLoss);
    state.hero.hp = Math.max(0, state.hero.hp - loss);
    state.mistakes.push({ q: state.question.q, answer: state.question.a, picked: choice, type: state.question.type });
    animateHit("hero");
    writeLog(`失误！受到 ${loss} 伤害，并损失 ${staminaLoss} 行动力。错题已加入今日总结。`);
    if (state.hero.hp === 0) {
      setTimeout(loseBattle, 450);
    } else {
      setTimeout(nextQuestionAndRender, 500);
    }
  }
  save();
  render();
}

function calcDamage(seconds, type) {
  const job = classes[state.classId];
  const physical = totalAtk() * job.atk;
  const magical = totalMagic() * job.magic;
  const style = state.classId === "mage" ? "magic" : state.classId === "archer" ? "ranged" : "physical";
  const classPower = state.classId === "mage" ? magical : physical;
  const speedLimit = 3 * job.speed;
  const speed = seconds <= speedLimit ? 1.45 : seconds <= speedLimit + 2 ? 1.15 : 0.9;
  const weakness = state.enemy?.weakness === style ? 1.25 : 1;
  const resistance = resistanceMultiplier(state.enemy?.armor, style);
  const crit = ((state.current + state.floor + state.log.length) % 100) / 100 < job.crit ? 1.6 : 1;
  const grammarBoost = equipped("moonGrammar") && type === "grammar" ? 1.35 : 1;
  return Math.round(classPower * speed * weakness * resistance * crit * grammarBoost);
}

function recordAnswer(choice, correct, seconds) {
  if (!state.question) return;
  state.history.push({
    q: state.question.q,
    answer: state.question.a,
    picked: choice,
    type: state.question.type,
    tag: state.question.tag,
    correct,
    seconds: Number(seconds.toFixed(2)),
    floor: state.floor,
    at: Date.now(),
  });
  state.history = state.history.slice(-120);
  updateReviewQueue(state.question, choice, correct, seconds);
  state.aiProfile = analyzePlayer();
}

function updateReviewQueue(question, choice, correct, seconds) {
  state.reviewQueue ||= [];
  const id = questionId(question);
  const existing = state.reviewQueue.find((item) => item.id === id);
  if (correct) {
    if (!existing) return;
    existing.streak = (existing.streak || 0) + 1;
    existing.lastSeconds = Number(seconds.toFixed(2));
    if (existing.streak >= 2 && seconds <= 5.5) {
      state.reviewQueue = state.reviewQueue.filter((item) => item.id !== id);
      return;
    }
    existing.dueStep = state.history.length + (existing.streak >= 1 ? 5 : 3);
    return;
  }

  const nextDue = state.history.length + 2;
  if (existing) {
    existing.misses += 1;
    existing.streak = 0;
    existing.picked = choice;
    existing.dueStep = nextDue;
    return;
  }

  state.reviewQueue.unshift({
    id,
    q: question.q,
    answer: question.a,
    type: question.type,
    tag: question.tag,
    picked: choice,
    misses: 1,
    streak: 0,
    dueStep: nextDue,
  });
  state.reviewQueue = state.reviewQueue.slice(0, 35);
}

function questionId(question) {
  return `${question.type}|${question.q}|${question.a}`;
}

function analyzePlayer() {
  const recent = state.history.slice(-40);
  if (!recent.length) {
    return state.aiProfile;
  }

  const grouped = {};
  recent.forEach((item) => {
    const key = item.type;
    grouped[key] ||= { total: 0, wrong: 0, time: 0 };
    grouped[key].total += 1;
    grouped[key].wrong += item.correct ? 0 : 1;
    grouped[key].time += item.seconds;
  });
  const rankedTypes = Object.entries(grouped)
    .map(([type, data]) => ({ type, score: data.wrong * 2 + data.time / data.total, avg: data.time / data.total }))
    .sort((a, b) => b.score - a.score);

  const tagScores = {};
  recent.forEach((item) => {
    tagScores[item.tag] ||= 0;
    tagScores[item.tag] += item.correct ? 0.5 : 3;
    tagScores[item.tag] += item.seconds > 5 ? 1 : 0;
  });
  const weakTag = Object.entries(tagScores).sort((a, b) => b[1] - a[1])[0]?.[0] || "N5";
  const dangerWords = recent.filter((item) => !item.correct).slice(-5).map((item) => item.q);
  const weakType = rankedTypes[0]?.type || "reading";
  const slowType = [...rankedTypes].sort((a, b) => b.avg - a.avg)[0]?.type || weakType;
  const nextTheme = themeFor(weakType, weakTag);
  const dangerText = dangerWords.length ? dangerWords.join(" / ") : "暂无明显错题";

  return {
    weakType,
    slowType,
    weakTag,
    dangerWords,
    nextTheme,
    report: `AI 战报：你的地下城正在向「${nextTheme}」偏移。最危险题型是 ${labelForType(weakType)}，最慢题型是 ${labelForType(slowType)}。危险词：${dangerText}。`,
    bossLine: `Boss 低语：我会带着「${dangerText}」在塔顶等你。`,
  };
}

function labelForType(type) {
  return { reading: "读音", meaning: "意思", grammar: "语法", adverb: "副词", onomatope: "拟声词", lock: "机关" }[type] || type;
}

function themeFor(type, tag) {
  if (type === "grammar") return `${tag} 语法审判`;
  if (type === "adverb") return "副词疾风回廊";
  if (type === "onomatope") return "拟声词感官迷宫";
  if (type === "meaning") return `${tag} 语义镜像层`;
  return `${tag} 读音回廊`;
}

function resistanceMultiplier(armor, style) {
  if (armor === "plate" && style === "physical") return 0.78;
  if (armor === "ethereal" && style === "physical") return 0.68;
  if (armor === "flying" && style !== "ranged") return 0.82;
  if (armor === "machine" && style === "magic") return 1.18;
  return 1;
}

function winBattle() {
  const room = state.rooms[state.current];
  const exp = room.type === "boss" ? 80 : room.type === "miniboss" ? 42 : 22;
  state.exp += exp;
  if (room.type === "monster" || room.type === "dungeon") {
    state.keyFragments += 1;
  }
  if (state.exp >= state.level * 80) {
    state.exp = 0;
    state.level += 1;
    state.hero.maxHp += 18;
    state.hero.hp = state.hero.maxHp;
    state.hero.maxStamina += 1;
    state.hero.stamina = state.hero.maxStamina;
    pop("LEVEL UP");
  }
  clearRoom(state.current);
  const drop = rollDrop(room.type);
  writeLog(`${state.enemy.name} 击破，获得 ${exp} EXP。${drop ? `掉落 ${drop.rarity} ${drop.name}。` : ""}`);
  state.enemy = null;
  state.mode = "explore";
  setMusic("field");
  save();
  render();
  if (room.type === "boss") {
    setTimeout(advanceFloor, 800);
  }
}

function loseBattle() {
  writeLog("你倒下了。消耗一次复苏，回到当前楼层入口。");
  state.hero.hp = Math.ceil(state.hero.maxHp * 0.65);
  state.current = 0;
  state.enemy = null;
  state.mode = "explore";
  setMusic("field");
  render();
}

function clearRoom(id) {
  if (!state.cleared.includes(id)) state.cleared.push(id);
  state.rooms[id].cleared = true;
  unlockNext(id);
}

function unlockNext(id) {
  roomLinks(id).forEach((next) => {
    if (!state.unlocked.includes(next)) state.unlocked.push(next);
  });
}

function openChest(fromDrop) {
  if (!fromDrop && state.keyFragments < 2) {
    startLockPuzzle();
    return;
  }
  if (!fromDrop) {
    state.keyFragments -= 2;
  }
  const item = rollDrop(fromDrop ? "monster" : "chest");
  clearRoom(state.current);
  writeLog(item ? `宝箱开启，获得 ${item.rarity} ${item.name}。` : "宝箱里是药水和金币。");
  state.hero.potions += 1;
  save();
}

function startLockPuzzle() {
  state.mode = "lock";
  state.question = questions.find((q) => q.type === "reading") || questions[0];
  state.questionStartedAt = performance.now();
  state.locked = false;
  writeLog("钥匙碎片不足。答对机关题也可以开宝箱。");
}

function advanceFloor() {
  state.floor += 1;
  state.aiProfile = analyzePlayer();
  state.current = 0;
  state.mode = "explore";
  state.enemy = null;
  state.question = null;
  state.hero.hp = Math.min(state.hero.maxHp, state.hero.hp + 40);
  generateRooms();
  writeLog(`进入 Floor ${state.floor}。AI 导演主题：${state.aiProfile.nextTheme}。`);
  save();
  render();
}

function randomEvent() {
  const event = (state.floor + state.current) % 3;
  if (event === 0) {
    state.hero.hp = Math.min(state.hero.maxHp, state.hero.hp + 28);
    state.hero.stamina = Math.min(state.hero.maxStamina, state.hero.stamina + 4);
    writeLog("遇到温泉事件，恢复 28 HP 和 4 行动力。");
  } else if (event === 1) {
    state.hero.bombs += 1;
    state.hero.rations += 1;
    writeLog("获得爆裂符和干粮。");
  } else {
    startBattle("miniboss");
    return;
  }
  clearRoom(state.current);
  save();
}

function rollDrop(type) {
  const unowned = baseEquipment.filter((item) => !state.owned.includes(item.id));
  if (!unowned.length) return null;
  const guaranteed = type === "boss" || type === "miniboss" || type === "chest";
  if (!guaranteed && (state.current + state.floor + state.level) % 3 !== 0) return null;
  const priority = type === "boss" ? ["SSR", "SR", "R"] : type === "dungeon" ? ["SR", "R", "SSR"] : ["R", "SR", "SSR"];
  const item = priority.flatMap((r) => unowned.filter((entry) => entry.rarity === r))[0] || unowned[0];
  state.owned.push(item.id);
  return item;
}

function useAction(action) {
  if (action === "potion") {
    if (state.hero.potions <= 0) return writeLog("药水不足。");
    state.hero.potions -= 1;
    state.hero.hp = Math.min(state.hero.maxHp, state.hero.hp + 42);
    writeLog("使用药水，恢复 42 HP。");
  }
  if (action === "ration") {
    if (state.hero.rations <= 0) return writeLog("干粮不足。");
    state.hero.rations -= 1;
    state.hero.stamina = Math.min(state.hero.maxStamina, state.hero.stamina + 5);
    writeLog("吃下干粮，恢复 5 行动力。");
  }
  if (action === "focus") {
    if (state.hero.focus <= 0 || state.mode !== "battle") return writeLog("专注不足或当前不能使用。");
    state.hero.focus -= 1;
    state.questionStartedAt += 2500;
    writeLog("进入专注，本题时间压力降低。");
  }
  if (action === "bomb") {
    if (state.hero.bombs <= 0 || state.mode !== "battle") return writeLog("爆裂符不足或当前不能使用。");
    state.hero.bombs -= 1;
    state.enemy.hp = Math.max(0, state.enemy.hp - 24);
    writeLog("爆裂符命中，造成 24 固定伤害。");
    if (state.enemy.hp === 0) setTimeout(winBattle, 300);
  }
  save();
  render();
}

function equip(id) {
  const item = baseEquipment.find((entry) => entry.id === id);
  if (!item || !state.owned.includes(id)) return;
  state.equipped[item.slot] = id;
  state.hero.maxHp = 120 + (state.level - 1) * 18 + totalHpBonus();
  state.hero.hp = Math.min(state.hero.hp, state.hero.maxHp);
  writeLog(`装备 ${item.name}。`);
  save();
  render();
}

function changeClass(id) {
  if (!classes[id]) return;
  state.classId = id;
  writeLog(`转职为${classes[id].name}。${classes[id].desc}`);
  save();
  render();
}

function totalAtk() {
  return 10 + state.level * 2 + equippedItems().reduce((sum, item) => sum + item.atk, 0);
}
function totalMagic() {
  return 8 + state.level * 3 + equippedItems().reduce((sum, item) => sum + (item.magic || 0), 0);
}
function totalHpBonus() {
  return equippedItems().reduce((sum, item) => sum + item.hp, 0);
}
function equippedItems() {
  return Object.values(state.equipped).map((id) => baseEquipment.find((item) => item.id === id)).filter(Boolean);
}
function equipped(id) {
  return Object.values(state.equipped).includes(id);
}

function render() {
  renderMap();
  renderBattle();
  renderSide();
}

function renderMap() {
  els.floorLabel.textContent = `Floor ${state.floor}`;
  els.towerMap.innerHTML = "";
  state.rooms.forEach((room) => {
    const btn = document.createElement("button");
    btn.className = "room";
    const info = roomInfo(room.type, room.role);
    btn.innerHTML = `<strong>${roomIcons[room.type]}</strong><small>${roomCost(room.type)}</small>`;
    btn.title = `${info.title}｜${info.desc}｜消耗 ${roomCost(room.type)} 行动力`;
    if (state.unlocked.includes(room.id)) btn.classList.add("visible");
    if (state.cleared.includes(room.id)) btn.classList.add("clear");
    if (state.current === room.id) btn.classList.add("current");
    if (isAvailableRoom(room.id) && !state.cleared.includes(room.id) && room.id !== state.current) btn.classList.add("available");
    if (room.type === "boss") btn.classList.add("boss");
    if (room.role === "side") btn.classList.add("side");
    if (room.role === "main") btn.classList.add("main");
    btn.disabled = !isAvailableRoom(room.id);
    btn.addEventListener("mouseenter", () => {
      if (isAvailableRoom(room.id) && !state.cleared.includes(room.id)) {
        els.log.textContent = `${info.title}: ${info.desc} 消耗 ${roomCost(room.type)} 行动力。`;
      }
    });
    btn.addEventListener("click", () => enterRoom(room.id));
    els.towerMap.append(btn);
  });
}

function renderBattle() {
  els.heroHpText.textContent = `${state.hero.hp}/${state.hero.maxHp}`;
  els.heroHpBar.style.width = `${(state.hero.hp / state.hero.maxHp) * 100}%`;
  els.enemyName.textContent = state.enemy?.name || "探索中";
  els.enemyHpText.textContent = state.enemy ? `${state.enemy.hp}/${state.enemy.maxHp}` : "-";
  els.enemyHpBar.style.width = state.enemy ? `${(state.enemy.hp / state.enemy.maxHp) * 100}%` : "0%";
  els.enemySprite.className = `enemy ${state.enemy?.visual || "monster-slime"} ${state.enemy?.type === "boss" || state.enemy?.type === "miniboss" ? "boss" : ""}`;
  els.roomType.textContent = state.mode === "battle" ? `${state.enemy.name} · 限时 ${state.enemy.timeLimit}s` : "探索模式";
  if (state.mode === "lock") {
    els.roomType.textContent = "宝箱机关 · 答对即可开箱";
  }
  els.questionHint.textContent = state.question?.hint || "题目会出现在这里";
  els.questionText.textContent = state.question?.q || "READY";
  els.choices.innerHTML = "";
  if ((state.mode === "battle" || state.mode === "lock") && state.question) {
    state.question.options.forEach((option, index) => {
      const btn = document.createElement("button");
      btn.textContent = `${index + 1}. ${option}`;
      btn.dataset.hotkey = String(index + 1);
      btn.disabled = state.locked;
      btn.addEventListener("click", () => answer(option, btn));
      els.choices.append(btn);
    });
  }
  els.log.textContent = state.log[0] || "选择相邻房间开始爬塔。";
  if (!state.log[0] && state.mode === "explore") {
    els.log.textContent = "绿色是主线推进，紫色是支线贪奖励。行动力有限，不必全清。";
  }
  document.querySelectorAll(".skillbar button").forEach((btn) => {
    btn.disabled = btn.dataset.action !== "potion" && state.mode !== "battle";
  });
}

function renderSide() {
  const job = classes[state.classId];
  els.levelText.textContent = `Lv.${state.level}`;
  els.powerText.textContent = `ATK ${totalAtk()} / MAG ${totalMagic()}`;
  els.classPanel.innerHTML = Object.entries(classes).map(([id, jobData]) => `
    <button class="class-card ${state.classId === id ? "active" : ""}" data-class="${id}">
      <strong>${jobData.icon} ${jobData.name}</strong>
      <span>${jobData.desc}</span>
    </button>
  `).join("");
  els.stats.innerHTML = [
    ["职业", job.name],
    ["EXP", `${state.exp}/${state.level * 80}`],
    ["物理", totalAtk()],
    ["魔法", totalMagic()],
    ["防御", `${Math.round((1 / job.defense) * 100)}%`],
    ["行动力", `${state.hero.stamina}/${state.hero.maxStamina}`],
    ["钥匙碎片", `${state.keyFragments}/2`],
    ["药水", state.hero.potions],
    ["干粮", state.hero.rations],
    ["专注", state.hero.focus],
    ["爆裂符", state.hero.bombs],
  ].map(([k, v]) => `<div class="stat-row"><span>${k}</span><strong>${v}</strong></div>`).join("");
  els.equipment.innerHTML = baseEquipment.filter((item) => state.owned.includes(item.id)).map((item) => `
    <button class="equip-card ${state.equipped[item.slot] === item.id ? "active" : ""}" data-equip="${item.id}">
      <span class="equip-icon"></span>
      <span>${item.name}<br><small class="rarity-${item.rarity}">${item.rarity} · ${item.job ? classes[item.job].name : "通用"} · ${item.effect}</small></span>
      <strong>${item.slot}</strong>
    </button>
  `).join("");
  els.bagText.textContent = state.hero.potions + state.hero.bombs + state.hero.focus;
  els.bag.innerHTML = [
    ["药水", state.hero.potions, "potion"],
    ["干粮", state.hero.rations, "ration"],
    ["专注", state.hero.focus, "focus"],
    ["爆裂符", state.hero.bombs, "bomb"],
  ].map(([name, count, action]) => `<div class="bag-row"><span>${name}</span><strong>${count}</strong><button data-action="${action}">使用</button></div>`).join("");
  renderAiReport();
  els.mistakeCount.textContent = `${state.mistakes.length}/${state.reviewQueue.length}`;
  els.bestiaryCount.textContent = `${state.seenMonsters.length}/${monsterCatalog.length}`;
  els.bestiary.innerHTML = monsterCatalog.map((monster) => {
    const seen = state.seenMonsters.includes(monster.id);
    return `<div class="bestiary-row ${seen ? "seen" : ""}">
      <span class="mini-mon ${monster.className}"></span>
      <span>${seen ? monster.name : "???"}<br><small>${monster.room} · ${monster.tags.join("/")}</small></span>
    </div>`;
  }).join("");
  const dueCount = state.reviewQueue.filter((item) => item.dueStep <= state.history.length).length;
  const reviewRows = state.reviewQueue.length ? state.reviewQueue : state.mistakes.slice(-10).reverse();
  els.review.innerHTML = reviewRows.length
    ? reviewRows.slice(0, 10).map((m) => {
      const waits = m.dueStep === undefined ? "" : m.dueStep <= state.history.length ? " · 下题可能追击" : ` · ${m.dueStep - state.history.length} 题后追击`;
      const missText = m.misses ? ` · miss x${m.misses}` : "";
      return `<div class="review-row">${m.q} → ${m.answer}<br><small>你选：${m.picked} · ${m.type}${missText}${waits}</small></div>`;
    }).join("") + (dueCount ? `<div class="review-row">AI 复习队列：${dueCount} 题已到期。</div>` : "")
    : `<div class="review-row">今天还没有错题。</div>`;
}

function renderAiReport() {
  const profile = state.aiProfile || analyzePlayer();
  els.aiMood.textContent = profile.nextTheme;
  els.aiReport.innerHTML = `
    <div class="ai-card">
      <strong>${profile.nextTheme}</strong>
      <span>${profile.report}</span>
      <em>${profile.bossLine}</em>
    </div>
  `;
}

function writeLog(message) {
  state.log.unshift(message);
  state.log = state.log.slice(0, 5);
}

function nextQuestionAndRender() {
  nextQuestion();
  render();
}

function animateHit(target) {
  const el = target === "enemy" ? els.enemySprite : els.heroSprite;
  el.classList.remove("hit", "attack");
  void el.offsetWidth;
  el.classList.add(target === "enemy" ? "hit" : "hit");
  if (target === "enemy") {
    els.heroSprite.classList.remove("attack");
    void els.heroSprite.offsetWidth;
    els.heroSprite.classList.add("attack");
  }
}

function pop(text) {
  els.scenePop.textContent = text;
  els.scenePop.classList.remove("show");
  void els.scenePop.offsetWidth;
  els.scenePop.classList.add("show");
}

function tick() {
  if (state.mode === "battle" && state.question) {
    const seconds = (performance.now() - state.questionStartedAt) / 1000;
    els.timerText.textContent = `${seconds.toFixed(1)}s`;
  } else {
    els.timerText.textContent = "0.0s";
  }
  requestAnimationFrame(tick);
}

function save() {
  localStorage.setItem("kotoba-tower-save", JSON.stringify({
    floor: state.floor, level: state.level, exp: state.exp, current: state.current,
    unlocked: state.unlocked, cleared: state.cleared, rooms: state.rooms,
    hero: state.hero, keyFragments: state.keyFragments, owned: state.owned, equipped: state.equipped, classId: state.classId, mistakes: state.mistakes, history: state.history, reviewQueue: state.reviewQueue, aiProfile: state.aiProfile, log: state.log, seenMonsters: state.seenMonsters,
  }));
}

function load() {
  const raw = localStorage.getItem("kotoba-tower-save");
  if (!raw) return false;
  try {
    Object.assign(state, JSON.parse(raw));
    state.classId ||= "warrior";
    state.hero.maxStamina ||= 12;
    state.hero.stamina ??= state.hero.maxStamina;
    state.hero.rations ??= 2;
    state.keyFragments ||= 0;
    state.history ||= [];
    state.reviewQueue ||= [];
    if (!state.aiProfile?.report) {
      state.aiProfile = analyzePlayer();
    }
    state.seenMonsters ||= [];
    if (!isValidRoomGraph()) {
      generateRooms();
      writeLog("AI 导演已重建当前层路线。");
      save();
    }
    repairProgression();
    state.mode = "explore";
    state.enemy = null;
    state.question = null;
    return true;
  } catch {
    return false;
  }
}

function isValidRoomGraph() {
  return (
    Array.isArray(state.rooms) &&
    state.rooms.length === 15 &&
    state.rooms.every((room) => room && Array.isArray(room.links)) &&
    state.rooms[0]?.links?.length > 0
  );
}

function repairProgression() {
  if (!state.rooms[state.current]) state.current = 0;
  if (!state.cleared.includes(0)) state.cleared.push(0);
  if (!state.unlocked.includes(0)) state.unlocked.push(0);

  state.cleared.forEach((id) => {
    if (state.rooms[id]) {
      state.rooms[id].cleared = true;
      roomLinks(id).forEach((next) => {
        if (!state.unlocked.includes(next)) state.unlocked.push(next);
      });
    }
  });

  const hasForwardMove = state.rooms.some((room) => isAvailableRoom(room.id) && !state.cleared.includes(room.id) && room.id !== state.current);
  if (hasForwardMove) return;

  const fallback = state.cleared.find((id) => roomLinks(id).some((next) => !state.cleared.includes(next)));
  state.current = fallback ?? 0;
  unlockNext(state.current);
  writeLog("已修复路线状态：回到可继续前进的房间。");
  save();
}

function newRun() {
  localStorage.removeItem("kotoba-tower-save");
  location.reload();
}

function setMusic(mode) {
  if (state.music === "off") return;
  state.music = mode;
  startMusic();
}

function toggleMusic() {
  if (state.music === "off") {
    state.music = "field";
    els.musicBtn.textContent = "BGM ON";
    startMusic();
  } else {
    state.music = "off";
    els.musicBtn.textContent = "BGM OFF";
    clearInterval(audio.timer);
  }
}

function startMusic() {
  const AudioContext = window.AudioContext || window.webkitAudioContext;
  audio.ctx ||= new AudioContext();
  clearInterval(audio.timer);
  audio.timer = setInterval(playStep, state.music === "boss" ? 120 : state.music === "battle" ? 145 : 190);
}

function playStep() {
  if (!audio.ctx || state.music === "off") return;
  const scales = {
    field: [392, 440, 494, 587, 494, 440],
    battle: [220, 330, 392, 440, 392, 330],
    boss: [196, 233, 294, 349, 294, 233],
  };
  const note = scales[state.music][audio.step % scales[state.music].length];
  const osc = audio.ctx.createOscillator();
  const gain = audio.ctx.createGain();
  osc.type = "square";
  osc.frequency.value = note;
  gain.gain.value = 0.025;
  osc.connect(gain);
  gain.connect(audio.ctx.destination);
  osc.start();
  osc.stop(audio.ctx.currentTime + 0.08);
  audio.step += 1;
}

document.addEventListener("click", (event) => {
  const classBtn = event.target.closest("[data-class]");
  if (classBtn) changeClass(classBtn.dataset.class);
  const equipBtn = event.target.closest("[data-equip]");
  if (equipBtn) equip(equipBtn.dataset.equip);
  const actionBtn = event.target.closest("[data-action]");
  if (actionBtn) useAction(actionBtn.dataset.action);
});
document.addEventListener("keydown", (event) => {
  const btn = els.choices.querySelector(`[data-hotkey="${event.key}"]`);
  if (btn) btn.click();
});
els.musicBtn.addEventListener("click", toggleMusic);
els.newRunBtn.addEventListener("click", newRun);

if (!load()) generateRooms();
state.hero.maxHp = 120 + (state.level - 1) * 18 + totalHpBonus();
state.hero.hp = Math.min(state.hero.hp, state.hero.maxHp);
render();
tick();
