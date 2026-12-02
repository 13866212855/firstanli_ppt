import PptxGenJS from 'pptxgenjs';
import {
  COMPETITION_RUBRIC,
  DeckMetadata,
  DIAGNOSTIC_TOPICS,
  DIRTY_CSV_SAMPLE,
  SlideData,
  XIAO_ZHANG_ATTEMPTS,
} from './presentation-data';

const FONT = 'Microsoft YaHei';

const C = {
  bg: 'F8FAFC',
  white: 'FFFFFF',
  navy: '1E3A8A',
  blue: '1D4ED8',
  blueSoft: 'EFF6FF',
  teal: '0D9488',
  tealSoft: 'F0FDFA',
  coral: 'DC2626',
  coralSoft: 'FEF2F2',
  amber: 'D97706',
  amberSoft: 'FFFBEB',
  ink: '0F172A',
  slate: '334155',
  muted: '64748B',
  border: 'CBD5E1',
  borderLight: 'E2E8F0',
};

export interface PptxImageAssets {
  coverImg: string | null;
  classroomImg: string | null;
}

function addSlideChrome(
  pptx: PptxGenJS,
  slide: PptxGenJS.Slide,
  data: SlideData,
  meta: DeckMetadata,
  displayNumber: number,
  totalSlides: number
) {
  slide.background = { color: C.bg };

  slide.addShape(pptx.ShapeType.rect, {
    x: 0,
    y: 0,
    w: 13.333,
    h: 0.08,
    fill: { color: C.navy },
    line: { color: C.navy, width: 0 },
  });

  slide.addText(data.kicker, {
    x: 0.65,
    y: 0.24,
    w: 9.2,
    h: 0.3,
    fontFace: FONT,
    fontSize: 10.5,
    bold: true,
    color: C.blue,
    valign: 'middle',
  });

  slide.addText(`${data.category} · ${data.durationTag}`, {
    x: 9.9,
    y: 0.24,
    w: 2.78,
    h: 0.3,
    fontFace: FONT,
    fontSize: 10,
    color: C.muted,
    align: 'right',
    valign: 'middle',
  });

  slide.addText(data.title, {
    x: 0.65,
    y: 0.56,
    w: 12.03,
    h: 0.52,
    fontFace: FONT,
    fontSize: 22,
    bold: true,
    color: C.ink,
    valign: 'middle',
  });

  slide.addText(data.subtitle, {
    x: 0.65,
    y: 1.08,
    w: 12.03,
    h: 0.34,
    fontFace: FONT,
    fontSize: 12,
    color: C.slate,
    valign: 'middle',
  });

  slide.addShape(pptx.ShapeType.line, {
    x: 0.65,
    y: 1.48,
    w: 12.03,
    h: 0,
    line: { color: C.borderLight, width: 1 },
  });

  slide.addShape(pptx.ShapeType.line, {
    x: 0.65,
    y: 7.04,
    w: 12.03,
    h: 0,
    line: { color: C.borderLight, width: 0.75 },
  });

  slide.addText(
    `${meta.textbookVersion}${meta.gradeTerm} · ${meta.lessonTitle} · 汇报人：${meta.teacherName}（${meta.schoolName}）`,
    {
      x: 0.65,
      y: 7.1,
      w: 10.4,
      h: 0.28,
      fontFace: FONT,
      fontSize: 9.5,
      color: C.muted,
    }
  );

  slide.addText(
    `${String(displayNumber).padStart(2, '0')} / ${String(totalSlides).padStart(2, '0')}`,
    {
      x: 11.2,
      y: 7.1,
      w: 1.48,
      h: 0.28,
      fontFace: FONT,
      fontSize: 9.5,
      bold: true,
      color: C.navy,
      align: 'right',
    }
  );
}

function attachSpeakerNotes(slide: PptxGenJS.Slide, data: SlideData) {
  const parts: string[] = [];
  if (data.teacherPrompt) {
    parts.push(`【预设教师话语与提问】\n${data.teacherPrompt}`);
  }
  if (data.studentResponse) {
    parts.push(`【预设学生回答/表现】\n${data.studentResponse}`);
  }
  parts.push(`【教学实施备注】\n${data.speakerNotes}`);
  parts.push(`【一等奖评审对标】\n${data.rubricAlignment}`);
  slide.addNotes(parts.join('\n\n'));
}

function buildCoverSlide(
  pptx: PptxGenJS,
  slide: PptxGenJS.Slide,
  data: SlideData,
  meta: DeckMetadata,
  coverImg: string | null
) {
  slide.background = { color: C.white };

  slide.addShape(pptx.ShapeType.rect, {
    x: 0,
    y: 0,
    w: 0.18,
    h: 7.5,
    fill: { color: C.navy },
    line: { color: C.navy, width: 0 },
  });

  slide.addText(meta.competitionName, {
    x: 0.72,
    y: 0.55,
    w: 7.2,
    h: 0.34,
    fontFace: FONT,
    fontSize: 12,
    bold: true,
    color: C.blue,
  });

  slide.addText(meta.organizer, {
    x: 0.72,
    y: 0.88,
    w: 7.4,
    h: 0.28,
    fontFace: FONT,
    fontSize: 10,
    color: C.muted,
  });

  slide.addText(data.title, {
    x: 0.72,
    y: 1.55,
    w: 7.1,
    h: 1.55,
    fontFace: FONT,
    fontSize: 30,
    bold: true,
    color: C.ink,
    valign: 'top',
    lineSpacingMultiple: 1.2,
  });

  slide.addText(data.subtitle, {
    x: 0.72,
    y: 3.18,
    w: 7.0,
    h: 0.78,
    fontFace: FONT,
    fontSize: 13.5,
    color: C.slate,
    lineSpacingMultiple: 1.3,
  });

  slide.addShape(pptx.ShapeType.roundRect, {
    x: 0.72,
    y: 4.25,
    w: 7.0,
    h: 2.35,
    rectRadius: 0.08,
    fill: { color: C.bg },
    line: { color: C.borderLight, width: 1 },
  });

  const rows: PptxGenJS.TableRow[] = [
    [
      { text: '申报专题', options: { bold: true, color: C.navy, fontFace: FONT, fontSize: 11 } },
      { text: meta.topic, options: { color: C.ink, fontFace: FONT, fontSize: 11 } },
    ],
    [
      { text: '申报教师', options: { bold: true, color: C.navy, fontFace: FONT, fontSize: 11 } },
      { text: `${meta.teacherName}（${meta.teacherTitle}）`, options: { color: C.ink, fontFace: FONT, fontSize: 11 } },
    ],
    [
      { text: '工作单位', options: { bold: true, color: C.navy, fontFace: FONT, fontSize: 11 } },
      { text: meta.schoolName, options: { color: C.ink, fontFace: FONT, fontSize: 11 } },
    ],
    [
      { text: '课时安排', options: { bold: true, color: C.navy, fontFace: FONT, fontSize: 11 } },
      { text: `${meta.duration} · 学生有效动手实践占比 70%（28分钟）`, options: { color: C.teal, bold: true, fontFace: FONT, fontSize: 11 } },
    ],
  ];

  slide.addTable(rows, {
    x: 0.92,
    y: 4.42,
    w: 6.6,
    colW: [1.3, 5.3],
    rowH: [0.48, 0.48, 0.48, 0.48],
    border: { type: 'solid', color: C.borderLight, pt: 0.5 },
    valign: 'middle',
  });

  slide.addShape(pptx.ShapeType.roundRect, {
    x: 8.05,
    y: 0.68,
    w: 4.72,
    h: 5.92,
    rectRadius: 0.1,
    fill: { color: C.bg },
    line: { color: C.borderLight, width: 1 },
  });

  if (coverImg) {
    slide.addImage({
      data: coverImg,
      x: 8.2,
      y: 0.86,
      w: 4.42,
      h: 2.5,
    });
  }

  slide.addText('核心设计理念：所做即所得，让过程成长被看见', {
    x: 8.22,
    y: 3.55,
    w: 4.38,
    h: 0.42,
    fontFace: FONT,
    fontSize: 12.5,
    bold: true,
    color: C.navy,
  });

  slide.addText(
    '• 真实素材：告别静态虚构数据，采集学生当堂伴随式CSV日志\n• 双轴建模：次坐标轴破除“得分-用时”量纲悬殊压制\n• AI双师闭环：零硬件预算盘活旧主机，苏格拉底启发+56%弱点靶向精讲\n• 科技向善：数据不出内网，全流程匿名脱敏培育数字公民素养',
    {
      x: 8.22,
      y: 4.02,
      w: 4.38,
      h: 2.38,
      fontFace: FONT,
      fontSize: 10.8,
      color: C.slate,
      lineSpacingMultiple: 1.45,
      valign: 'top',
    }
  );

  slide.addText('2024版义务教育教材配套教学指南 · 模板3：教学课件', {
    x: 0.72,
    y: 6.95,
    w: 11.9,
    h: 0.3,
    fontFace: FONT,
    fontSize: 10,
    color: C.muted,
  });
}

