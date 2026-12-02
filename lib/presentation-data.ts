export type SlideCategory = '封面' | '说课导览' | '课堂实施';

export type SlideLayoutKind =
  | 'cover'
  | 'unit-progression'
  | 'goals-learners'
  | 'hook-mystery'
  | 'task1-ai-socratic'
  | 'task2-csv-diagnosis'
  | 'task2-cleaning-steps'
  | 'task3-scale-conflict'
  | 'task3-dual-axis-guide'
  | 'task4-xiaozhang-chart'
  | 'task4-targeted-56'
  | 'task5-ethics-closing'
  | 'evaluation-rubric'
  | 'blackboard-design'
  | 'tiered-homework'
  | 'innovation-summary';

export interface DeckMetadata {
  competitionName: string;
  organizer: string;
  topic: string;
  textbookVersion: string;
  gradeTerm: string;
  unitTitle: string;
  lessonTitle: string;
  extendedTitle: string;
  duration: string;
  teacherName: string;
  teacherTitle: string;
  schoolName: string;
  region: string;
  uploadUrl: string;
  deadline: string;
}

export interface SlideBullet {
  label: string;
  detail: string;
}

export interface SlideData {
  id: string;
  index: number;
  kind: SlideLayoutKind;
  category: SlideCategory;
  durationTag: string;
  title: string;
  subtitle: string;
  kicker: string;
  teacherPrompt?: string;
  studentResponse?: string;
  bullets: SlideBullet[];
  calloutTitle?: string;
  calloutBody?: string;
  speakerNotes: string;
  rubricAlignment: string;
  isReviewSupplement?: boolean;
}

export interface XiaoZhangAttempt {
  attempt: number;
  rawOrder: number;
  timestamp: string;
  scoreText: string;
  score: number;
  durationSecText: string;
  durationSec: number;
  mode: '常规自测' | 'AI苏格拉底启发' | '只做错题巩固';
  note: string;
}

export interface DiagnosticTopicPoint {
  topic: string;
  shortLabel: string;
  accuracy: number;
  isWeakest?: boolean;
  cause: string;
}

export interface DirtyCsvRow {
  rawSeq: number;
  finishTime: string;
  studentAlias: string;
  scoreRaw: string;
  durationRaw: string;
  mode: string;
  cleanSeq: number;
  scoreNum: number;
  durationNum: number;
}

export const DEFAULT_DECK_METADATA: DeckMetadata = {
  competitionName: '新课程背景下教学创新案例征集（第一批）',
  organizer: '课程教材研究所 · 北京师范大学出版社（集团）有限公司（安徽省教科院转发）',
  topic: '专题三：任务驱动与项目式课堂的教学设计',
  textbookVersion: '《安徽省义务教育信息科技教学指南》',
  gradeTerm: '八年级上册',
  unitTitle: '第4单元《实现智能绿植养护——物联网数据使用》',
  lessonTitle: '4.3《监测绿植土壤湿度——物联网数据呈现》',
  extendedTitle: '用数据说话：基于伴随式数据的学习轨迹分析与可视化',
  duration: '1课时（40分钟）',
  teacherName: '刘家阳',
  teacherTitle: '中学一级教师',
  schoolName: '安徽省阜阳市颍上县耿棚中学',
  region: '安徽省阜阳市颍上县',
  uploadUrl: 'https://www.jsjyzy.com/cxal',
  deadline: '2026年12月31日',
};

