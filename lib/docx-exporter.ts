'use client';

import {
  AlignmentType,
  BorderStyle,
  Document,
  Footer,
  Header,
  ImageRun,
  Packer,
  PageNumber,
  Paragraph,
  ShadingType,
  Table,
  TableCell,
  TableRow,
  TextRun,
  WidthType,
} from 'docx';
import {
  BasicInfoFields,
  LESSON_PROCESS_OPTIMIZED,
  LESSON_RUBRIC_OPTIMIZED,
  UNIT_LESSONS_OPTIMIZED,
} from './documents-data';
import { DeckMetadata } from './presentation-data';
import {
  loadBrowserImageJpgBytes,
  renderBlackboardMindMapPng,
  renderCsvCleaningComparePng,
  renderTargeted56BarPng,
  renderUnitStructurePng,
  renderXiaoZhangDualAxisPng,
} from './docx-canvas-diagrams';

const FONT_CN = '微软雅黑';
const COLOR_NAVY = '1E3A8A';
const COLOR_INK = '0F172A';
const COLOR_MUTED = '475569';
const COLOR_BORDER = 'CBD5E1';
const COLOR_HEADER_BG = 'EFF6FF';
const COLOR_SOFT_BG = 'F8FAFC';

function cellBorders() {
  return {
    top: { style: BorderStyle.SINGLE, size: 4, color: COLOR_BORDER },
    bottom: { style: BorderStyle.SINGLE, size: 4, color: COLOR_BORDER },
    left: { style: BorderStyle.SINGLE, size: 4, color: COLOR_BORDER },
    right: { style: BorderStyle.SINGLE, size: 4, color: COLOR_BORDER },
  };
}

function p(
  text: string,
  opts?: {
    bold?: boolean;
    size?: number;
    color?: string;
    align?: (typeof AlignmentType)[keyof typeof AlignmentType];
    spacingBefore?: number;
    spacingAfter?: number;
    line?: number;
  }
): Paragraph {
  const lines = text.split('\n');
  const children: TextRun[] = [];
  lines.forEach((line, idx) => {
    children.push(
      new TextRun({
        text: line,
        bold: opts?.bold,
        size: opts?.size ?? 21, // 10.5pt default
        color: opts?.color ?? COLOR_INK,
        font: FONT_CN,
      })
    );
    if (idx < lines.length - 1) {
      children.push(new TextRun({ break: 1 }));
    }
  });

  return new Paragraph({
    alignment: opts?.align ?? AlignmentType.LEFT,
    spacing: {
      before: opts?.spacingBefore ?? 60,
      after: opts?.spacingAfter ?? 80,
      line: opts?.line ?? 320,
    },
    children,
  });
}

function sectionTitle(text: string): Paragraph {
  return new Paragraph({
    spacing: { before: 220, after: 120, line: 340 },
    children: [
      new TextRun({
        text,
        bold: true,
        size: 26, // 13pt
        color: COLOR_NAVY,
        font: FONT_CN,
      }),
    ],
  });
}

function subTitle(text: string): Paragraph {
  return new Paragraph({
    spacing: { before: 140, after: 80, line: 320 },
    children: [
      new TextRun({
        text,
        bold: true,
        size: 22, // 11pt
        color: COLOR_INK,
        font: FONT_CN,
      }),
    ],
  });
}

function makeCell(
  content: string | Paragraph[],
  opts?: {
    widthPct?: number;
    fill?: string;
    bold?: boolean;
    color?: string;
    align?: (typeof AlignmentType)[keyof typeof AlignmentType];
    colSpan?: number;
    size?: number;
  }
): TableCell {
  const paragraphs = Array.isArray(content)
    ? content
    : [
        p(content, {
          bold: opts?.bold,
          color: opts?.color,
          align: opts?.align,
          size: opts?.size ?? 20,
          spacingBefore: 40,
          spacingAfter: 40,
          line: 290,
        }),
      ];

  return new TableCell({
    columnSpan: opts?.colSpan,
    width: opts?.widthPct
      ? { size: opts.widthPct, type: WidthType.PERCENTAGE }
      : undefined,
    shading: opts?.fill
      ? { type: ShadingType.CLEAR, color: 'auto', fill: opts.fill }
      : undefined,
    borders: cellBorders(),
    margins: { top: 100, bottom: 100, left: 130, right: 130 },
    children: paragraphs,
  });
}

function imageParagraph(
  bytes: Uint8Array | null,
  type: 'png' | 'jpg',
  widthPx: number,
  heightPx: number,
  caption: string
): Paragraph[] {
  const out: Paragraph[] = [];
  if (bytes) {
    out.push(
      new Paragraph({
        alignment: AlignmentType.CENTER,
        spacing: { before: 120, after: 60 },
        children: [
          new ImageRun({
            type,
            data: bytes,
            transformation: { width: widthPx, height: heightPx },
          }),
        ],
      })
    );
  }
  out.push(
    p(caption, {
      size: 18,
      color: COLOR_MUTED,
      align: AlignmentType.CENTER,
      spacingBefore: 20,
      spacingAfter: 140,
    })
  );
  return out;
}