function buildUnitProgressionSlide(pptx: PptxGenJS, slide: PptxGenJS.Slide, data: SlideData) {
  const cardW = 2.82;
  const gap = 0.25;
  const startX = 0.65;
  const cardY = 1.75;
  const cardH = 3.55;

  data.bullets.forEach((b, idx) => {
    const x = startX + idx * (cardW + gap);
    const isCore = idx === 2;
    slide.addShape(pptx.ShapeType.roundRect, {
      x,
      y: cardY,
      w: cardW,
      h: cardH,
      rectRadius: 0.08,
      fill: { color: isCore ? C.blueSoft : C.white },
      line: { color: isCore ? C.blue : C.border, width: isCore ? 1.8 : 1 },
    });

    slide.addText(`0${idx + 1}`, {
      x: x + 0.18,
      y: cardY + 0.18,
      w: 0.55,
      h: 0.32,
      fontFace: FONT,
      fontSize: 14,
      bold: true,
      color: isCore ? C.blue : C.teal,
    });

    slide.addText(b.label, {
      x: x + 0.18,
      y: cardY + 0.56,
      w: cardW - 0.36,
      h: 0.65,
      fontFace: FONT,
      fontSize: 13.5,
      bold: true,
      color: isCore ? C.navy : C.ink,
      valign: 'top',
    });

    slide.addShape(pptx.ShapeType.line, {
      x: x + 0.18,
      y: cardY + 1.28,
      w: cardW - 0.36,
      h: 0,
      line: { color: C.borderLight, width: 0.75 },
    });

    slide.addText(b.detail, {
      x: x + 0.18,
      y: cardY + 1.42,
      w: cardW - 0.36,
      h: 1.95,
      fontFace: FONT,
      fontSize: 11,
      color: C.slate,
      lineSpacingMultiple: 1.38,
      valign: 'top',
    });
  });

  slide.addShape(pptx.ShapeType.roundRect, {
    x: 0.65,
    y: 5.56,
    w: 12.03,
    h: 1.25,
    rectRadius: 0.08,
    fill: { color: C.tealSoft },
    line: { color: C.teal, width: 1 },
  });

  slide.addText(data.calloutTitle || '单元核心迁移逻辑', {
    x: 0.88,
    y: 5.68,
    w: 11.5,
    h: 0.32,
    fontFace: FONT,
    fontSize: 12.5,
    bold: true,
    color: C.teal,
  });

  slide.addText(data.calloutBody || '', {
    x: 0.88,
    y: 6.02,
    w: 11.5,
    h: 0.68,
    fontFace: FONT,
    fontSize: 11.5,
    color: C.ink,
    lineSpacingMultiple: 1.3,
  });
}

function buildGoalsLearnersSlide(pptx: PptxGenJS, slide: PptxGenJS.Slide, data: SlideData) {
  const boxW = 3.72;
  const boxH = 2.38;
  const gapX = 0.22;
  const gapY = 0.22;

  data.bullets.slice(0, 4).forEach((b, idx) => {
    const col = idx % 2;
    const row = Math.floor(idx / 2);
    const x = 0.65 + col * (boxW + gapX);
    const y = 1.72 + row * (boxH + gapY);

    slide.addShape(pptx.ShapeType.roundRect, {
      x,
      y,
      w: boxW,
      h: boxH,
      rectRadius: 0.08,
      fill: { color: C.white },
      line: { color: C.border, width: 1 },
    });

    slide.addText(b.label, {
      x: x + 0.2,
      y: y + 0.18,
      w: boxW - 0.4,
      h: 0.36,
      fontFace: FONT,
      fontSize: 14,
      bold: true,
      color: C.navy,
    });

    slide.addText(b.detail, {
      x: x + 0.2,
      y: y + 0.62,
      w: boxW - 0.4,
      h: 1.56,
      fontFace: FONT,
      fontSize: 11.5,
      color: C.slate,
      lineSpacingMultiple: 1.4,
    });
  });

  slide.addShape(pptx.ShapeType.roundRect, {
    x: 8.55,
    y: 1.72,
    w: 4.13,
    h: 4.98,
    rectRadius: 0.08,
    fill: { color: C.blueSoft },
    line: { color: C.blue, width: 1 },
  });

  slide.addText('教学重难点与八年级学情应对', {
    x: 8.78,
    y: 1.92,
    w: 3.68,
    h: 0.38,
    fontFace: FONT,
    fontSize: 14,
    bold: true,
    color: C.navy,
  });

  slide.addText(
    '【教学重点】\n• 掌握原始CSV日志的完成时间升序排序与文本转数值清洗。\n• 规范绘制“得分与总用时”双轴组合折线图。\n\n【教学难点】\n• 理解“文本型数字”致绘图异常的机理。\n• 准确设置【次坐标轴】破除量纲压制，并科学解读曲线波峰波谷。\n\n【学情预判与破局策略】\n• 农村八年级学生遇概念卡壳易急躁盲点 → 引入“AI苏格拉底教练”提供安全试错环境，保障28分钟（70%）深度实操。',
    {
      x: 8.78,
      y: 2.38,
      w: 3.68,
      h: 4.12,
      fontFace: FONT,
      fontSize: 11,
      color: C.ink,
      lineSpacingMultiple: 1.38,
    }
  );
}