export const XIAO_ZHANG_ATTEMPTS: XiaoZhangAttempt[] = [
  { attempt: 1, rawOrder: 16, timestamp: '09:12:08', scoreText: "'40", score: 40, durationSecText: "'285", durationSec: 285, mode: '常规自测', note: '初始读题谨慎，概念尚模糊，耗时最长' },
  { attempt: 2, rawOrder: 15, timestamp: '09:15:18', scoreText: "'50", score: 50, durationSecText: "'190", durationSec: 190, mode: '常规自测', note: '尝试修正部分选项，略有起色' },
  { attempt: 3, rawOrder: 14, timestamp: '09:17:38', scoreText: "'60", score: 60, durationSecText: "'140", durationSec: 140, mode: '常规自测', note: '进入及格线，但核心概念仍易混淆' },
  { attempt: 4, rawOrder: 13, timestamp: '09:19:28', scoreText: "'50", score: 50, durationSecText: "'110", durationSec: 110, mode: '常规自测', note: '连续受挫出现动摇，得分小幅回落' },
  { attempt: 5, rawOrder: 12, timestamp: '09:19:31', scoreText: "'20", score: 20, durationSecText: "'3", durationSec: 3, mode: '常规自测', note: '【低谷警示】情绪急躁，仅用3秒盲点提交，骤跌至20分' },
  { attempt: 6, rawOrder: 11, timestamp: '09:22:16', scoreText: "'50", score: 50, durationSecText: "'165", durationSec: 165, mode: 'AI苏格拉底启发', note: '教师引导后开启AI苏格拉底追问，放慢节奏重理逻辑' },
  { attempt: 7, rawOrder: 10, timestamp: '09:24:26', scoreText: "'70", score: 70, durationSecText: "'130", durationSec: 130, mode: 'AI苏格拉底启发', note: '厘清数据清洗与阶段边界，得分稳步攀升' },
  { attempt: 8, rawOrder: 9, timestamp: '09:26:01', scoreText: "'80", score: 80, durationSecText: "'95", durationSec: 95, mode: 'AI苏格拉底启发', note: '打通次坐标轴量纲思维，距满分仅一步之遥' },
  { attempt: 9, rawOrder: 8, timestamp: '09:27:19', scoreText: "'100", score: 100, durationSecText: "'78", durationSec: 78, mode: 'AI苏格拉底启发', note: '【波峰突破】彻底攻克难点，首次斩获100分满分！' },
  { attempt: 10, rawOrder: 7, timestamp: '09:27:55', scoreText: "'90", score: 90, durationSecText: "'36", durationSec: 36, mode: '只做错题巩固', note: '切换全题复测检验稳定性，1题细节微瑕' },
  { attempt: 11, rawOrder: 6, timestamp: '09:28:19', scoreText: "'100", score: 100, durationSecText: "'24", durationSec: 24, mode: '只做错题巩固', note: '启用“只做错题”精准复盘，迅速回归满分' },
  { attempt: 12, rawOrder: 5, timestamp: '09:28:37', scoreText: "'100", score: 100, durationSecText: "'18", durationSec: 18, mode: '只做错题巩固', note: '解题迁移加速，用时缩减至18秒' },
  { attempt: 13, rawOrder: 4, timestamp: '09:28:49', scoreText: "'100", score: 100, durationSecText: "'12", durationSec: 12, mode: '只做错题巩固', note: '知识结构化内化，稳定保持满分' },
  { attempt: 14, rawOrder: 3, timestamp: '09:28:58', scoreText: "'100", score: 100, durationSecText: "'9", durationSec: 9, mode: '只做错题巩固', note: '高阶概念提取熟练，9秒精准完成' },
  { attempt: 15, rawOrder: 2, timestamp: '09:29:04', scoreText: "'100", score: 100, durationSecText: "'6", durationSec: 6, mode: '只做错题巩固', note: '形成稳固肌肉与思维记忆，6秒满分' },
  { attempt: 16, rawOrder: 1, timestamp: '09:29:08', scoreText: "'100", score: 100, durationSecText: "'4", durationSec: 4, mode: '只做错题巩固', note: '【高效通关】4秒稳稳100分，从容收官' },
];

export const DIRTY_CSV_SAMPLE: DirtyCsvRow[] = [
  { rawSeq: 1, finishTime: '09:29:08', studentAlias: '学生A（已脱敏）', scoreRaw: "'100（文本）", durationRaw: "'4（文本）", mode: '只做错题', cleanSeq: 1, scoreNum: 40, durationNum: 285 },
  { rawSeq: 2, finishTime: '09:29:04', studentAlias: '学生A（已脱敏）', scoreRaw: "'100（文本）", durationRaw: "'6（文本）", mode: '只做错题', cleanSeq: 5, scoreNum: 20, durationNum: 3 },
  { rawSeq: 3, finishTime: '09:27:19', studentAlias: '学生A（已脱敏）', scoreRaw: "'100（文本）", durationRaw: "'78（文本）", mode: 'AI苏格拉底', cleanSeq: 8, scoreNum: 80, durationNum: 95 },
  { rawSeq: 4, finishTime: '09:19:31', studentAlias: '学生A（已脱敏）', scoreRaw: "'20（文本）", durationRaw: "'3（文本）", mode: '常规自测', cleanSeq: 9, scoreNum: 100, durationNum: 78 },
  { rawSeq: 5, finishTime: '09:12:08', studentAlias: '学生A（已脱敏）', scoreRaw: "'40（文本）", durationRaw: "'285（文本）", mode: '常规自测', cleanSeq: 16, scoreNum: 100, durationNum: 4 },
];

export const DIAGNOSTIC_TOPICS: DiagnosticTopicPoint[] = [
  { topic: '物联网传感器采集', shortLabel: '传感采集', accuracy: 88, cause: '结合4.1自动浇水阈值实验理解扎实' },
  { topic: '网络指令与CSV日志', shortLabel: 'CSV日志', accuracy: 82, cause: '明确行为留痕与字段含义' },
  { topic: '数据清洗（排序/转数值）', shortLabel: '数据清洗', accuracy: 79, cause: '实操对照左/右对齐效果直观' },
  { topic: '数据分析生命周期', shortLabel: '生命周期', accuracy: 56, isWeakest: true, cause: '混淆“清洗预处理”与“分析建模”边界，忽略决策反馈闭环' },
  { topic: '双轴呈现与隐私规范', shortLabel: '双轴伦理', accuracy: 85, cause: '类比湿度与光照量纲差异理解到位' },
];