async function validateDocxBlob(doc: Document): Promise<Blob> {
  const rawBlob = await Packer.toBlob(doc);
  const header = new Uint8Array(await rawBlob.slice(0, 2).arrayBuffer());
  if (header[0] !== 0x50 || header[1] !== 0x4b || rawBlob.size < 4000) {
    throw new Error('DOCX ZIP格式校验失败');
  }
  return new Blob([rawBlob], {
    type: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  });
}

function buildRunningHeaderFooter(titleText: string) {
  return {
    headers: {
      default: new Header({
        children: [
          p(titleText, {
            size: 17,
            color: COLOR_MUTED,
            align: AlignmentType.RIGHT,
            spacingBefore: 0,
            spacingAfter: 0,
          }),
        ],
      }),
    },
    footers: {
      default: new Footer({
        children: [
          new Paragraph({
            alignment: AlignmentType.CENTER,
            children: [
              new TextRun({
                text: '新课程背景下教学创新案例征集（第一批）· 第 ',
                size: 17,
                color: COLOR_MUTED,
                font: FONT_CN,
              }),
              new TextRun({
                children: [PageNumber.CURRENT],
                size: 17,
                color: COLOR_MUTED,
                font: FONT_CN,
              }),
              new TextRun({
                text: ' 页 / 共 ',
                size: 17,
                color: COLOR_MUTED,
                font: FONT_CN,
              }),
              new TextRun({
                children: [PageNumber.TOTAL_PAGES],
                size: 17,
                color: COLOR_MUTED,
                font: FONT_CN,
              }),
              new TextRun({
                text: ' 页',
                size: 17,
                color: COLOR_MUTED,
                font: FONT_CN,
              }),
            ],
          }),
        ],
      }),
    },
  };
}

// 1. 基本信息表
export async function buildBasicInfoDocxBlob(
  meta: DeckMetadata,
  info: BasicInfoFields
): Promise<Blob> {
  const table = new Table({
    width: { size: 100, type: WidthType.PERCENTAGE },
    rows: [
      new TableRow({
        children: [
          makeCell('教师姓名', { widthPct: 20, bold: true, fill: COLOR_HEADER_BG }),
          makeCell(meta.teacherName, { widthPct: 30 }),
          makeCell('所在地区', { widthPct: 20, bold: true, fill: COLOR_HEADER_BG }),
          makeCell(
            `${info.province}（省/自治区/直辖市） ${info.city} 市`,
            { widthPct: 30 }
          ),
        ],
      }),
      new TableRow({
        children: [
          makeCell('工作单位', { widthPct: 20, bold: true, fill: COLOR_HEADER_BG }),
          makeCell(meta.schoolName, { widthPct: 30 }),
          makeCell('职称/职务', { widthPct: 20, bold: true, fill: COLOR_HEADER_BG }),
          makeCell(meta.teacherTitle, { widthPct: 30 }),
        ],
      }),
      new TableRow({
        children: [
          makeCell('联系电话', { widthPct: 20, bold: true, fill: COLOR_HEADER_BG }),
          makeCell(info.phone || '（请填写本人有效手机号）', { widthPct: 30 }),
          makeCell('电子邮箱', { widthPct: 20, bold: true, fill: COLOR_HEADER_BG }),
          makeCell(info.email || '（请填写本人常用电子邮箱）', { widthPct: 30 }),
        ],
      }),
      new TableRow({
        children: [
          makeCell('邮政编码', { widthPct: 20, bold: true, fill: COLOR_HEADER_BG }),
          makeCell(info.postalCode || '236200', { widthPct: 30 }),
          makeCell('联系地址', { widthPct: 20, bold: true, fill: COLOR_HEADER_BG }),
          makeCell(info.address, { widthPct: 30 }),
        ],
      }),
      new TableRow({
        children: [
          makeCell('案例名称', { widthPct: 20, bold: true, fill: COLOR_HEADER_BG }),
          makeCell(
            `${meta.extendedTitle}（${meta.lessonTitle}）`,
            { widthPct: 80, colSpan: 3, bold: true }
          ),
        ],
      }),
      new TableRow({
        children: [
          makeCell('所属专题', { widthPct: 20, bold: true, fill: COLOR_HEADER_BG }),
          makeCell(meta.topic, { widthPct: 80, colSpan: 3 }),
        ],
      }),
      new TableRow({
        children: [
          makeCell('发表或参加\n其他遴选活动\n情况', {
            widthPct: 20,
            bold: true,
            fill: COLOR_HEADER_BG,
          }),
          makeCell(
            `提交本次征集活动的案例作品是否发表或参加其他遴选活动：\n${
              info.priorPublished
                ? `☑ 是（具体名称：${info.priorDetail || '请填写'}）\n□ 否`
                : '□ 是（具体名称：_________________________________）\n☑ 否'
            }`,
            { widthPct: 80, colSpan: 3 }
          ),
        ],
      }),
      new TableRow({
        children: [
          makeCell('参与教师及\n工作单位', {
            widthPct: 20,
            bold: true,
            fill: COLOR_HEADER_BG,
          }),
          makeCell(info.coTeachers, { widthPct: 80, colSpan: 3 }),
        ],
      }),
      new TableRow({
        children: [
          makeCell('学校意见', {
            widthPct: 20,
            bold: true,
            fill: COLOR_HEADER_BG,
          }),
          makeCell(
            [
              p(
                '（请学校对参选案例的意识形态导向、政治立场、原创性与著作权归属进行审核，明确是否同意推荐参选，并加盖公章确认）',
                { size: 18, color: COLOR_MUTED, spacingBefore: 20, spacingAfter: 80 }
              ),
              p(info.schoolOpinion, { size: 20, spacingBefore: 40, spacingAfter: 180 }),
              p('单位公章：                                       年      月      日', {
                bold: true,
                size: 20,
                align: AlignmentType.RIGHT,
                spacingBefore: 120,
                spacingAfter: 40,
              }),
            ],
            { widthPct: 80, colSpan: 3 }
          ),
        ],
      }),
    ],
  });

  const doc = new Document({
    sections: [
      {
        children: [
          p('“新课程背景下信息科技优秀教学创新案例征集”基本信息表', {
            bold: true,
            size: 30, // 15pt
            color: COLOR_NAVY,
            align: AlignmentType.CENTER,
            spacingBefore: 40,
            spacingAfter: 180,
          }),
          table,
          p(
            '说明：基本信息表为必填项，需完整填写；有多位教师参与设计的仅由一人提交，避免重复提交；请将此表作为独立文件提交，文件命名格式：姓名+基本信息表（即“刘家阳+基本信息表”）。上传平台：https://www.jsjyzy.com/cxal（截止时间：2026年12月31日）。',
            { size: 18, color: COLOR_MUTED, spacingBefore: 140 }
          ),
        ],
      },
    ],
  });

  return validateDocxBlob(doc);
}