function buildHookMysterySlide(pptx: PptxGenJS, slide: PptxGenJS.Slide, data: SlideData) {
  slide.addShape(pptx.ShapeType.roundRect, {
    x: 0.65,
    y: 1.7,
    w: 7.25,
    h: 5.05,
    rectRadius: 0.08,
    fill: { color: C.white },
    line: { color: C.border, width: 1 },
  });

  slide.addText('神秘双轴成长曲线（已匿名脱敏 · 观察趋势猜含义）', {
    x: 0.88,
    y: 1.84,
    w: 6.8,
    h: 0.34,
    fontFace: FONT,
    fontSize: 12.5,
    bold: true,
    color: C.navy,
  });

  const labels = XIAO_ZHANG_ATTEMPTS.map((a) => `${a.attempt}`);
  const comboData: PptxGenJS.IChartMulti[] = [
    {
      type: pptx.ChartType.line,
      data: [{ name: '神秘蓝线（？）', labels, values: XIAO_ZHANG_ATTEMPTS.map((a) => a.score) }],
      options: {
        chartColors: [C.blue],
        secondaryValAxis: false,
        secondaryCatAxis: false,
        lineSize: 2.5,
        lineDataSymbol: 'circle',
        lineDataSymbolSize: 5,
      },
    },
    {
      type: pptx.ChartType.line,
      data: [{ name: '神秘红线（？）', labels, values: XIAO_ZHANG_ATTEMPTS.map((a) => a.durationSec) }],
      options: {
        chartColors: [C.coral],
        secondaryValAxis: true,
        secondaryCatAxis: true,
        lineSize: 2,
        lineDash: 'dash',
        lineDataSymbol: 'diamond',
        lineDataSymbolSize: 5,
      },
    },
  ];

  slide.addChart(comboData, undefined as unknown as PptxGenJS.OptsChartData[], {
    x: 0.85,
    y: 2.25,
    w: 6.85,
    h: 4.3,
    showLegend: true,
    legendPos: 't',
    legendFontFace: FONT,
    legendFontSize: 10,
    catAxes: [
      { catAxisTitle: '提交轮次', showCatAxisTitle: true, catAxisTitleFontFace: FONT, catAxisTitleFontSize: 10 },
      { secondaryCatAxis: true, catAxisHidden: true },
    ],
    valAxes: [
      {
        showValAxisTitle: true,
        valAxisTitle: '蓝线刻度',
        valAxisMinVal: 0,
        valAxisMaxVal: 100,
        valAxisTitleColor: C.blue,
        valAxisLabelColor: C.blue,
        valAxisTitleFontFace: FONT,
        valAxisTitleFontSize: 10,
      },
      {
        secondaryValAxis: true,
        showValAxisTitle: true,
        valAxisTitle: '红线刻度',
        valAxisMinVal: 0,
        valAxisMaxVal: 300,
        valAxisTitleColor: C.coral,
        valAxisLabelColor: C.coral,
        valAxisTitleFontFace: FONT,
        valAxisTitleFontSize: 10,
      },
    ],
  });

  slide.addShape(pptx.ShapeType.roundRect, {
    x: 8.15,
    y: 1.7,
    w: 4.53,
    h: 2.25,
    rectRadius: 0.08,
    fill: { color: C.blueSoft },
    line: { color: C.blue, width: 1 },
  });

  slide.addText('教师驱动提问', {
    x: 8.35,
    y: 1.84,
    w: 4.1,
    h: 0.3,
    fontFace: FONT,
    fontSize: 12,
    bold: true,
    color: C.navy,
  });

  slide.addText(data.teacherPrompt || '', {
    x: 8.35,
    y: 2.18,
    w: 4.1,
    h: 1.65,
    fontFace: FONT,
    fontSize: 10.5,
    color: C.ink,
    lineSpacingMultiple: 1.35,
  });

  data.bullets.forEach((b, idx) => {
    const y = 4.12 + idx * 0.9;
    slide.addShape(pptx.ShapeType.roundRect, {
      x: 8.15,
      y,
      w: 4.53,
      h: 0.8,
      rectRadius: 0.06,
      fill: { color: C.white },
      line: { color: C.borderLight, width: 1 },
    });
    slide.addText(b.label, {
      x: 8.32,
      y: y + 0.08,
      w: 4.2,
      h: 0.24,
      fontFace: FONT,
      fontSize: 11,
      bold: true,
      color: C.teal,
    });
    slide.addText(b.detail, {
      x: 8.32,
      y: y + 0.34,
      w: 4.2,
      h: 0.42,
      fontFace: FONT,
      fontSize: 10,
      color: C.slate,
    });
  });
}

function buildTask1SocraticSlide(
  pptx: PptxGenJS,
  slide: PptxGenJS.Slide,
  data: SlideData,
  classroomImg: string | null
) {
  data.bullets.forEach((b, idx) => {
    const y = 1.72 + idx * 1.16;
    slide.addShape(pptx.ShapeType.roundRect, {
      x: 0.65,
      y,
      w: 6.45,
      h: 1.02,
      rectRadius: 0.08,
      fill: { color: C.white },
      line: { color: C.border, width: 1 },
    });
    slide.addText(b.label, {
      x: 0.88,
      y: y + 0.12,
      w: 6.0,
      h: 0.28,
      fontFace: FONT,
      fontSize: 13,
      bold: true,
      color: C.navy,
    });
    slide.addText(b.detail, {
      x: 0.88,
      y: y + 0.44,
      w: 6.0,
      h: 0.48,
      fontFace: FONT,
      fontSize: 11,
      color: C.slate,
      lineSpacingMultiple: 1.3,
    });
  });

  slide.addShape(pptx.ShapeType.roundRect, {
    x: 0.65,
    y: 5.26,
    w: 6.45,
    h: 1.5,
    rectRadius: 0.08,
    fill: { color: C.amberSoft },
    line: { color: C.amber, width: 1 },
  });

  slide.addText('课堂操作约定与AI使用规则', {
    x: 0.88,
    y: 5.38,
    w: 6.0,
    h: 0.28,
    fontFace: FONT,
    fontSize: 12,
    bold: true,
    color: C.amber,
  });

  slide.addText(data.teacherPrompt || '', {
    x: 0.88,
    y: 5.7,
    w: 6.0,
    h: 0.96,
    fontFace: FONT,
    fontSize: 10.8,
    color: C.ink,
    lineSpacingMultiple: 1.35,
  });

  slide.addShape(pptx.ShapeType.roundRect, {
    x: 7.35,
    y: 1.72,
    w: 5.33,
    h: 5.04,
    rectRadius: 0.08,
    fill: { color: C.white },
    line: { color: C.border, width: 1 },
  });

  if (classroomImg) {
    slide.addImage({
      data: classroomImg,
      x: 7.53,
      y: 1.88,
      w: 4.97,
      h: 3.45,
    });
  }

  slide.addText('图1 · 校本局域网智慧平台人机对话自测实景（建议可替换为本校实拍图）', {
    x: 7.53,
    y: 5.42,
    w: 4.97,
    h: 0.36,
    fontFace: FONT,
    fontSize: 10,
    bold: true,
    color: C.navy,
  });

  slide.addText(
    '轻量化部署：1台校内淘汰主机运行局域网服务，异步协同大模型API，行为日志本地存储不出校园网，兼顾安全与零硬件成本。',
    {
      x: 7.53,
      y: 5.8,
      w: 4.97,
      h: 0.82,
      fontFace: FONT,
      fontSize: 10.5,
      color: C.slate,
      lineSpacingMultiple: 1.35,
    }
  );
}