export const DEFAULT_SLIDES: SlideData[] = [
  {
    id: 'slide-01',
    index: 1,
    kind: 'cover',
    category: '封面',
    durationTag: '模板3 · 教学课件',
    kicker: '新课程背景下教学创新案例征集（第一批）· 模板3：教学课件',
    title: '用数据说话：基于伴随式数据的学习轨迹分析与可视化',
    subtitle: '《安徽省义务教育信息科技教学指南》八年级上册 · 第4单元 4.3《监测绿植土壤湿度——物联网数据呈现》（校本迁移拓展课）',
    bullets: [
      { label: '申报专题', detail: '专题三：任务驱动与项目式课堂的教学设计' },
      { label: '授课教师', detail: '刘家阳（中学一级教师）· 安徽省阜阳市颍上县耿棚中学' },
      { label: '课时安排', detail: '1课时（40分钟 · 含28分钟学生深度动手实践）' },
      { label: '课标依托', detail: '《义务教育信息科技课程标准（2022年版）》第四学段“物联网实践与探索”' },
    ],
    speakerNotes:
      '【封面说明】本课件依据教育部课程教材研究所、北京师范大学出版社联合开展的“新课程背景下教学创新案例征集（第一批）”活动要求及《安徽省义务教育信息科技教学指南》八年级上册第4单元第3课时（4.3）编制。紧扣专题三“任务驱动与项目式课堂的教学设计”，以校本局域网伴随式行为数据替代传统静态虚构数据，实现“所做即所得”的有温度的过程性评价。',
    rubricAlignment: '契合初审第8条模板规范及复审课标契合度（20分）要求',
    isReviewSupplement: false,
  },
  {
    id: 'slide-02',
    index: 2,
    kind: 'unit-progression',
    category: '说课导览',
    durationTag: '单元定位 · 1/4',
    kicker: '单元整体规划 · 第4单元《实现智能绿植养护——物联网数据使用》',
    title: '四阶能力进阶：从物联传感器感知到学习轨迹循证决策',
    subtitle: '打破碎片化工具技能教学，构建“自动控制 → 交互留痕 → 清洗建模 → 预测伦理”单元育人闭环',
    bullets: [
      { label: '4.1 自动控制初识阈值', detail: '自动浇水促进生长——理解“数据输入→阈值判断→自动反馈”控制逻辑（信息意识、计算思维）' },
      { label: '4.2 远程控制与伴随留痕', detail: '远程浇水精准养护——理解网络指令回传与校本平台CSV日志无感采集机制（信息意识、信息社会责任）' },
      { label: '4.3 核心示范课（本课）', detail: '监测绿植土壤湿度——类比物联连续数据呈现，清洗个人CSV并绘制“得分与总用时”双轴轨迹图（计算思维、数字化学习与创新）' },
      { label: '4.4 数据分析与隐私脱敏', detail: '预测绿植灌溉水量——由呈现跃迁至趋势预测，开展数据脱敏与AI助教边界辩证反思（信息社会责任）' },
    ],
    calloutTitle: '单元核心迁移逻辑',
    calloutBody: '当农村学校传感器硬件套数有限时，将4.3“监测土壤湿度连续变化”的数据呈现思维真实迁移至学生日常数字化自测场景，让每位学生都拥有一手真实数据集。',
    speakerNotes:
      '【评审说课导览页】本页展示《单元整体规划》中第4单元四课时的内在递进逻辑。本课（4.3）作为单元“呈现与建模层”核心示范课，上承4.2的CSV伴随式日志认知，下启4.4的数据预测与隐私脱敏实践，彻底杜绝脱离单元体系的孤立软件操作课。',
    rubricAlignment: '直接对应复审“素养导向（25分）- 整合性设计”与“课标契合度（20分）”',
    isReviewSupplement: true,
  },
  {
    id: 'slide-03',
    index: 3,
    kind: 'goals-learners',
    category: '说课导览',
    durationTag: '目标与学情',
    kicker: '课标落地 · 素养目标与八年级学情精准研判',
    title: '三维聚焦：让核心素养在真实清洗、建模与归因中自然生长',
    subtitle: '立足农村中学八年级学生认知特点，以安全试错环境破解畏难情绪与量纲理解难点',
    bullets: [
      { label: '信息意识', detail: '经历平台交互自测与CSV导出，理解“伴随式数据”产生机理，树立用客观真实数据说话的实证意识。' },
      { label: '计算思维', detail: '掌握按完成时间【升序排序】、重建序号与【文本转数值】清洗法；选用【双轴组合折线图】解决量纲悬殊问题。' },
      { label: '数字化学习与创新', detail: '在AI苏格拉底式追问启发下攻克概念卡点，独立完成“设计—实现—调试—优化”全流程制图。' },
      { label: '信息社会责任', detail: '强化局域网数据不出校园的安全边界，养成展示与导出前主动匿名脱敏的伦理习惯，辩证使用AI工具。' },
    ],
    calloutTitle: '教学重难点与学情预判',
    calloutBody: '重点：CSV排序与文本转数值清洗、双轴组合折线图规范绘制。难点：理解文本型数字绘图异常机理；准确设置次坐标轴破除量纲压制并科学归因波峰波谷。对策：引入AI苏格拉底教练缓解卡壳焦虑。',
    speakerNotes:
      '【学情与目标解读】八年级学生虽学过电子表格基础录入，但面对真实导出的CSV日志时，常因“时间倒序”与“带绿色角标的文本型数字”而制图失败；在概念自测反复出错时易产生急躁乱点行为。本课通过AI苏格拉底启发和双轴成长曲线可视化，化焦虑为探究动力。',
    rubricAlignment: '对应复审“课标契合度-目标精准（20分）”与“素养导向-学情分析（25分）”',
    isReviewSupplement: true,
  },
  {
    id: 'slide-04',
    index: 4,
    kind: 'hook-mystery',
    category: '课堂实施',
    durationTag: '情境导入 · 4分钟',
    kicker: '情境导入 · 01/05 · 唤醒实证探究内驱力',
    title: '解密一张“神秘的努力曲线”：数据如何为思考拍X光片？',
    subtitle: '类比监测绿植土壤湿度连续变化，观察一条隐去姓名的真实双轴学习轨迹',
    teacherPrompt:
      '“同学们，前面我们知道传感器能连续记录土壤湿度的变化。现在大屏幕上也有两条神秘曲线，它没写任何同学的名字，却像X光片一样记录了一位同学20分钟内从迷茫到通关的全过程。大家猜猜，台阶式上升的蓝线和阶梯式骤降的红线分别代表什么？”',
    studentResponse:
      '“蓝线越走越高，应该是答题得分！”“红线越来越低，可能是做题花的时间越来越少，或者错题数减少了！”',
    bullets: [
      { label: '对抗小组激活', detail: '加入校本平台5个对抗学习小组，大屏开启小组积分动态看板，激发团队探究荣誉感。' },
      { label: '核心概念建构', detail: '我们在数字化平台上的每一次思考、点击与提交，都会无感沉淀为“伴随式数据”（所做即所得）。' },
      { label: '驱动性总任务', detail: '今天，每人亲手采集、清洗并绘制自己的学习轨迹双轴图——用自己的真实数据说话！' },
    ],
    speakerNotes:
      '【教师话语与评价要点（4分钟）】组织5个小组登录平台，展示隐去姓名的往届学生双轴曲线图（蓝线呈台阶上升、红线阶梯骤降）。重点观察学生能否结合第4单元绿植湿度曲线迁移猜测出“得分”与“用时”两个维度，顺势引出“伴随式数据”概念。',
    rubricAlignment: '对应复审“素养导向-情境创设真实有意义”与“育人导向-过程比分数更有温度”',
    isReviewSupplement: false,
  },
  {
    id: 'slide-05',
    index: 5,
    kind: 'task1-ai-socratic',
    category: '课堂实施',
    durationTag: '任务一 · 13分钟实操',
    kicker: '任务一 · 02/05 · 人机自测，伴随留痕',
    title: '人机苏格拉底式对话自测：在安全试错中生成一手真实数据',
    subtitle: '登录校本局域网智慧平台挑战10道核心概念题，善用“AI教练”与“只做错题”直至通关',
    teacherPrompt:
      '“规则提醒——遇到卡壳的题目千万别瞎蒙乱点！点击右侧【AI辅导】，它会像耐心的私人教练一样用苏格拉底式追问引导你自己发现思路漏洞。反复纠错并善用【只做错题】，直到满分通关！”',
    studentResponse:
      '基础薄弱学生初期因急躁尝试快速提交导致分数波动；在教师巡视点拨与AI循序渐进反问启发下沉下心推演概念，逐步攻克难点并实现高效通关。',
    bullets: [
      { label: '1. 独立挑战自测', detail: '完成10道物联网与数据分析核心概念自测题，允许反复迭代直至100分通关。' },
      { label: '2. 苏格拉底启发', detail: '内置大模型严格约束“不直接代答、不泄题”，通过分步追问搭建认知脚手架。' },
      { label: '3. 内网无感留痕', detail: '学校淘汰旧主机部署局域网平台，实时沉淀得分、用时、提交时间，原始数据不出内网。' },
    ],
    speakerNotes:
      '【教师活动与巡视要点（13分钟·学生实操）】教师巡视机房重点关注连续报错、情绪急躁的学生，制止盲目刷提交行为，引导其阅读AI追问并启用“只做错题”。后台实时监测各小组通关率。可在此页展示学校课堂实景（对应教案图1）。',
    rubricAlignment: '对应复审“创新导向-人机协同设计（AI保底）”与“实践导向-数据安全内网部署”',
    isReviewSupplement: false,
  },
  {
    id: 'slide-06',
    index: 6,
    kind: 'task2-csv-diagnosis',
    category: '课堂实施',
    durationTag: '任务二 · 数据诊断',
    kicker: '任务二 · 03/05 · 去伪存真，诊断原始日志',
    title: '为什么原始CSV直接画不出曲线？揪出表格里的两大“脏数据”陷阱',
    subtitle: '点击平台【学习历史】导出个人伴随式CSV数据包，用电子表格打开开展结构化诊断',
    teacherPrompt:
      '“请大家观察刚导出的原始CSV表格，如果直接选中‘得分’和‘总用时’插入折线图，能立刻画出清晰的学习曲线吗？表格里藏着哪些‘小陷阱’？”',
    studentResponse:
      '“时间是倒着的，最后交的那次排在最上面！”“有些数字靠左对齐，单元格左上角还有绿色（或黄色）小三角感叹号，好像不是真正的数字！”',
    bullets: [
      { label: '陷阱一：时间倒序排列', detail: '系统默认按最新记录置顶导出，若不重排，折线图的时间演进方向完全颠倒！' },
      { label: '陷阱二：文本型数字', detail: 'CSV字段带文本格式标记导致单元格左对齐、左上角出现绿色三角警告，图表无法识别为数值！' },
    ],
    speakerNotes:
      '【认知诊断与对比观察】引导学生亲眼发现真实导出日志中的“脏数据”现象，理解数据清洗并非老师强加的机械步骤，而是为了还原真实时间线与让计算机正确计算绘图的必然需求。对应教案图2对比示意。',
    rubricAlignment: '对应复审“素养导向-思维层次与问题解决”及“初审-真实数据驱动”',
    isReviewSupplement: false,
  },
  {
    id: 'slide-07',
    index: 7,
    kind: 'task2-cleaning-steps',
    category: '课堂实施',
    durationTag: '任务二 · 5分钟实操',
    kicker: '任务二 · 实操支架 · 数据清洗三步法',
    title: '三步清洗实战：让倒序、文本化的原始日志“重获秩序”',
    subtitle: '在电子表格（Excel / WPS表格）中依次执行升序重排、重建序号与文本转数值操作',
    bullets: [
      { label: '第1步：按“完成时间”升序排序', detail: '选中数据区域 → 数据选项卡【排序】→ 主关键字设为“完成时间”，选择【升序】，还原由早到晚真实学习轨迹。' },
      { label: '第2步：精简字段并重建“提交序号”', detail: '删除与分析无关的冗余列，在首列生成1, 2, 3...连续“提交序号”，作为折线图清晰的横轴刻度。' },
      { label: '第3步：文本型数字一键【转换为数字】', detail: '框选带左上角绿色/黄色三角的数据区域 → 点击感叹号浮标 → 选择【转换为数字】，观察数值由左对齐变为右对齐！' },
    ],
    calloutTitle: '同桌互检达标信号',
    calloutBody: '自检与同桌互查两项硬指标：① 完成时间严格从早到晚升序排列；② “得分”与“总用时”两列所有单元格全部实现规范右对齐且无绿色角标。',
    speakerNotes:
      '【教师广播示范与实操指导（5分钟）】广播示范不超过1.5分钟，留足3.5分钟学生动手清洗个人CSV文件。巡视重点检查学生排序时是否误漏表头或仅选单列导致行错位，强化同桌互检。',
    rubricAlignment: '对应复审“实践导向-操作可行性与过程性评价（同桌互检嵌入教学）”',
    isReviewSupplement: false,
  },
  {
    id: 'slide-08',
    index: 8,
    kind: 'task3-scale-conflict',
    category: '课堂实施',
    durationTag: '任务三 · 认知冲突',
    kicker: '任务三 · 04/05 · 量纲冲突与可视化建模原理',
    title: '破除“量纲压制”：为什么100分的得分线被压扁贴在最底下？',
    subtitle: '直面单纵轴多系列图表的视觉失真，类比物联网双传感器同图呈现原理寻找解法',
    teacherPrompt:
      '“很多同学把‘得分’和‘总用时’画在同一张图里时发现了新问题——用时动辄两三百秒，而得分最高才100分，结果得分曲线被‘压扁’贴在底边几乎看不出变化！就像同时监测土壤湿度（0~100%）和光照强度（上千勒克斯），量纲相差悬殊怎么办？”',
    studentResponse:
      '“把两条线分开画成两张图！”“或者给‘总用时’在图表右边单独加一条新的纵坐标轴！”',
    bullets: [
      { label: '问题根源：量纲与数量级悬殊', detail: '得分（0–100分）与总用时（0–300秒）共用同一左侧纵轴时，小数值区间被大幅压缩，波峰波谷信息丢失。' },
      { label: '核心解法：启用【次坐标轴】', detail: '主纵轴（左）专属刻度0–100分映射“得分”；次纵轴（右）专属刻度0–300秒映射“总用时”，一图精准对比双维走势！' },
    ],
    speakerNotes:
      '【突破教学难点】通过对比“单轴压扁失真图”与“双轴解放清晰图”，让学生深刻理解为什么要学“次坐标轴”，并自然串联回第4单元物联网“监测土壤湿度+光照强度”的学科本质，实现技术原理与学科思维双落地。',
    rubricAlignment: '对应复审“素养导向-科学思想与方法挖掘”及“创新导向-问题驱动”',
    isReviewSupplement: false,
  },
  {
    id: 'slide-09',
    index: 9,
    kind: 'task3-dual-axis-guide',
    category: '课堂实施',
    durationTag: '任务三 · 10分钟实操',
    kicker: '任务三 · 实操支架 · 分层建模与图表规范',
    title: '动手绘制双轴组合折线图：分层探究与“图表三要素”美化',
    subtitle: '兼顾不同基础学生需求实行分层建模，经历“选区—制图—调轴—美化”完整工程过程',
    bullets: [
      { label: '基础组任务（保底达标）', detail: '准确选中“提交序号”与“得分”两列，绘制规范的单轴折线图，清晰呈现个人分数演进轨迹。' },
      { label: '进阶组任务（双轴挑战）', detail: '同时选中“提交序号”“得分”“总用时”，插入折线图 → 右键点击“总用时”系列 → 【设置数据系列格式】→ 勾选【次坐标轴】。' },
      { label: '图表美学与规范三要素', detail: '① 明确图表标题（如“学号08学习轨迹双轴变化图”）；② 标注左右双纵轴名称与单位（分 / 秒）；③ 规范图例位置与曲线区分度（实线/虚线或对比色）。' },
    ],
    calloutTitle: '常见故障排查指南',
    calloutBody: '若横轴出现“1, 2, 3...”之外的多余系列线，检查是否把“提交序号”也当作数据系列选入，可通过【选择数据】将“提交序号”设为水平分类轴标签。',
    speakerNotes:
      '【分层实践指导（10分钟）】巡视解决学生选区遗漏、把序号画成第三条折线、未勾选次坐标轴等实操卡点；鼓励基础组完成后主动挑战进阶组双轴任务。对照量表实时点评典型作品（对应教案图3）。',
    rubricAlignment: '对应复审“实践导向-分层教学（10分）”及“素养导向-实践时间充足（≥50%）”',
    isReviewSupplement: false,
  },
  {
    id: 'slide-10',
    index: 10,
    kind: 'task4-xiaozhang-chart',
    category: '课堂实施',
    durationTag: '任务四 · 核心解码',
    kicker: '任务四 · 05/05 · 轨迹解码与生本叙事（5分钟）',
    title: '一份有温度的X光片：“小张同学”16次提交轨迹双轴解码',
    subtitle: '投屏展示已脱敏学生作品，邀请本人担任“数据解说员”，读懂波峰波谷背后的心路历程',
    teacherPrompt:
      '“请小张同学担任‘数据解说员’！大家看这张图：他第1次思考耗时285秒，第5次却只用3秒提交、得分骤跌到20分；第9次跃升至100分，最后几轮启用‘只做错题’短短4秒稳稳满分通关！这中间藏着怎样的心路历程？”',
    studentResponse:
      '“第5次我连续卡壳有点急躁，瞎点提交导致分数暴跌；后来我静下心点开AI助手一步步追问弄懂了原理，第9次拿了满分，再用‘只做错题’巩固，速度一下子就提上来了！”',
    bullets: [
      { label: '第1–4次（摸索期）', detail: '从285秒长思考起步，得分40→60→50分波动，体现概念建构初期的真实试错。' },
      { label: '第5次（3秒低谷警钟）', detail: '受挫急躁盲目点击提交，得分跌至20分——数据精准捕捉到非理性学习状态。' },
      { label: '第6–9次（AI赋能跃升）', detail: '重拾耐心与AI苏格拉底式对话推演，第9次强势跃升至100分波峰！' },
      { label: '第10–16次（从容内化）', detail: '开启“只做错题”精准巩固，稳定100分且耗时逐次收敛至4秒。' },
    ],
    speakerNotes:
      '【本课情感与素养高潮点】注意展示前已征得学生同意并采用“小张同学”匿名代称。教师总结点睛：“波峰是深度思考的印记，低谷是焦虑盲从的警钟，趋平的高分线是掌握后的从容。过程比结果更有温度！”',
    rubricAlignment: '对应复审“育人导向（20分）- 立德树人有温度”与“创新导向-过程数据画像”',
    isReviewSupplement: false,
  },
  {
    id: 'slide-11',
    index: 11,
    kind: 'task4-targeted-56',
    category: '课堂实施',
    durationTag: '任务四 · 1.5分钟精讲',
    kicker: '任务四 · 人机双师协同 · 精准靶向补救',
    title: '智能靶向助教诊断：锁定全班56%最低正确率卡点开展精准精讲',
    subtitle: '教师切出后台全班知识图谱归因面板，以数据驱动1.5分钟高浓度靶向突破',
    bullets: [
      { label: '共性卡点定位：56%', detail: '全班首答正确率最低知识点为《数据分析生命周期》（仅56%），其余模块均达79%–88%。' },
      { label: 'AI后台归因洞察', detail: '多数错答将“数据清洗预处理”与“数据分析建模”阶段混为一谈，或忽略“基于结论反哺决策”闭环。' },
      { label: '1.5分钟靶向精讲策略', detail: '紧扣本课4步亲历体验（留痕采集 → 清洗纠偏 → 双轴建模 → 解码改进），用自身轨迹一键打通生命周期概念闭环。' },
    ],
    calloutTitle: '大班额精准教学闭环',
    calloutBody: '在40—50人农村机房中，AI先托底解决个性化卡壳，后台再为教师生成全班错因热力分布，让教师把宝贵讲授时间100%投向最需要精讲的共性难点（对应教案图4）。',
    speakerNotes:
      '【教师端智能靶向助教演示（1.5分钟）】切出后台诊断柱状图，先表扬采集、清洗、伦理模块超过79%的高达成度，再聚焦56%的《数据分析生命周期》做深度辨析，随后口头追问2名学生检验补救实效。',
    rubricAlignment: '对应复审“创新导向-AI双师优势互补（AI保底+教师精准拔高）”',
    isReviewSupplement: false,
  },
  {
    id: 'slide-12',
    index: 12,
    kind: 'task5-ethics-closing',
    category: '课堂实施',
    durationTag: '任务五 · 3分钟闭环',
    kicker: '任务五 · 闭环评估与价值升华（3分钟）',
    title: '课尾即时反馈与科技伦理升华：做客观、理性、安全的数据主人',
    subtitle: '完成4道平台【课尾反馈问卷】实时检验全课达标率，将隐私保护与AI伦理自然融入收官',
    bullets: [
      { label: '即时问卷闭环检验', detail: '学生提交4道清洗技能与AI辅导体验反馈题，大屏实时柱状图检验全班技能掌握度（预期达标率≥90%）。' },
      { label: '实证成长观培育', detail: '用真实客观数据反思优化学习方法，学会悦纳试错曲线，不以单次低分否定努力过程。' },
      { label: '隐私边界与脱敏意识', detail: '明确个人行为数据属于敏感隐私，校内局域网存储筑牢安全防线，公开展示前必须匿名代称处理。' },
      { label: '理性人机协同观', detail: 'AI是苏格拉底式的思考脚手架，而非代替动脑的答案机器；人类永远掌握判断与决策的主导权。' },
    ],
    speakerNotes:
      '【课堂升华结语（3分钟）】指导学生完成课尾4道问卷后，根据大屏统计结果即时总结肯定。最后以“数据真实记录了大家不放弃的每次尝试，希望大家做自己数据的主人”收束全课，自然衔接下节课4.4数据脱敏实践。',
    rubricAlignment: '对应复审“育人导向（20分）”与“创新导向-人工智能伦理自然渗透”',
    isReviewSupplement: false,
  },
  {
    id: 'slide-13',
    index: 13,
    kind: 'evaluation-rubric',
    category: '课堂实施',
    durationTag: '过程性评价量表',
    kicker: '教—学—评一体化 · 课堂嵌入式学习评价量表',
    title: '以评促学不中断探索：四维可观测过程性评价体系',
    subtitle: '融合“平台无感伴随量化 + 教师巡视诊断 + 同桌互检自评”，全面刻画核心素养增值',
    bullets: [
      { label: '信息意识与探究态度', detail: '不因卡壳盲目乱点；善用AI苏格拉底式追问积极求真直至通关 ｜ 平台时间序列日志+教师巡视 ｜ ☆☆☆' },
      { label: '计算思维与清洗规范', detail: '发现CSV乱序与文本型数字问题，正确完成升序重排与数值转换 ｜ 同桌互检右对齐+教师抽查 ｜ ☆☆☆' },
      { label: '图形建模与技术创新', detail: '合理设置“次坐标轴”消除量纲压制，图表三要素完整美观 ｜ 作品投屏展示+任务单量表 ｜ ☆☆☆' },
      { label: '循证解读与社会责任', detail: '客观剖析波峰波谷成因；展示交流主动隐私脱敏，不盲从AI ｜ 口头解说+课尾实时问卷 ｜ ☆☆☆' },
    ],
    speakerNotes:
      '【学习评价设计说明】评价嵌入自测、清洗、制图、解说各环节，不打断学生流畅实践。采用直观的3星等级自评互评（☆☆☆），既方便八年级学生当堂快速自查，又与平台客观时间序列日志互为印证。',
    rubricAlignment: '对应复审“实践导向-过程性评价简便易行（10分）”与“素养导向-教-学-评一致性”',
    isReviewSupplement: false,
  },
  {
    id: 'slide-14',
    index: 14,
    kind: 'blackboard-design',
    category: '课堂实施',
    durationTag: '板书设计',
    kicker: '课堂结构可视化 · 板书设计与四阶思维路径',
    title: '四阶闭环板书：从“工具操作”跃升为“数据赋能自我成长”',
    subtitle: '对应教案图5思维路径图，紧扣关键思维拐点呈现完整建构脉络',
    bullets: [
      { label: '一、产数留痕', detail: 'AI苏格拉底启发 + 平台伴随式采集 → 导出原始CSV（所做即所得）' },
      { label: '二、数据清洗', detail: '完成时间【升序重排】 + 【文本转数值】（左对齐 → 右对齐）' },
      { label: '三、图形建模', detail: '【次坐标轴】破除量纲压制（左轴得分0–100 / 右轴用时秒）' },
      { label: '四、循证决策', detail: '解码波峰波谷 + 56%弱点靶向精讲 + 隐私脱敏（做数据主人）' },
    ],
    calloutTitle: '核心板书点睛线',
    calloutBody: '物联网监测土壤湿度（客观物联数据） ──迁移──▶ 学习轨迹双轴画像（有温度的成长证据）',
    speakerNotes:
      '【板书呈现说明】板书随课堂任务推进逐阶生成，突出“文本转数值”与“次坐标轴破除量纲差”两个关键思维节点，清晰映射学生从单纯软件操作走向科学实证与自我赋能的素养进阶。',
    rubricAlignment: '对应复审“实践导向-板书设计逻辑清晰、结构严谨（10分）”',
    isReviewSupplement: false,
  },
  {
    id: 'slide-15',
    index: 15,
    kind: 'tiered-homework',
    category: '课堂实施',
    durationTag: '分层作业设计',
    kicker: '学业达标检测 · 必做巩固与选做拓展分级作业',
    title: '弹性分层作业：兼顾乡村终端差异，深化数据反思与脱敏规范',
    subtitle: '必做作业巩固轨迹反思与匿名发布规范；选做作业呼应单元绿植主题迁移应用',
    bullets: [
      { label: '【必做｜基础巩固级】完善个人“学习轨迹诊断卡”', detail: '在个人双轴组合折线图下方撰写约100字《学习诊断反思微报告》，重点剖析“最大波峰”或“最低波谷”时的思考状态与纠错策略。' },
      { label: '【必做安全红线】导出前完成匿名脱敏', detail: '导出图表图片前，务必将表格与图表标题中的个人真实姓名替换为“学号或代号”，养成数据发布前先脱敏的习惯。' },
      { label: '【选做｜能力拓展级】绘制7天生活/物联双轴数据图', detail: '呼应4.1“智能绿植养护”，收集连续7天双量纲真实数据（如每日环境温度+土壤湿度，或课外阅读时长+默写正确率），清洗异常行并绘制双轴折线图，写出1条科学建议。' },
    ],
    speakerNotes:
      '【作业设计意图】充分考虑农村初中部分学生居家缺少电脑的现实，将必做微报告聚焦反思深化与脱敏规范（可在课后任务单纸质或机房完成），把需要持续多日采集制图的任务设为选做拓展，体现因材施教与教育温度。',
    rubricAlignment: '对应复审“实践导向-适配学情、分层教学”与“课标-数据安全延续”',
    isReviewSupplement: false,
  },
  {
    id: 'slide-16',
    index: 16,
    kind: 'innovation-summary',
    category: '说课导览',
    durationTag: '创新与推广价值',
    kicker: '案例总结 · 为什么本设计可为同类学校提供可复制范式？',
    title: '三大核心创新：以零追加硬件成本在乡村学校高质量落地新课标',
    subtitle: '直击农村初中“设备受限、数据虚构、大班指导难”三大痛点，全面对标一等奖遴选标准',
    bullets: [
      { label: '创新一：伴随式过程数据画像（破除唯分数论）', detail: '依托校本平台无感采集当堂自测数据替代静态虚构素材，“所做即所得”，用“得分-用时”双轴曲线让每位学生看见从迷茫到突破的努力轨迹。' },
      { label: '创新二：零成本“AI双师闭环”（缩小城乡数字鸿沟）', detail: '盘活1台校内淘汰旧主机搭建轻量化局域网平台，异步协同大模型实现“AI苏格拉底个别启发保底 + 教师智能靶向助教共性精讲”，数据不出内网。' },
      { label: '创新三：70%高阶动手实践与全素养落地', detail: '40分钟课堂中学生亲历“自测—清洗—双轴建模—解码”达28分钟（占比70%），全过程自然渗透匿名脱敏与AI伦理规范，可直接向全国同类中学复制推广。' },
    ],
    calloutTitle: '申报材料完整性提示',
    calloutBody: '上报平台（https://www.jsjyzy.com/cxal，2026年12月31日截止）需同步上传：① 刘家阳+基本信息表（独立文件+学校公章） ② 单元整体规划 ③ 课时教学设计（嵌入图1-图5实景图） ④ 本教学课件（PPTX）。',
    speakerNotes:
      '【评审收官总述】本页凝练全案三大创新突破与推广价值，直接呼应复审阶段“育人导向20分、课标契合20分、素养导向25分、创新导向25分、实践导向10分”全部评分维度。感谢各位评审专家指导！',
    rubricAlignment: '总览对应复审五大维度100分满分标准及终审示范推广潜力',
    isReviewSupplement: true,
  },
];