// 2. 单元整体规划（模板1 · 优化版）
export async function buildUnitPlanDocxBlob(meta: DeckMetadata): Promise<Blob> {
  const unitDiagramBytes = await renderUnitStructurePng();

  const unitAnalysisTable = new Table({
    width: { size: 100, type: WidthType.PERCENTAGE },
    rows: [
      new TableRow({
        children: [
          makeCell('课时 / 题目', { widthPct: 22, bold: true, fill: COLOR_NAVY, color: 'FFFFFF' }),
          makeCell('主要内容与实践深度', { widthPct: 30, bold: true, fill: COLOR_NAVY, color: 'FFFFFF' }),
          makeCell('核心驱动问题', { widthPct: 16, bold: true, fill: COLOR_NAVY, color: 'FFFFFF' }),
          makeCell('对应的课标内容要求', { widthPct: 19, bold: true, fill: COLOR_NAVY, color: 'FFFFFF' }),
          makeCell('落实的核心素养', { widthPct: 13, bold: true, fill: COLOR_NAVY, color: 'FFFFFF' }),
        ],
      }),
      ...UNIT_LESSONS_OPTIMIZED.map(
        (row, idx) =>
          new TableRow({
            children: [
              makeCell(row.lesson, {
                widthPct: 22,
                bold: idx === 2,
                fill: idx === 2 ? COLOR_HEADER_BG : undefined,
              }),
              makeCell(row.content, { widthPct: 30, fill: idx === 2 ? COLOR_HEADER_BG : undefined }),
              makeCell(row.drivingQuestion, { widthPct: 16, fill: idx === 2 ? COLOR_HEADER_BG : undefined }),
              makeCell(row.standardReq, { widthPct: 19, fill: idx === 2 ? COLOR_HEADER_BG : undefined }),
              makeCell(row.literacy, { widthPct: 13, bold: true, fill: idx === 2 ? COLOR_HEADER_BG : undefined }),
            ],
          })
      ),
    ],
  });

  const goalsTable = new Table({
    width: { size: 100, type: WidthType.PERCENTAGE },
    rows: [
      new TableRow({
        children: [
          makeCell('单元教学目标', { widthPct: 36, bold: true, fill: COLOR_NAVY, color: 'FFFFFF' }),
          makeCell('课时内容', { widthPct: 24, bold: true, fill: COLOR_NAVY, color: 'FFFFFF' }),
          makeCell('课时教学目标（可观测、可测评）', { widthPct: 40, bold: true, fill: COLOR_NAVY, color: 'FFFFFF' }),
        ],
      }),
      new TableRow({
        children: [
          makeCell(
            '学习本单元后，学生能够：\n1. 理解物联网及校园智慧系统中的数据采集、传输、存储、清洗、可视化呈现、趋势预测与决策反馈完整生命周期。\n2. 掌握针对真实原始数据集（传感器日志/伴随式CSV日志）进行排序重排、格式转换等清洗方法；类比监测土壤湿度需求，选用双轴组合图呈现不同量纲数据。\n3. 在人机协同学习环境中客观解读图表揭示的规律，运用数据反馈优化控制策略或个人学习方法。\n4. 树立“用真实客观数据说话”的实证求真意识，明确隐私边界，掌握基础脱敏方法与生成式AI应用规范。',
            { widthPct: 36, fill: COLOR_SOFT_BG }
          ),
          makeCell('第1课时（4.1 项目1）：\n自动浇水促进生长', { widthPct: 24, bold: true }),
          makeCell(
            '1. 能分析智能绿植系统的数据输入与阈值判断反馈流程。\n2. 理解真实数据在系统自动控制决策中的核心驱动作用。',
            { widthPct: 40 }
          ),
        ],
      }),
      new TableRow({
        children: [
          makeCell('（接上栏单元整体目标，四课时层层递进落实学段学业质量要求）', {
            widthPct: 36,
            fill: COLOR_SOFT_BG,
            color: COLOR_MUTED,
          }),
          makeCell('第2课时（4.2 项目2）：\n远程浇水精准养护', { widthPct: 24, bold: true }),
          makeCell(
            '1. 理解远程交互中的数据指令传输与状态回传留痕机制。\n2. 能读懂平台导出的CSV原始字段，识别时间倒序、文本格式等“脏数据”问题。',
            { widthPct: 40 }
          ),
        ],
      }),
      new TableRow({
        children: [
          makeCell('（本单元第3课时为校本迁移核心示范课，学生动手实践达70%）', {
            widthPct: 36,
            fill: COLOR_HEADER_BG,
            color: COLOR_NAVY,
          }),
          makeCell('第3课时（4.3 核心课）：\n监测绿植土壤湿度\n（《用数据说话》）', {
            widthPct: 24,
            bold: true,
            fill: COLOR_HEADER_BG,
          }),
          makeCell(
            '1. 借助AI苏格拉底式启发完成交互自测并导出个人伴随式CSV数据。\n2. 独立完成“完成时间升序排序”和“文本转数值”清洗（全列右对齐）。\n3. 规范绘制“得分与总用时”双轴组合折线图，结合波峰波谷科学解读成长轨迹。',
            { widthPct: 40, fill: COLOR_HEADER_BG }
          ),
        ],
      }),
      new TableRow({
        children: [
          makeCell('（形成“控制→留痕→建模→预测与伦理”育人闭环）', {
            widthPct: 36,
            fill: COLOR_SOFT_BG,
            color: COLOR_MUTED,
          }),
          makeCell('第4课时（4.4 项目4）：\n预测绿植灌溉水量', { widthPct: 24, bold: true }),
          makeCell(
            '1. 理解从趋势可视化进阶到数据分析预测与自动化清洗脚本的思维方法。\n2. 掌握姓名、学号等敏感字段脱敏操作，辩证评估AI助教的功能边界与科技伦理。',
            { widthPct: 40 }
          ),
        ],
      }),
    ],
  });

  const doc = new Document({
    ...buildRunningHeaderFooter(
      `${meta.textbookVersion}${meta.gradeTerm} · ${meta.unitTitle} · 单元整体规划`
    ),
    sections: [
      {
        children: [
          p(
            `${meta.textbookVersion}${meta.gradeTerm}信息科技上册\n${meta.unitTitle}单元整体规划`,
            {
              bold: true,
              size: 30,
              color: COLOR_NAVY,
              align: AlignmentType.CENTER,
              spacingBefore: 40,
              spacingAfter: 120,
            }
          ),
          p(
            `申报专题：${meta.topic}    设计教师：${meta.teacherName}（${meta.schoolName}，${meta.teacherTitle}）`,
            { size: 20, color: COLOR_MUTED, align: AlignmentType.CENTER, spacingAfter: 180 }
          ),

          sectionTitle('一、单元内容分析'),
          subTitle('1. 对应课标要求与立德树人价值引领'),
          p(
            '本单元坚持以立德树人为根本任务，践行社会主义核心价值观，依据《义务教育信息科技课程标准（2022年版）》第四学段（7—9年级）“物联网实践与探索”模块及“数据与编码”跨学科素养要求进行结构化设计。课标明确要求学生：“通过分析物联网中典型应用的数据流，理解数据采集、传输、存储、处理与呈现的全过程”，“能对采集到的真实数据进行清洗、分析与可视化表达，并基于客观数据做出科学判断与决策反馈，同时增强数据安全、个人隐私保护与人工智能应用规范意识”，着力培养学生“像科学家一样思考，像工程师一样实践”的综合素养。'
          ),
          p(
            '本单元立足2024版《安徽省义务教育信息科技教学指南》八年级上册第4单元“物联网数据使用”整体编排，突破传统教学中“仅停留在传感器硬件连线演示”或“使用静态虚构数据制作统计图表”的局限，构建“自动控制初识数据反馈（4.1）→ 远程控制理解数据交互与汇聚（4.2）→ 校本真实伴随式数据清洗与多维可视化呈现（4.3·核心示范课）→ 数据分析预测与安全脱敏反思（4.4）”的能力进阶路径，将物联网数据呈现学科原理真实迁移至学生日常数字化学习场景，打造“用真实数据说话”的项目式学习单元。'
          ),
          subTitle('2. 教材呈现内容分析'),
          unitAnalysisTable,

          sectionTitle('二、单元内容结构'),
          ...imageParagraph(
            unitDiagramBytes,
            'png',
            560,
            288,
            '图1　《安徽省义务教育信息科技教学指南》八年级上册第4单元内容结构与素养进阶图'
          ),
          p(
            '结构说明：本单元以“物联网数据使用与可视化决策”为主线，彻底打破单一软件工具教学的碎片化局限，分为“原理与控制层（4.1）— 交互与留痕层（4.2）— 呈现与建模层（4.3·本案核心示范课）— 分析与伦理层（4.4）”四个递进层级。其中第3课时紧扣“数据呈现”核心课标要求，通过“自测留痕→数据清洗→双轴建模→循证解读”完整项目实践，打通单元能力进阶链，将四大核心素养全程贯穿其中。'
          ),

          sectionTitle('三、单元教学目标与课时教学目标'),
          goalsTable,

          sectionTitle('四、单元教学设计创新点'),
          subTitle('1. 评价与素材双创新：从“静态虚构数据”转向“伴随式过程数据画像”'),
          p(
            '• 教学痛点：传统物联网与可视化教学受限于实验硬件套数不足，常采用“模拟土壤湿度”或“虚构气温表”练习画图，学生缺乏真实代入感与数据清洗内驱力。\n• 创新突破：立足指南4.3“物联网数据呈现”要求，依托校本局域网智慧平台无感采集学生交互自测产生的“伴随式行为数据（答题用时、得分、提交轮次）”作为一手探究素材，实现“所做即所得”；引导学生清洗个人CSV并绘制双轴成长曲线，将唯分数论的“结果判定”重构为有温度的“过程数据画像”。'
          ),
          subTitle('2. 轻量化人机协同创新：零硬件追加预算在乡村学校落地“AI双师闭环”'),
          p(
            '• 教学痛点：乡镇及农村薄弱中学缺乏高成本商业智慧课堂设备，大班额机房下教师难以响应全体学生即时卡壳需求。\n• 创新突破：盘活1台学校闲置淘汰服务器搭建轻量化局域网平台并异步协同大模型API，构建“AI苏格拉底式个别启发保底（严格约束不直接给答案）+ 教师端智能靶向助教定位共性薄弱点（如56%正确率知识点1.5分钟高精度精讲）”的人机优势互补模式，以零追加硬件成本有效缩小城乡数字鸿沟。'
          ),
          subTitle('3. 科技伦理与可推广创新：内网数据守护与全流程脱敏自然渗透'),
          p(
            '• 教学痛点：常规课堂常把AI伦理与隐私教育孤立为课后空洞说教。\n• 创新突破：将所有伴随式原始日志留存学校本地局域网，绝不上传公网；课堂投屏与必做作业严格执行“姓名替换为学号或代号”匿名脱敏实践，在真实技术场景中培育懂技术、明是非、有担当的数字公民。'
          ),

          sectionTitle('五、单元过程性评价一体化设计概览'),
          p(
            '本单元建立跨课时连续数据证据链：4.1记录阈值调试实验记录单 → 4.2导出初识CSV日志诊断单 → 4.3形成“平台时间序列日志 + 同桌清洗互检 + 双轴成长图 + 课尾实时统计”四维表现性画像 → 4.4完成脱敏实践与学习诊断反思报告，全面践行新课标“教—学—评”一致性原则。'
          ),
        ],
      },
    ],
  });

  return validateDocxBlob(doc);
}