function buildCsvDiagnosisSlide(pptx: PptxGenJS, slide: PptxGenJS.Slide, data: SlideData) {
  slide.addText('清洗前：平台导出的原始CSV日志（存在倒序+文本数字）', {
    x: 0.65,
    y: 1.66,
    w: 5.85,
    h: 0.32,
    fontFace: FONT,
    fontSize: 12,
    bold: true,
    color: C.coral,
  });

  const dirtyRows: PptxGenJS.TableRow[] = [
    [
      { text: '完成时间(倒序)', options: { bold: true, fill: { color: C.coralSoft }, color: C.coral, fontFace: FONT, fontSize: 10 } },
      { text: '得分(文本)', options: { bold: true, fill: { color: C.coralSoft }, color: C.coral, fontFace: FONT, fontSize: 10 } },
      { text: '用时(文本)', options: { bold: true, fill: { color: C.coralSoft }, color: C.coral, fontFace: FONT, fontSize: 10 } },
      { text: '问题诊断', options: { bold: true, fill: { color: C.coralSoft }, color: C.coral, fontFace: FONT, fontSize: 10 } },
    ],
    ...DIRTY_CSV_SAMPLE.map((r) => [
      { text: r.finishTime, options: { fontFace: FONT, fontSize: 10, color: C.ink, align: 'left' as const } },
      { text: r.scoreRaw, options: { fontFace: FONT, fontSize: 10, color: C.coral, align: 'left' as const } },
      { text: r.durationRaw, options: { fontFace: FONT, fontSize: 10, color: C.coral, align: 'left' as const } },
      { text: '左对齐·不可绘图', options: { fontFace: FONT, fontSize: 9.5, color: C.muted } },
    ]),
  ];

  slide.addTable(dirtyRows, {
    x: 0.65,
    y: 2.04,
    w: 5.85,
    colW: [1.45, 1.3, 1.3, 1.8],
    rowH: [0.42, 0.44, 0.44, 0.44, 0.44, 0.44],
    border: { type: 'solid', color: C.border, pt: 0.6 },
    fill: { color: C.white },
    valign: 'middle',
  });

  slide.addText('清洗后：时间升序重排 + 文本转数值（规范右对齐）', {
    x: 6.82,
    y: 1.66,
    w: 5.85,
    h: 0.32,
    fontFace: FONT,
    fontSize: 12,
    bold: true,
    color: C.teal,
  });

  const cleanSample = [
    { seq: 1, time: '09:12:08', score: 40, dur: 285, status: '右对齐·可建模' },
    { seq: 5, time: '09:19:31', score: 20, dur: 3, status: '右对齐·低谷点' },
    { seq: 8, time: '09:26:01', score: 80, dur: 95, status: '右对齐·AI赋能' },
    { seq: 9, time: '09:27:19', score: 100, dur: 78, status: '右对齐·波峰' },
    { seq: 16, time: '09:29:08', score: 100, dur: 4, status: '右对齐·通关' },
  ];

  const cleanRows: PptxGenJS.TableRow[] = [
    [
      { text: '序号', options: { bold: true, fill: { color: C.tealSoft }, color: C.teal, fontFace: FONT, fontSize: 10 } },
      { text: '时间(升序)', options: { bold: true, fill: { color: C.tealSoft }, color: C.teal, fontFace: FONT, fontSize: 10 } },
      { text: '得分', options: { bold: true, fill: { color: C.tealSoft }, color: C.teal, fontFace: FONT, fontSize: 10, align: 'right' } },
      { text: '用时(秒)', options: { bold: true, fill: { color: C.tealSoft }, color: C.teal, fontFace: FONT, fontSize: 10, align: 'right' } },
      { text: '规范状态', options: { bold: true, fill: { color: C.tealSoft }, color: C.teal, fontFace: FONT, fontSize: 10 } },
    ],
    ...cleanSample.map((r) => [
      { text: `${r.seq}`, options: { fontFace: FONT, fontSize: 10, color: C.navy, bold: true, align: 'center' as const } },
      { text: r.time, options: { fontFace: FONT, fontSize: 10, color: C.ink } },
      { text: `${r.score}`, options: { fontFace: FONT, fontSize: 10, color: C.blue, bold: true, align: 'right' as const } },
      { text: `${r.dur}`, options: { fontFace: FONT, fontSize: 10, color: C.ink, align: 'right' as const } },
      { text: r.status, options: { fontFace: FONT, fontSize: 9.5, color: C.teal } },
    ]),
  ];

  slide.addTable(cleanRows, {
    x: 6.82,
    y: 2.04,
    w: 5.85,
    colW: [0.7, 1.25, 0.9, 1.05, 1.95],
    rowH: [0.42, 0.44, 0.44, 0.44, 0.44, 0.44],
    border: { type: 'solid', color: C.border, pt: 0.6 },
    fill: { color: C.white },
    valign: 'middle',
  });

  data.bullets.forEach((b, idx) => {
    const x = idx === 0 ? 0.65 : 6.82;
    slide.addShape(pptx.ShapeType.roundRect, {
      x,
      y: 4.98,
      w: 5.85,
      h: 1.75,
      rectRadius: 0.08,
      fill: { color: C.white },
      line: { color: C.border, width: 1 },
    });
    slide.addText(b.label, {
      x: x + 0.22,
      y: 5.14,
      w: 5.4,
      h: 0.34,
      fontFace: FONT,
      fontSize: 13.5,
      bold: true,
      color: C.navy,
    });
    slide.addText(b.detail, {
      x: x + 0.22,
      y: 5.54,
      w: 5.4,
      h: 1.05,
      fontFace: FONT,
      fontSize: 11.2,
      color: C.slate,
      lineSpacingMultiple: 1.4,
    });
  });
}

function buildCleaningStepsSlide(pptx: PptxGenJS, slide: PptxGenJS.Slide, data: SlideData) {
  const stepW = 3.78;
  const gap = 0.34;

  data.bullets.slice(0, 3).forEach((b, idx) => {
    const x = 0.65 + idx * (stepW + gap);
    slide.addShape(pptx.ShapeType.roundRect, {
      x,
      y: 1.78,
      w: stepW,
      h: 3.55,
      rectRadius: 0.08,
      fill: { color: C.white },
      line: { color: C.border, width: 1 },
    });

    slide.addShape(pptx.ShapeType.roundRect, {
      x: x + 0.22,
      y: 2.02,
      w: 0.72,
      h: 0.36,
      rectRadius: 0.06,
      fill: { color: idx === 2 ? C.teal : C.navy },
      line: { color: idx === 2 ? C.teal : C.navy, width: 0 },
    });

    slide.addText(`STEP ${idx + 1}`, {
      x: x + 0.22,
      y: 2.02,
      w: 0.72,
      h: 0.36,
      fontFace: FONT,
      fontSize: 10,
      bold: true,
      color: C.white,
      align: 'center',
      valign: 'middle',
    });

    slide.addText(b.label, {
      x: x + 0.22,
      y: 2.52,
      w: stepW - 0.44,
      h: 0.65,
      fontFace: FONT,
      fontSize: 14,
      bold: true,
      color: C.ink,
    });

    slide.addText(b.detail, {
      x: x + 0.22,
      y: 3.26,
      w: stepW - 0.44,
      h: 1.85,
      fontFace: FONT,
      fontSize: 11.5,
      color: C.slate,
      lineSpacingMultiple: 1.45,
    });
  });

  slide.addShape(pptx.ShapeType.roundRect, {
    x: 0.65,
    y: 5.6,
    w: 12.03,
    h: 1.2,
    rectRadius: 0.08,
    fill: { color: C.tealSoft },
    line: { color: C.teal, width: 1 },
  });

  slide.addText(data.calloutTitle || '同桌互检达标信号', {
    x: 0.9,
    y: 5.74,
    w: 11.5,
    h: 0.32,
    fontFace: FONT,
    fontSize: 13,
    bold: true,
    color: C.teal,
  });

  slide.addText(data.calloutBody || '', {
    x: 0.9,
    y: 6.1,
    w: 11.5,
    h: 0.58,
    fontFace: FONT,
    fontSize: 11.5,
    color: C.ink,
  });
}