export interface RubricCriterion {
  dimension: string;
  weight: number;
  requirement: string;
  evidenceInCase: string;
  slideRefs: string;
}

export const COMPETITION_RUBRIC: RubricCriterion[] = [
  {
    dimension: '育人导向正确',
    weight: 20,
    requirement: '坚持立德树人根本任务，践行社会主义核心价值观，反映时代特征，无意识形态与科技伦理问题。',
    evidenceInCase: '“有温度的数据”育人主线（小张同学16次轨迹鼓励不畏试错）；盘活旧服务器助力乡村教育公平；数据不出内网与匿名脱敏贯穿教学及作业。',
    slideRefs: 'P04, P10, P12, P15',
  },
  {
    dimension: '课标契合度',
    weight: 20,
    requirement: '精准对接2022版课标与2024版教材/指南，打破技术与人文壁垒，单元与课时目标清晰可测。',
    evidenceInCase: '严格立足《安徽省义务教育信息科技教学指南》八上第4单元4.3，承接4.1阈值控制与4.2日志留痕，将物联土壤湿度呈现迁移至学习轨迹实证决策。',
    slideRefs: 'P01, P02, P03, P08',
  },
  {
    dimension: '素养导向',
    weight: 25,
    requirement: '单元规划结构完整，情境真实有意义，学生动手实践不少于课时50%，体现“教—学—评”一致性。',
    evidenceInCase: '40分钟课堂学生实操达28分钟（占比70%），完整经历“留痕采集—CSV清洗—双轴建模—循证解读—优化”；四维过程性评价量表嵌入各环节。',
    slideRefs: 'P05, P06, P07, P09, P13',
  },
  {
    dimension: '创新导向',
    weight: 25,
    requirement: '紧扣专题三，在教学方式、评价创新、人机协同、AI伦理融入等方面有显著突破并解决实践痛点。',
    evidenceInCase: '评价创新（伴随式过程数据画像取代静态虚构题）；人机协同创新（AI苏格拉底式个别追问保底 + 智能靶向助教定位56%薄弱点1.5分钟精讲）。',
    slideRefs: 'P05, P10, P11, P16',
  },
  {
    dimension: '实践导向',
    weight: 10,
    requirement: '适配学情并分层教学，教学流程清晰可落地，板书规范，具全国或同类地区可复制推广价值。',
    evidenceInCase: '零硬件追加预算（淘汰主机建内网），基础组单轴/进阶组双轴分层、必做/选做弹性作业、规范四阶板书路径图，农村薄弱校可直接复制。',
    slideRefs: 'P09, P14, P15, P16',
  },
];

export const SUBMISSION_CHECKLIST = [
  { id: 'chk-1', title: '《刘家阳+基本信息表》独立文件', detail: '完整填写教师姓名、颍上县耿棚中学、专题三、发表情况选“否”，并由学校审核意识形态与原创性后加盖公章扫描/上传。' },
  { id: 'chk-2', title: '《单元整体规划》（模板1）', detail: '第4单元《实现智能绿植养护——物联网数据使用》1–4课时完整衔接规划，含图1单元内容结构图。' },
  { id: 'chk-3', title: '《课时教学设计》（模板2）', detail: '4.3《监测绿植土壤湿度——物联网数据呈现（用数据说话）》完整教案；注意将文中“图1—图5”括号提示替换为真实JPG实景图（设为嵌入型）。' },
  { id: 'chk-4', title: '《教学课件》（模板3 · 本应用导出）', detail: '点击右上角“导出上报 PPTX”，导出包含原生双轴折线图、CSV清洗对比表、56%靶向诊断柱状图及逐页演讲者备注的完整课件。' },
  { id: 'chk-5', title: '平台提交与时限确认', detail: '于 2026年12月31日 前登录 https://www.jsjyzy.com/cxal 上传全部电子申报资料（不收取纸质文本）。' },
];