// 3. 课时教学设计（模板2 · 一等奖优化版）
export async function buildLessonPlanDocxBlob(
  meta: DeckMetadata,
  classroomPhotoSrc: string
): Promise<Blob> {
  const [fig1Jpg, fig2Png, fig3Png, fig4Png, fig5Png] = await Promise.all([
    loadBrowserImageJpgBytes(classroomPhotoSrc),
    renderCsvCleaningComparePng(),
    renderXiaoZhangDualAxisPng(),
    renderTargeted56BarPng(),
    renderBlackboardMindMapPng(),
  ]);

  const figureMap: Record<'fig1' | 'fig2' | 'fig3' | 'fig4', { bytes: Uint8Array | null; type: 'jpg' | 'png'; w: number; h: number }> = {
    fig1: { bytes: fig1Jpg, type: 'jpg', w: 460, h: 345 },
    fig2: { bytes: fig2Png, type: 'png', w: 540, h: 228 },
    fig3: { bytes: fig3Png, type: 'png', w: 540, h: 270 },
    fig4: { bytes: fig4Png, type: 'png', w: 540, h: 236 },
  };

  const processTable = new Table({
    width: { size: 100, type: WidthType.PERCENTAGE },
    rows: [
      new TableRow({
        children: [
          makeCell('教学环节与时长', { widthPct: 14, bold: true, fill: COLOR_NAVY, color: 'FFFFFF' }),
          makeCell('教学目标对应', { widthPct: 15, bold: true, fill: COLOR_NAVY, color: 'FFFFFF' }),
          makeCell('学习活动（预设教师话语、提问、学生回答与实景/数据图示）', { widthPct: 53, bold: true, fill: COLOR_NAVY, color: 'FFFFFF' }),
          makeCell('效果评价（嵌入过程）', { widthPct: 18, bold: true, fill: COLOR_NAVY, color: 'FFFFFF' }),
        ],
      }),
      ...LESSON_PROCESS_OPTIMIZED.map((step) => {
        const activityParagraphs: Paragraph[] = [
          p(step.teacherAndStudentActivity, {
            size: 19,
            spacingBefore: 40,
            spacingAfter: 60,
            line: 290,
          }),
        ];
        if (step.figureKey && step.figureCaption) {
          const fig = figureMap[step.figureKey];
          activityParagraphs.push(
            ...imageParagraph(fig.bytes, fig.type, fig.w * 0.72, fig.h * 0.72, step.figureCaption)
          );
        }

        return new TableRow({
          children: [
            makeCell(`${step.phase}\n${step.duration}`, {
              widthPct: 14,
              bold: true,
              fill: COLOR_SOFT_BG,
            }),
            makeCell(step.goalRef, { widthPct: 15 }),
            makeCell(activityParagraphs, { widthPct: 53 }),
            makeCell(step.evaluation, { widthPct: 18 }),
          ],
        });
      }),
    ],
  });

  const rubricTable = new Table({
    width: { size: 100, type: WidthType.PERCENTAGE },
    rows: [
      new TableRow({
        children: [
          makeCell('评价维度', { widthPct: 16, bold: true, fill: COLOR_NAVY, color: 'FFFFFF' }),
          makeCell('核心观测指标与工具', { widthPct: 30, bold: true, fill: COLOR_NAVY, color: 'FFFFFF' }),
          makeCell('☆☆☆（优秀）', { widthPct: 18, bold: true, fill: COLOR_NAVY, color: 'FFFFFF' }),
          makeCell('☆☆（良好）', { widthPct: 18, bold: true, fill: COLOR_NAVY, color: 'FFFFFF' }),
          makeCell('☆（合格）', { widthPct: 18, bold: true, fill: COLOR_NAVY, color: 'FFFFFF' }),
        ],
      }),
      ...LESSON_RUBRIC_OPTIMIZED.map(
        (r) =>
          new TableRow({
            children: [
              makeCell(r.dimension, { widthPct: 16, bold: true, fill: COLOR_HEADER_BG }),
              makeCell(`${r.indicator}\n【方式】${r.tool}`, { widthPct: 30 }),
              makeCell(r.level3, { widthPct: 18 }),
              makeCell(r.level2, { widthPct: 18 }),
              makeCell(r.level1, { widthPct: 18 }),
            ],
          })
      ),
    ],
  });

  const doc = new Document({
    ...buildRunningHeaderFooter(
      `${meta.textbookVersion}${meta.gradeTerm} · 4.3《用数据说话》教学设计`
    ),
    sections: [
      {
        children: [
          p(
            `${meta.textbookVersion}${meta.gradeTerm}信息科技上册\n第4单元 4.3《监测绿植土壤湿度——物联网数据呈现（用数据说话）》教学设计`,
            {
              bold: true,
              size: 28,
              color: COLOR_NAVY,
              align: AlignmentType.CENTER,
              spacingBefore: 20,
              spacingAfter: 120,
            }
          ),
          p(
            `申报专题：${meta.topic}\n申报教师：${meta.teacherName}（${meta.schoolName}，${meta.teacherTitle}）\n课时安排：第4单元第3课时（校本迁移拓展示范课，${meta.duration}，其中学生有效动手实践28分钟，占比70%）`,
            { size: 19, color: COLOR_MUTED, align: AlignmentType.CENTER, spacingAfter: 160 }
          ),

          sectionTitle('一、对应课标要求'),
          p(
            '本课依据《义务教育信息科技课程标准（2022年版）》第四学段（7—9年级）“物联网实践与探索”模块及“数据与编码”核心理念设计。课标强调在真实问题情境中引导学生体验数据采集、清洗、分析与可视化呈现全流程，要求学生“能选用恰当的工具对真实数据进行整理、清洗与多维呈现，合理解释数据背后的规律并支持科学决策”，同时在人机协同与数据应用中践行社会主义核心价值观，树立法治与伦理意识，严守个人数据安全与隐私边界。'
          ),

          sectionTitle('二、教材分析（含人工智能应用规范）'),
          p(
            '1. 单元位置与前后衔接：本课位于第4单元《实现智能绿植养护——物联网数据使用》第3课时，对应教材“4.3 监测绿植土壤湿度——物联网数据呈现”。在前两课时理解“传感器阈值控制（4.1）”和“网络指令回传与伴随式日志存储（4.2）”的基础上，本课将“呈现土壤湿度连续变化趋势”的物联数据思维真实迁移至校园智慧学习场景，为第4课时“数据分析预测与隐私脱敏（4.4）”奠定实证与技术基础。\n2. 核心素养功能价值：摒弃“用静态虚构气温表画图”的传统教法，让学生亲自清洗并可视化自己课堂实时产生的“伴随式行为数据”，把抽象的“数据清洗”“双轴建模”转化为记录自身努力的“有温度的证据”，促进信息意识与计算思维深度内化。\n3. 技术实现与生成式AI应用规范：依托校本局域网轻量化教学平台（单台淘汰旧主机部署，原始数据不出校园网），异步协同大语言模型API实施“苏格拉底式启发辅导”。系统提示词与课堂规则明确约束生成式AI“不直接给出习题答案、不替代学生逻辑推演、仅进行分步反问引导”，确保AI作为安全合规的认知脚手架服务课堂教学。'
          ),

          sectionTitle('三、学情分析'),
          p(
            '1. 知识经验与技能分层：授课对象为农村中学八年级学生，前期已掌握电子表格基本录入与简单统计，但面对平台真实导出的CSV日志时，普遍缺乏对“时间倒序排列”和“文本型数字无法直接绘图”的系统清洗经验，尚未建立用“次坐标轴”解决不同量纲同图呈现的建模思想。课堂据此设置“基础层（单轴得分图保底）+ 进阶层（双轴组合图挑战）”弹性分层目标。\n2. 思维特点与困难预判：八年级学生对AI对话与个人表现数据充满好奇，但在面对概念自测反复出错时易出现畏难焦躁甚至盲目乱点提交。为此，课堂引入“AI苏格拉底式教练”营造低心理威胁的安全试错环境，并在成图后引导学生科学归因波峰波谷，培养求真务实、不畏挫折的科学品质。'
          ),

          sectionTitle('四、教学目标'),
          p(
            '在本课学习结束时，学生能够：\n1. 信息意识：通过平台交互自测与CSV日志导出，理解“伴随式数据”的产生过程，树立“用真实客观数据说话”的实证意识。\n2. 计算思维：独立完成对原始CSV日志按完成时间【升序排序】、重建序号及【文本转数值】清洗（数值列全部规范右对齐）；针对“得分”与“总用时”量纲悬殊特征，正确选用并设置“次坐标轴”完成双轴组合折线图建模。\n3. 数字化学习与创新：在AI助手苏格拉底式启发下自主攻克概念卡点，经历“设计—实现—调试—优化”完整过程，创作三要素齐全、可读性强的个人学习轨迹波动图（课尾即时测评技能达标率预期≥90%）。\n4. 信息社会责任：明确伴随式数据隐私边界，在课堂展示与作业导出前主动将真实姓名匿名脱敏为“学号或代号”；客观看待AI助教辅助边界，杜绝盲从。'
          ),

          sectionTitle('五、教学重难点'),
          p(
            '• 教学重点：利用电子表格完成原始CSV伴随式数据的清洗预处理（升序重排与文本转数值），并规范绘制“得分与总用时”双轴组合折线图。\n• 教学难点：理解“文本型数字”导致图表绘制异常的机理；准确设置“次坐标轴”破除量纲压制，并能结合个人作答心路科学解读曲线中的波峰与波谷。'
          ),

          sectionTitle('六、教学创新点'),
          p(
            '1. 素材与评价双创新——从“静态虚拟练习”转向“伴随式过程数据画像”：以学生当堂交互自测真实沉淀的行为数据作为一手探究素材，“所做即所得”，用个人双轴成长曲线替代冰冷的单一分数评判。\n2. 轻量化双师协同创新——“AI启发保底 + 靶向助教拔高”：在零追加硬件成本的局域网环境下，AI承担大班额下个性化苏格拉底纠错，教师依托后台【智能靶向助教】迅速定位全班56%共性卡点开展1.5分钟精准补救精讲。\n3. AI伦理自然融入创新：将“数据不出内网、展示前匿名脱敏、拒绝AI直接代答”自然嵌入操作规则与必做作业，落地数字公民培养。'
          ),

          sectionTitle('七、教学过程'),
          processTable,
          subTitle('【设计意图与“教—学—评”一致性说明】'),
          p(
            '本教学过程彻底打破“教师先演示半节课、学生机械照搬操作”的传统模式，将40分钟课堂科学划分为“情境导入（4分钟）→ 人机自测留痕（13分钟）→ 数据清洗预处理（5分钟）→ 分层双轴建模（10分钟）→ 轨迹解码与靶向补救（5分钟）→ 闭环评价与伦理升华（3分钟）”。其中学生亲历“设计—实现—调试—优化”的有效动手实践时间达28分钟（占全课70%），远超新课标项目实践课时占比（≥50%）要求；将同桌互检、投屏解说与教师1.5分钟靶向补救无缝嵌入，切实落实“教—学—评”一体化。'
          ),

          sectionTitle('八、学习评价设计'),
          p(
            '本课坚持过程性评价与表现性评价并重，构建“平台无感伴随量化评价（时间序列日志）+ 教师巡视诊断 + 同桌互检与三维星级自评互评量表”嵌入式评价体系，做到以评促学、不中断探究进程：'
          ),
          rubricTable,

          sectionTitle('九、板书设计'),
          ...imageParagraph(
            fig5Png,
            'png',
            540,
            236,
            '图5　《用数据说话：基于伴随式数据的学习轨迹分析与可视化》板书设计与四阶思维路径图'
          ),
          p(
            '板书设计说明：板书随课堂任务推进逐阶生成，以“1. 产数留痕 → 2. 数据清洗 → 3. 图形建模 → 4. 循证决策”四阶横向路径呈现知识建构脉络，突出“文本转数值”与“次坐标轴破除量纲差”两大关键思维节点，清晰映射学生从“工具操作”走向“数据赋能自我成长”的素养跃迁。'
          ),

          sectionTitle('十、特色学习资源分析、技术手段应用'),
          p(
            '1. 物理硬件环境：普通农村中学计算机教室；1台校内淘汰主机改造而成的轻量化局域网应用服务器（零硬件追加经费，易于向全国同类及薄弱学校推广）。\n2. 软件与虚拟资源：校本局域网智慧教学平台（自建本地数据库无感记录学生日志，异步调用大模型API实现苏格拉底式启发及教师端“智能靶向助教”错因归因）；标准电子表格软件（Excel / WPS表格）及主流浏览器。\n3. 校本支架资源：自编配套《学生课堂学习任务单》（含清洗三步法图示支架、故障排查提示与星级自评量表）。'
          ),

          sectionTitle('十一、教学反思（含人工智能伦理风险与专项保障）'),
          p(
            '1. 目标达成与“有温度的数据”育人成效反思\n对照八年级学情预设与课尾问卷实时反馈，本课以学生当堂生成的伴随式行为数据替代虚构素材，取得了远超预期的效果。以班级基础相对薄弱的小张同学为例，其在平台中留下了16次递进答题轨迹：第1次耗时285秒、得分40分；第5次因连续受挫焦虑仅用3秒盲点提交，得分骤跌至20分；经教师引导借助AI逐步理清思路，第9次强势拿到100分，并在后续轮次启用“只做错题”模式实现4秒高效通关。当他将自己清洗并绘制的双轴折线图投屏解说时，全班深受触动。双轴轨迹可视化让努力与改进清晰可见，真正实现了发展性过程评价。\n2. 轻量化双师协同的教研与推广价值反思\n在40—50人的大班额机房中，单靠教师巡视难以兼顾全体学生卡壳。本课利用淘汰旧主机搭建内网平台并接入大模型，让AI充当耐心的“苏格拉底式私人教练”托底，教师依托【智能靶向助教】迅速锁定全班正确率最低（仅56%）的《数据分析生命周期》开展1.5分钟精准精讲，为农村及薄弱中学低成本落地新课标提供了可复制范式。\n3. 人工智能潜在伦理风险、教育引导、合规保障与素养成效观察\n• 潜在伦理风险点：① 生成式AI直接代答引发思维惰性；② 学生课堂行为与成绩日志暴露于公网导致个人隐私泄露；③ 个别学生盲从AI表述而丧失独立判断。\n• 教育引导与合规保障措施：技术层面实现“所有原始日志留存校园内网本地库、异步脱敏请求AI接口”；指令层面通过系统提示词严格限定AI仅作苏格拉底反问启发；课堂组织上在投屏展示（如小张案例）前充分征得同意并做匿名代称处理，在必做作业中强制要求将姓名替换为学号或代号。\n• 素养培育成效观察：课尾实时问卷及作业反馈显示，90%以上学生掌握核心清洗与双轴绘图技能，能够理性辨析AI局限性并在分享前主动脱敏，切实养成客观求真与护卫隐私的数字公民品质。\n4. 单元持续改进策略\n部分基础薄弱学生在手动完成CSV“文本转数值”清洗时耗时略多。在后续第4课时（4.4 物联网数据分析与脱敏实践）中，我将直接承接本课导出的个人数据文件，引导学生进一步体验敏感字段脱敏规范并初探自动化清洗脚本，把精力逐步释放到更深层次的数据趋势洞察与预测上。'
          ),

          sectionTitle('十二、作业设计'),
          p(
            '整体设计意图：紧扣课标对数据解读与隐私保护的要求，检测学生对双轴可视化建模及自我反思迁移的掌握情况；充分兼顾农村初中学生居家终端条件差异，实行难度分级与“必做+选做”弹性配置。'
          ),
          p(
            '1.【必做作业｜基础巩固级 · 预计10分钟】完善个人“学习轨迹诊断卡”\n• 内容与要求：在课堂提交的个人双轴组合折线图下方，撰写约100字的《学习诊断反思微报告》，重点分析图中“最大波峰”或“最低波谷”出现时的具体思考状态与后续纠错策略。\n• 安全与操作规范：导出图表图片前，务必将表格与图表标题中的个人真实姓名替换为“学号或代号”，养成数据发布前先做匿名脱敏处理的良好习惯。\n• 农村终端适配方案：居家无电脑条件的学生可于课尾机房预留时段或利用纸质《学习任务单》背面直接完成图表旁批微报告。\n\n2.【选做作业｜能力拓展级 · 预计15分钟】迁移绘制生活/物联双轴数据图\n• 内容与要求：呼应本单元第1课时“智能绿植养护”主题或日常学习生活，收集连续7天包含两个不同量纲的真实数据（如“每日环境温度与土壤湿度变化”，或“每日课外阅读时长与记忆默写正确率”），利用电子表格完成异常行剔除与格式清洗，绘制双轴组合折线图并写出一句基于数据趋势的科学建议。\n• 难度说明：需自主识别并清洗空白行、异常值与文本数字，适合学有余力且具备居家电脑操作条件的学生拓展提升。'
          ),
        ],
      },
    ],
  });

  return validateDocxBlob(doc);
}