function buildScaleConflictSlide(pptx: PptxGenJS, slide: PptxGenJS.Slide, data: SlideData) {
  const labels = XIAO_ZHANG_ATTEMPTS.map((a) => `${a.attempt}`);

  slide.addShape(pptx.ShapeType.roundRect, {
    x: 0.65,
    y: 1.72,
    w: 5.85,
    h: 3.45,
    rectRadius: 0.08,
    fill: { color: C.white },
    line: { color: C.coral, width: 1.2 },
  });

  slide.addText('错误示范：单纵轴合图（得分线被“压扁”在底部）', {
    x: 0.85,
    y: 1.84,
    w: 5.45,
    h: 0.3,
    fontFace: FONT,
    fontSize: 11.5,
    bold: true,
    color: C.coral,
  });

  slide.addChart(
    pptx.ChartType.line,
    [
      { name: '总用时（秒）', labels, values: XIAO_ZHANG_ATTEMPTS.map((a) => a.durationSec) },
      { name: '得分（被压扁）', labels, values: XIAO_ZHANG_ATTEMPTS.map((a) => a.score) },
    ],
    {
      x: 0.82,
      y: 2.18,
      w: 5.5,
      h: 2.85,
      chartColors: [C.coral, C.blue],
      showLegend: true,
      legendPos: 't',
      legendFontFace: FONT,
      legendFontSize: 9.5,
      valAxisMinVal: 0,
      valAxisMaxVal: 300,
    }
  );

  slide.addShape(pptx.ShapeType.roundRect, {
    x: 6.82,
    y: 1.72,
    w: 5.85,
    h: 3.45,
    rectRadius: 0.08,
    fill: { color: C.white },
    line: { color: C.teal, width: 1.2 },
  });

  slide.addText('正确破局：启用【次坐标轴】双轴分治清晰呈现', {
    x: 7.02,
    y: 1.84,
    w: 5.45,
    h: 0.3,
    fontFace: FONT,
    fontSize: 11.5,
    bold: true,
    color: C.teal,
  });

  const dualData: PptxGenJS.IChartMulti[] = [
    {
      type: pptx.ChartType.line,
      data: [{ name: '得分（左轴）', labels, values: XIAO_ZHANG_ATTEMPTS.map((a) => a.score) }],
      options: { chartColors: [C.blue], secondaryValAxis: false, secondaryCatAxis: false, lineSize: 2.2 },
    },
    {
      type: pptx.ChartType.line,
      data: [{ name: '总用时（右轴）', labels, values: XIAO_ZHANG_ATTEMPTS.map((a) => a.durationSec) }],
      options: { chartColors: [C.coral], secondaryValAxis: true, secondaryCatAxis: true, lineSize: 1.8, lineDash: 'dash' },
    },
  ];

  slide.addChart(dualData, undefined as unknown as PptxGenJS.OptsChartData[], {
    x: 6.98,
    y: 2.18,
    w: 5.5,
    h: 2.85,
    showLegend: true,
    legendPos: 't',
    legendFontFace: FONT,
    legendFontSize: 9.5,
    catAxes: [{}, { secondaryCatAxis: true, catAxisHidden: true }],
    valAxes: [
      { valAxisMinVal: 0, valAxisMaxVal: 100, valAxisLabelColor: C.blue },
      { secondaryValAxis: true, valAxisMinVal: 0, valAxisMaxVal: 300, valAxisLabelColor: C.coral },
    ],
  });

  data.bullets.forEach((b, idx) => {
    const x = idx === 0 ? 0.65 : 6.82;
    slide.addShape(pptx.ShapeType.roundRect, {
      x,
      y: 5.36,
      w: 5.85,
      h: 1.44,
      rectRadius: 0.08,
      fill: { color: idx === 0 ? C.white : C.blueSoft },
      line: { color: idx === 0 ? C.border : C.blue, width: 1 },
    });
    slide.addText(b.label, {
      x: x + 0.2,
      y: 5.5,
      w: 5.45,
      h: 0.3,
      fontFace: FONT,
      fontSize: 12.5,
      bold: true,
      color: C.navy,
    });
    slide.addText(b.detail, {
      x: x + 0.2,
      y: 5.84,
      w: 5.45,
      h: 0.85,
      fontFace: FONT,
      fontSize: 10.8,
      color: C.slate,
      lineSpacingMultiple: 1.35,
    });
  });
}

function buildDualAxisGuideSlide(pptx: PptxGenJS, slide: PptxGenJS.Slide, data: SlideData) {
  data.bullets.slice(0, 2).forEach((b, idx) => {
    const y = 1.74 + idx * 1.84;
    const isAdv = idx === 1;
    slide.addShape(pptx.ShapeType.roundRect, {
      x: 0.65,
      y,
      w: 5.85,
      h: 1.66,
      rectRadius: 0.08,
      fill: { color: isAdv ? C.blueSoft : C.white },
      line: { color: isAdv ? C.blue : C.border, width: isAdv ? 1.5 : 1 },
    });
    slide.addText(b.label, {
      x: 0.88,
      y: y + 0.18,
      w: 5.4,
      h: 0.34,
      fontFace: FONT,
      fontSize: 13.5,
      bold: true,
      color: isAdv ? C.navy : C.teal,
    });
    slide.addText(b.detail, {
      x: 0.88,
      y: y + 0.6,
      w: 5.4,
      h: 0.9,
      fontFace: FONT,
      fontSize: 11.2,
      color: C.slate,
      lineSpacingMultiple: 1.4,
    });
  });

  slide.addShape(pptx.ShapeType.roundRect, {
    x: 6.82,
    y: 1.74,
    w: 5.85,
    h: 3.5,
    rectRadius: 0.08,
    fill: { color: C.white },
    line: { color: C.border, width: 1 },
  });

  slide.addText(data.bullets[2]?.label || '图表美学与规范三要素', {
    x: 7.04,
    y: 1.94,
    w: 5.4,
    h: 0.36,
    fontFace: FONT,
    fontSize: 14,
    bold: true,
    color: C.navy,
  });

  slide.addText(
    '1. 图表主标题：简洁准确（例：学号08学习轨迹双轴变化图），禁用默认“图表标题”。\n\n2. 坐标轴规范：横轴标注“提交序号”，左纵轴标注“得分（分）”，右次纵轴标注“总用时（秒）”。\n\n3. 图例与视觉区分：实线与虚线/高对比色彩明确区分双维度，杜绝线条纠缠。',
    {
      x: 7.04,
      y: 2.42,
      w: 5.4,
      h: 2.6,
      fontFace: FONT,
      fontSize: 11.2,
      color: C.slate,
      lineSpacingMultiple: 1.38,
    }
  );

  slide.addShape(pptx.ShapeType.roundRect, {
    x: 0.65,
    y: 5.46,
    w: 12.03,
    h: 1.32,
    rectRadius: 0.08,
    fill: { color: C.amberSoft },
    line: { color: C.amber, width: 1 },
  });

  slide.addText(data.calloutTitle || '常见故障排查指南', {
    x: 0.88,
    y: 5.6,
    w: 11.5,
    h: 0.3,
    fontFace: FONT,
    fontSize: 12.5,
    bold: true,
    color: C.amber,
  });

  slide.addText(data.calloutBody || '', {
    x: 0.88,
    y: 5.96,
    w: 11.5,
    h: 0.68,
    fontFace: FONT,
    fontSize: 11.2,
    color: C.ink,
  });
}

function buildXiaoZhangChartSlide(pptx: PptxGenJS, slide: PptxGenJS.Slide, data: SlideData) {
  slide.addShape(pptx.ShapeType.roundRect, {
    x: 0.65,
    y: 1.68,
    w: 7.65,
    h: 5.1,
    rectRadius: 0.08,
    fill: { color: C.white },
    line: { color: C.border, width: 1 },
  });

  slide.addText('小张同学（已脱敏）16次递进自测“得分与总用时”双轴组合折线图', {
    x: 0.85,
    y: 1.82,
    w: 7.25,
    h: 0.34,
    fontFace: FONT,
    fontSize: 12.5,
    bold: true,
    color: C.navy,
  });

  const labels = XIAO_ZHANG_ATTEMPTS.map((a) => `第${a.attempt}次`);
  const comboData: PptxGenJS.IChartMulti[] = [
    {
      type: pptx.ChartType.line,
      data: [{ name: '得分（分）', labels, values: XIAO_ZHANG_ATTEMPTS.map((a) => a.score) }],
      options: {
        chartColors: [C.blue],
        secondaryValAxis: false,
        secondaryCatAxis: false,
        lineSize: 2.8,
        lineDataSymbol: 'circle',
        lineDataSymbolSize: 6,
      },
    },
    {
      type: pptx.ChartType.line,
      data: [{ name: '总用时（秒）', labels, values: XIAO_ZHANG_ATTEMPTS.map((a) => a.durationSec) }],
      options: {
        chartColors: [C.coral],
        secondaryValAxis: true,
        secondaryCatAxis: true,
        lineSize: 2.2,
        lineDash: 'dash',
        lineDataSymbol: 'diamond',
        lineDataSymbolSize: 6,
      },
    },
  ];

  slide.addChart(comboData, undefined as unknown as PptxGenJS.OptsChartData[], {
    x: 0.82,
    y: 2.2,
    w: 7.3,
    h: 4.42,
    showLegend: true,
    legendPos: 't',
    legendFontFace: FONT,
    legendFontSize: 10,
    catAxes: [
      { catAxisTitle: '提交序号（按时间升序）', showCatAxisTitle: true, catAxisTitleFontFace: FONT, catAxisTitleFontSize: 10, catAxisLabelFontSize: 9 },
      { secondaryCatAxis: true, catAxisHidden: true },
    ],
    valAxes: [
      {
        showValAxisTitle: true,
        valAxisTitle: '得分（分）',
        valAxisMinVal: 0,
        valAxisMaxVal: 100,
        valAxisMajorUnit: 20,
        valAxisTitleColor: C.blue,
        valAxisLabelColor: C.blue,
        valAxisTitleFontFace: FONT,
        valAxisTitleFontSize: 10,
      },
      {
        secondaryValAxis: true,
        showValAxisTitle: true,
        valAxisTitle: '总用时（秒）',
        valAxisMinVal: 0,
        valAxisMaxVal: 300,
        valAxisMajorUnit: 60,
        valAxisTitleColor: C.coral,
        valAxisLabelColor: C.coral,
        valAxisTitleFontFace: FONT,
        valAxisTitleFontSize: 10,
      },
    ],
  });

  data.bullets.slice(0, 4).forEach((b, idx) => {
    const y = 1.68 + idx * 0.94;
    const isValley = idx === 1;
    const isPeak = idx === 2;
    slide.addShape(pptx.ShapeType.roundRect, {
      x: 8.52,
      y,
      w: 4.16,
      h: 0.84,
      rectRadius: 0.06,
      fill: { color: isValley ? C.coralSoft : isPeak ? C.tealSoft : C.white },
      line: { color: isValley ? C.coral : isPeak ? C.teal : C.borderLight, width: 1 },
    });
    slide.addText(b.label, {
      x: 8.68,
      y: y + 0.08,
      w: 3.84,
      h: 0.24,
      fontFace: FONT,
      fontSize: 11,
      bold: true,
      color: isValley ? C.coral : isPeak ? C.teal : C.navy,
    });
    slide.addText(b.detail, {
      x: 8.68,
      y: y + 0.34,
      w: 3.84,
      h: 0.44,
      fontFace: FONT,
      fontSize: 9.8,
      color: C.ink,
    });
  });

  slide.addShape(pptx.ShapeType.roundRect, {
    x: 8.52,
    y: 5.46,
    w: 4.16,
    h: 1.32,
    rectRadius: 0.08,
    fill: { color: C.blueSoft },
    line: { color: C.blue, width: 1 },
  });

  slide.addText('小张同学自述与教师点睛', {
    x: 8.68,
    y: 5.56,
    w: 3.84,
    h: 0.26,
    fontFace: FONT,
    fontSize: 10.5,
    bold: true,
    color: C.navy,
  });

  slide.addText(
    '“波峰是深度思考的印记，低谷是焦虑盲从的警钟，趋平的高分线是掌握后的从容——过程比结果更有温度！”',
    {
      x: 8.68,
      y: 5.86,
      w: 3.84,
      h: 0.84,
      fontFace: FONT,
      fontSize: 10,
      color: C.ink,
      lineSpacingMultiple: 1.3,
    }
  );
}

function buildTargeted56Slide(pptx: PptxGenJS, slide: PptxGenJS.Slide, data: SlideData) {
  slide.addShape(pptx.ShapeType.roundRect, {
    x: 0.65,
    y: 1.72,
    w: 6.75,
    h: 5.02,
    rectRadius: 0.08,
    fill: { color: C.white },
    line: { color: C.border, width: 1 },
  });

  slide.addText('教师端【智能靶向助教】：全班首答知识点正确率归因统计', {
    x: 0.86,
    y: 1.86,
    w: 6.3,
    h: 0.32,
    fontFace: FONT,
    fontSize: 12,
    bold: true,
    color: C.navy,
  });

  slide.addChart(
    pptx.ChartType.bar,
    [
      {
        name: '全班首答正确率（%）',
        labels: DIAGNOSTIC_TOPICS.map((t) => t.shortLabel),
        values: DIAGNOSTIC_TOPICS.map((t) => t.accuracy),
      },
    ],
    {
      x: 0.84,
      y: 2.24,
      w: 6.35,
      h: 4.3,
      barDir: 'col',
      chartColors: [C.teal, C.teal, C.teal, C.coral, C.teal],
      showValue: true,
      dataLabelPosition: 'outEnd',
      dataLabelFontFace: FONT,
      dataLabelFontSize: 11,
      dataLabelColor: C.ink,
      showLegend: false,
      valAxisMinVal: 0,
      valAxisMaxVal: 100,
      valAxisMajorUnit: 20,
      catAxisLabelFontFace: FONT,
      catAxisLabelFontSize: 10,
    }
  );

  data.bullets.forEach((b, idx) => {
    const y = 1.72 + idx * 1.18;
    const isAlert = idx === 0;
    slide.addShape(pptx.ShapeType.roundRect, {
      x: 7.65,
      y,
      w: 5.03,
      h: 1.04,
      rectRadius: 0.08,
      fill: { color: isAlert ? C.coralSoft : C.white },
      line: { color: isAlert ? C.coral : C.border, width: isAlert ? 1.4 : 1 },
    });
    slide.addText(b.label, {
      x: 7.86,
      y: y + 0.12,
      w: 4.6,
      h: 0.28,
      fontFace: FONT,
      fontSize: 12.5,
      bold: true,
      color: isAlert ? C.coral : C.navy,
    });
    slide.addText(b.detail, {
      x: 7.86,
      y: y + 0.44,
      w: 4.6,
      h: 0.5,
      fontFace: FONT,
      fontSize: 10.5,
      color: C.ink,
    });
  });

  slide.addShape(pptx.ShapeType.roundRect, {
    x: 7.65,
    y: 5.3,
    w: 5.03,
    h: 1.44,
    rectRadius: 0.08,
    fill: { color: C.blueSoft },
    line: { color: C.blue, width: 1 },
  });

  slide.addText(data.calloutTitle || '大班额精准教学闭环', {
    x: 7.86,
    y: 5.42,
    w: 4.6,
    h: 0.28,
    fontFace: FONT,
    fontSize: 11.5,
    bold: true,
    color: C.navy,
  });

  slide.addText(data.calloutBody || '', {
    x: 7.86,
    y: 5.74,
    w: 4.6,
    h: 0.9,
    fontFace: FONT,
    fontSize: 10.5,
    color: C.ink,
    lineSpacingMultiple: 1.35,
  });
}

function buildClosingEthicsSlide(pptx: PptxGenJS, slide: PptxGenJS.Slide, data: SlideData) {
  slide.addShape(pptx.ShapeType.roundRect, {
    x: 0.65,
    y: 1.72,
    w: 5.6,
    h: 5.02,
    rectRadius: 0.08,
    fill: { color: C.white },
    line: { color: C.border, width: 1 },
  });

  slide.addText('课尾即时反馈问卷：四项核心能力达标预期（%）', {
    x: 0.86,
    y: 1.88,
    w: 5.2,
    h: 0.34,
    fontFace: FONT,
    fontSize: 12,
    bold: true,
    color: C.navy,
  });

  slide.addChart(
    pptx.ChartType.bar,
    [
      {
        name: '预期达标率（%）',
        labels: ['升序排序清洗', '文本转数值', '次坐标轴绘图', '隐私脱敏意识'],
        values: [95, 92, 90, 96],
      },
    ],
    {
      x: 0.85,
      y: 2.35,
      w: 5.2,
      h: 4.15,
      barDir: 'bar',
      chartColors: [C.teal],
      showValue: true,
      dataLabelPosition: 'outEnd',
      dataLabelFontFace: FONT,
      dataLabelFontSize: 11,
      showLegend: false,
      valAxisMinVal: 0,
      valAxisMaxVal: 100,
      catAxisLabelFontFace: FONT,
      catAxisLabelFontSize: 10.5,
    }
  );

  data.bullets.forEach((b, idx) => {
    const y = 1.72 + idx * 1.28;
    slide.addShape(pptx.ShapeType.roundRect, {
      x: 6.5,
      y,
      w: 6.18,
      h: 1.14,
      rectRadius: 0.08,
      fill: { color: idx === 2 ? C.tealSoft : C.white },
      line: { color: idx === 2 ? C.teal : C.border, width: 1 },
    });
    slide.addText(b.label, {
      x: 6.72,
      y: y + 0.14,
      w: 5.74,
      h: 0.3,
      fontFace: FONT,
      fontSize: 13,
      bold: true,
      color: idx === 2 ? C.teal : C.navy,
    });
    slide.addText(b.detail, {
      x: 6.72,
      y: y + 0.48,
      w: 5.74,
      h: 0.56,
      fontFace: FONT,
      fontSize: 11,
      color: C.slate,
      lineSpacingMultiple: 1.35,
    });
  });
}

function buildRubricSlide(pptx: PptxGenJS, slide: PptxGenJS.Slide) {
  const rows: PptxGenJS.TableRow[] = [
    [
      { text: '评价维度', options: { bold: true, fill: { color: C.navy }, color: C.white, fontFace: FONT, fontSize: 11.5 } },
      { text: '核心观测指标', options: { bold: true, fill: { color: C.navy }, color: C.white, fontFace: FONT, fontSize: 11.5 } },
      { text: '评价方式与工具', options: { bold: true, fill: { color: C.navy }, color: C.white, fontFace: FONT, fontSize: 11.5 } },
      { text: '等级赋分', options: { bold: true, fill: { color: C.navy }, color: C.white, fontFace: FONT, fontSize: 11.5, align: 'center' } },
    ],
    [
      { text: '信息意识与探究态度', options: { bold: true, color: C.navy, fontFace: FONT, fontSize: 11, fill: { color: C.blueSoft } } },
      { text: '不因试错卡壳而盲目乱点；善用AI苏格拉底式追问积极求真直至通关。', options: { fontFace: FONT, fontSize: 11, color: C.ink } },
      { text: '平台提交时间序列日志 + 教师巡视观察', options: { fontFace: FONT, fontSize: 10.5, color: C.slate } },
      { text: '☆☆☆\n（3星优秀）', options: { fontFace: FONT, fontSize: 11, color: C.amber, bold: true, align: 'center' } },
    ],
    [
      { text: '计算思维与清洗规范', options: { bold: true, color: C.navy, fontFace: FONT, fontSize: 11, fill: { color: C.blueSoft } } },
      { text: '能发现CSV原始乱序与文本型数字问题，正确完成升序重排与数值转换。', options: { fontFace: FONT, fontSize: 11, color: C.ink } },
      { text: '同桌互检表格右对齐 + 教师抽查', options: { fontFace: FONT, fontSize: 10.5, color: C.slate } },
      { text: '☆☆☆', options: { fontFace: FONT, fontSize: 12, color: C.amber, bold: true, align: 'center' } },
    ],
    [
      { text: '图形建模与技术创新', options: { bold: true, color: C.navy, fontFace: FONT, fontSize: 11, fill: { color: C.blueSoft } } },
      { text: '合理设置“次坐标轴”消除量纲压制，图表标题、图例及双轴单位完整美观。', options: { fontFace: FONT, fontSize: 11, color: C.ink } },
      { text: '作品投屏展示 + 学习任务单量表评价', options: { fontFace: FONT, fontSize: 10.5, color: C.slate } },
      { text: '☆☆☆', options: { fontFace: FONT, fontSize: 12, color: C.amber, bold: true, align: 'center' } },
    ],
    [
      { text: '循证解读与社会责任', options: { bold: true, color: C.navy, fontFace: FONT, fontSize: 11, fill: { color: C.blueSoft } } },
      { text: '能客观剖析曲线波峰波谷成因；在展示与交流中注重隐私脱敏，不盲从AI。', options: { fontFace: FONT, fontSize: 11, color: C.ink } },
      { text: '课堂口头解说交流 + 课尾反馈问卷', options: { fontFace: FONT, fontSize: 10.5, color: C.slate } },
      { text: '☆☆☆', options: { fontFace: FONT, fontSize: 12, color: C.amber, bold: true, align: 'center' } },
    ],
  ];

  slide.addTable(rows, {
    x: 0.65,
    y: 1.78,
    w: 12.03,
    colW: [2.4, 5.2, 2.93, 1.5],
    rowH: [0.55, 1.06, 1.06, 1.06, 1.06],
    border: { type: 'solid', color: C.border, pt: 0.75 },
    fill: { color: C.white },
    valign: 'middle',
  });
}

function buildBlackboardSlide(pptx: PptxGenJS, slide: PptxGenJS.Slide, data: SlideData) {
  slide.addShape(pptx.ShapeType.roundRect, {
    x: 0.65,
    y: 1.72,
    w: 12.03,
    h: 3.9,
    rectRadius: 0.1,
    fill: { color: '0F172A' },
    line: { color: '334155', width: 2 },
  });

  slide.addText('4.3 用数据说话：基于伴随式数据的学习轨迹分析与可视化', {
    x: 0.95,
    y: 1.9,
    w: 11.4,
    h: 0.4,
    fontFace: FONT,
    fontSize: 16,
    bold: true,
    color: C.white,
    align: 'center',
  });

  const colW = 2.68;
  const gap = 0.22;
  data.bullets.slice(0, 4).forEach((b, idx) => {
    const x = 0.95 + idx * (colW + gap);
    slide.addShape(pptx.ShapeType.roundRect, {
      x,
      y: 2.52,
      w: colW,
      h: 2.75,
      rectRadius: 0.08,
      fill: { color: '1E293B' },
      line: { color: idx === 1 || idx === 2 ? '38BDF8' : '475569', width: 1.2 },
    });

    slide.addText(b.label, {
      x: x + 0.16,
      y: 2.68,
      w: colW - 0.32,
      h: 0.36,
      fontFace: FONT,
      fontSize: 13.5,
      bold: true,
      color: idx === 1 ? 'FBBF24' : idx === 2 ? '38BDF8' : '34D399',
    });

    slide.addText(b.detail, {
      x: x + 0.16,
      y: 3.16,
      w: colW - 0.32,
      h: 1.9,
      fontFace: FONT,
      fontSize: 11.5,
      color: 'F1F5F9',
      lineSpacingMultiple: 1.45,
    });
  });

  slide.addShape(pptx.ShapeType.roundRect, {
    x: 0.65,
    y: 5.82,
    w: 12.03,
    h: 0.96,
    rectRadius: 0.08,
    fill: { color: C.blueSoft },
    line: { color: C.blue, width: 1 },
  });

  slide.addText(`${data.calloutTitle || '核心思维升华'}：${data.calloutBody || ''}`, {
    x: 0.9,
    y: 5.96,
    w: 11.5,
    h: 0.68,
    fontFace: FONT,
    fontSize: 12.5,
    bold: true,
    color: C.navy,
    valign: 'middle',
  });
}

function buildHomeworkSlide(pptx: PptxGenJS, slide: PptxGenJS.Slide, data: SlideData) {
  slide.addShape(pptx.ShapeType.roundRect, {
    x: 0.65,
    y: 1.74,
    w: 5.85,
    h: 5.02,
    rectRadius: 0.08,
    fill: { color: C.white },
    line: { color: C.blue, width: 1.4 },
  });

  slide.addText(data.bullets[0]?.label || '【必做｜基础巩固级】', {
    x: 0.9,
    y: 1.96,
    w: 5.35,
    h: 0.42,
    fontFace: FONT,
    fontSize: 14.5,
    bold: true,
    color: C.navy,
  });

  slide.addText(data.bullets[0]?.detail || '', {
    x: 0.9,
    y: 2.52,
    w: 5.35,
    h: 1.75,
    fontFace: FONT,
    fontSize: 12,
    color: C.ink,
    lineSpacingMultiple: 1.48,
  });

  slide.addShape(pptx.ShapeType.roundRect, {
    x: 0.9,
    y: 4.5,
    w: 5.35,
    h: 2.0,
    rectRadius: 0.08,
    fill: { color: C.coralSoft },
    line: { color: C.coral, width: 1 },
  });

  slide.addText(data.bullets[1]?.label || '【必做安全红线】', {
    x: 1.12,
    y: 4.66,
    w: 4.9,
    h: 0.34,
    fontFace: FONT,
    fontSize: 12.5,
    bold: true,
    color: C.coral,
  });

  slide.addText(data.bullets[1]?.detail || '', {
    x: 1.12,
    y: 5.06,
    w: 4.9,
    h: 1.25,
    fontFace: FONT,
    fontSize: 11.2,
    color: C.ink,
    lineSpacingMultiple: 1.42,
  });

  slide.addShape(pptx.ShapeType.roundRect, {
    x: 6.82,
    y: 1.74,
    w: 5.85,
    h: 5.02,
    rectRadius: 0.08,
    fill: { color: C.tealSoft },
    line: { color: C.teal, width: 1.4 },
  });

  slide.addText(data.bullets[2]?.label || '【选做｜能力拓展级】', {
    x: 7.08,
    y: 1.96,
    w: 5.35,
    h: 0.42,
    fontFace: FONT,
    fontSize: 14.5,
    bold: true,
    color: C.teal,
  });

  slide.addText(data.bullets[2]?.detail || '', {
    x: 7.08,
    y: 2.52,
    w: 5.35,
    h: 2.3,
    fontFace: FONT,
    fontSize: 12,
    color: C.ink,
    lineSpacingMultiple: 1.48,
  });

  slide.addShape(pptx.ShapeType.roundRect, {
    x: 7.08,
    y: 5.0,
    w: 5.35,
    h: 1.5,
    rectRadius: 0.08,
    fill: { color: C.white },
    line: { color: C.border, width: 1 },
  });

  slide.addText('分层弹性说明（适配农村生情）', {
    x: 7.28,
    y: 5.14,
    w: 4.95,
    h: 0.3,
    fontFace: FONT,
    fontSize: 11.5,
    bold: true,
    color: C.navy,
  });

  slide.addText(
    '必做任务保障全体学生落实反思与脱敏规范；选做任务面向学有余力且居家有电脑条件的学生拓展真实生活数据建模能力。',
    {
      x: 7.28,
      y: 5.5,
      w: 4.95,
      h: 0.88,
      fontFace: FONT,
      fontSize: 10.8,
      color: C.slate,
      lineSpacingMultiple: 1.38,
    }
  );
}

function buildInnovationSummarySlide(pptx: PptxGenJS, slide: PptxGenJS.Slide, data: SlideData) {
  const cardW = 3.82;
  const gap = 0.28;

  data.bullets.slice(0, 3).forEach((b, idx) => {
    const x = 0.65 + idx * (cardW + gap);
    slide.addShape(pptx.ShapeType.roundRect, {
      x,
      y: 1.72,
      w: cardW,
      h: 3.1,
      rectRadius: 0.08,
      fill: { color: C.white },
      line: { color: idx === 1 ? C.blue : C.border, width: idx === 1 ? 1.5 : 1 },
    });

    slide.addText(b.label, {
      x: x + 0.2,
      y: 1.92,
      w: cardW - 0.4,
      h: 0.6,
      fontFace: FONT,
      fontSize: 13.5,
      bold: true,
      color: C.navy,
    });

    slide.addText(b.detail, {
      x: x + 0.2,
      y: 2.6,
      w: cardW - 0.4,
      h: 2.05,
      fontFace: FONT,
      fontSize: 11.2,
      color: C.slate,
      lineSpacingMultiple: 1.42,
    });
  });

  const rubricRows: PptxGenJS.TableRow[] = [
    COMPETITION_RUBRIC.map((r) => ({
      text: `${r.dimension}（${r.weight}分）`,
      options: { bold: true, fontFace: FONT, fontSize: 10, fill: { color: C.navy }, color: C.white, align: 'center' as const },
    })),
    COMPETITION_RUBRIC.map((r) => ({
      text: `对应页码：${r.slideRefs}`,
      options: { fontFace: FONT, fontSize: 9.5, color: C.teal, bold: true, align: 'center' as const },
    })),
  ];

  slide.addTable(rubricRows, {
    x: 0.65,
    y: 4.98,
    w: 12.03,
    colW: [2.4, 2.4, 2.4, 2.4, 2.43],
    rowH: [0.38, 0.38],
    border: { type: 'solid', color: C.border, pt: 0.6 },
    fill: { color: C.white },
    valign: 'middle',
  });

  slide.addShape(pptx.ShapeType.roundRect, {
    x: 0.65,
    y: 5.88,
    w: 12.03,
    h: 0.94,
    rectRadius: 0.08,
    fill: { color: C.blueSoft },
    line: { color: C.blue, width: 1 },
  });

  slide.addText(data.calloutBody || '', {
    x: 0.88,
    y: 5.98,
    w: 11.55,
    h: 0.72,
    fontFace: FONT,
    fontSize: 10.5,
    color: C.ink,
    valign: 'middle',
  });
}

export function createCompetitionPptxInstance(params: {
  metadata: DeckMetadata;
  slides: SlideData[];
  includeReviewSlides: boolean;
  assets: PptxImageAssets;
}): PptxGenJS {
  const { metadata, slides, includeReviewSlides, assets } = params;

  const activeSlides = includeReviewSlides
    ? slides
    : slides.filter((s) => !s.isReviewSupplement);

  const pptx = new PptxGenJS();
  pptx.layout = 'LAYOUT_WIDE';
  pptx.author = `${metadata.teacherName}（${metadata.schoolName}）`;
  pptx.company = metadata.schoolName;
  pptx.subject = metadata.competitionName;
  pptx.title = metadata.extendedTitle;

  activeSlides.forEach((slideData, idx) => {
    const slide = pptx.addSlide();
    const displayNum = idx + 1;
    const total = activeSlides.length;

    if (slideData.kind === 'cover') {
      buildCoverSlide(pptx, slide, slideData, metadata, assets.coverImg);
    } else {
      addSlideChrome(pptx, slide, slideData, metadata, displayNum, total);

      switch (slideData.kind) {
        case 'unit-progression':
          buildUnitProgressionSlide(pptx, slide, slideData);
          break;
        case 'goals-learners':
          buildGoalsLearnersSlide(pptx, slide, slideData);
          break;
        case 'hook-mystery':
          buildHookMysterySlide(pptx, slide, slideData);
          break;
        case 'task1-ai-socratic':
          buildTask1SocraticSlide(pptx, slide, slideData, assets.classroomImg);
          break;
        case 'task2-csv-diagnosis':
          buildCsvDiagnosisSlide(pptx, slide, slideData);
          break;
        case 'task2-cleaning-steps':
          buildCleaningStepsSlide(pptx, slide, slideData);
          break;
        case 'task3-scale-conflict':
          buildScaleConflictSlide(pptx, slide, slideData);
          break;
        case 'task3-dual-axis-guide':
          buildDualAxisGuideSlide(pptx, slide, slideData);
          break;
        case 'task4-xiaozhang-chart':
          buildXiaoZhangChartSlide(pptx, slide, slideData);
          break;
        case 'task4-targeted-56':
          buildTargeted56Slide(pptx, slide, slideData);
          break;
        case 'task5-ethics-closing':
          buildClosingEthicsSlide(pptx, slide, slideData);
          break;
        case 'evaluation-rubric':
          buildRubricSlide(pptx, slide);
          break;
        case 'blackboard-design':
          buildBlackboardSlide(pptx, slide, slideData);
          break;
        case 'tiered-homework':
          buildHomeworkSlide(pptx, slide, slideData);
          break;
        case 'innovation-summary':
          buildInnovationSummarySlide(pptx, slide, slideData);
          break;
      }
    }

    attachSpeakerNotes(slide, slideData);
  });

  return pptx;
}

export async function generateCompetitionPptxBlob(params: {
  metadata: DeckMetadata;
  slides: SlideData[];
  includeReviewSlides: boolean;
  assets: PptxImageAssets;
}): Promise<Blob> {
  const pptx = createCompetitionPptxInstance(params);
  const rawBlob = (await pptx.write({ outputType: 'blob' })) as Blob;
  return new Blob([rawBlob], {
    type: 'application/vnd.openxmlformats-officedocument.presentationml.presentation',
  });
}
