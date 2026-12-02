'use client';

import {
  DIAGNOSTIC_TOPICS,
  DIRTY_CSV_SAMPLE,
  XIAO_ZHANG_ATTEMPTS,
} from './presentation-data';

const CN_FONT = '"Microsoft YaHei", "PingFang SC", "Noto Sans SC", sans-serif';

async function canvasToPngBytes(canvas: HTMLCanvasElement): Promise<Uint8Array | null> {
  return new Promise((resolve) => {
    canvas.toBlob(async (blob) => {
      if (!blob) {
        resolve(null);
        return;
      }
      const buf = await blob.arrayBuffer();
      resolve(new Uint8Array(buf));
    }, 'image/png');
  });
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
  fill: string,
  stroke?: string,
  lineWidth = 2
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
  ctx.fillStyle = fill;
  ctx.fill();
  if (stroke) {
    ctx.strokeStyle = stroke;
    ctx.lineWidth = lineWidth;
    ctx.stroke();
  }
}

export async function loadBrowserImageJpgBytes(src: string): Promise<Uint8Array | null> {
  return new Promise((resolve) => {
    if (typeof window === 'undefined' || !src) {
      resolve(null);
      return;
    }
    const img = new window.Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      try {
        const canvas = document.createElement('canvas');
        canvas.width = img.naturalWidth || 1024;
        canvas.height = img.naturalHeight || 768;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(null);
          return;
        }
        ctx.drawImage(img, 0, 0);
        canvas.toBlob(
          async (blob) => {
            if (!blob) {
              resolve(null);
              return;
            }
            resolve(new Uint8Array(await blob.arrayBuffer()));
          },
          'image/jpeg',
          0.9
        );
      } catch {
        resolve(null);
      }
    };
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

export async function renderUnitStructurePng(): Promise<Uint8Array | null> {
  const canvas = document.createElement('canvas');
  canvas.width = 1280;
  canvas.height = 660;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  ctx.fillStyle = '#F8FAFC';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Outer border
  drawRoundedRect(ctx, 20, 20, 1240, 620, 16, '#FFFFFF', '#CBD5E1', 2);

  // Title banner
  ctx.fillStyle = '#1E3A8A';
  ctx.font = `bold 26px ${CN_FONT}`;
  ctx.textAlign = 'center';
  ctx.fillText(
    '第4单元《实现智能绿植养护——物联网数据使用》四阶结构与素养进阶图',
    640,
    72
  );

  ctx.fillStyle = '#475569';
  ctx.font = `17px ${CN_FONT}`;
  ctx.fillText(
    '主线：数据采集回传 → CSV伴随日志清洗 → 多维双轴可视化建模 → AI协同靶向决策与隐私脱敏',
    640,
    106
  );

  const stages = [
    {
      num: '4.1 项目1',
      layer: '原理与控制层',
      title: '自动浇水促进生长',
      points: ['土壤湿度传感器采集', '阈值判断→自动控制', '初识数据驱动决策'],
      literacy: '信息意识 · 计算思维',
      core: false,
    },
    {
      num: '4.2 项目2',
      layer: '交互与留痕层',
      title: '远程浇水精准养护',
      points: ['网络指令与状态回传', '伴随式数据无感采集', '认识CSV日志乱序特征'],
      literacy: '信息意识 · 社会责任',
      core: false,
    },
    {
      num: '4.3 核心示范课',
      layer: '呈现与建模层',
      title: '用数据说话（本课）',
      points: ['AI苏格拉底自测留痕', '升序+文本转数值清洗', '双轴折线图+56%靶向精讲'],
      literacy: '计算思维 · 数字化创新',
      core: true,
    },
    {
      num: '4.4 项目4',
      layer: '分析与伦理层',
      title: '预测绿植灌溉水量',
      points: ['可视化→趋势预测跃迁', '自动化清洗脚本初探', '敏感字段脱敏与AI边界'],
      literacy: '信息社会责任 · 计算思维',
      core: false,
    },
  ];

  const cardW = 266;
  const gap = 32;
  const startX = 62;
  const cardY = 148;
  const cardH = 340;

  stages.forEach((st, i) => {
    const x = startX + i * (cardW + gap);
    drawRoundedRect(
      ctx,
      x,
      cardY,
      cardW,
      cardH,
      12,
      st.core ? '#EFF6FF' : '#FFFFFF',
      st.core ? '#1D4ED8' : '#CBD5E1',
      st.core ? 3 : 2
    );

    drawRoundedRect(
      ctx,
      x + 18,
      cardY + 18,
      135,
      30,
      6,
      st.core ? '#1D4ED8' : '#0D9488'
    );
    ctx.fillStyle = '#FFFFFF';
    ctx.font = `bold 15px ${CN_FONT}`;
    ctx.textAlign = 'center';
    ctx.fillText(st.num, x + 85, cardY + 39);

    ctx.textAlign = 'left';
    ctx.fillStyle = st.core ? '#1E3A8A' : '#0F766E';
    ctx.font = `bold 16px ${CN_FONT}`;
    ctx.fillText(st.layer, x + 18, cardY + 78);

    ctx.fillStyle = '#0F172A';
    ctx.font = `bold 20px ${CN_FONT}`;
    ctx.fillText(st.title, x + 18, cardY + 114);

    ctx.strokeStyle = '#E2E8F0';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(x + 18, cardY + 132);
    ctx.lineTo(x + cardW - 18, cardY + 132);
    ctx.stroke();

    ctx.fillStyle = '#334155';
    ctx.font = `16px ${CN_FONT}`;
    st.points.forEach((pt, pIdx) => {
      ctx.fillText(`• ${pt}`, x + 18, cardY + 170 + pIdx * 36);
    });

    drawRoundedRect(ctx, x + 18, cardY + 282, cardW - 36, 38, 6, '#F1F5F9');
    ctx.fillStyle = '#1E3A8A';
    ctx.font = `bold 14px ${CN_FONT}`;
    ctx.textAlign = 'center';
    ctx.fillText(st.literacy, x + cardW / 2, cardY + 306);

    if (i < 3) {
      const ax = x + cardW + 6;
      const ay = cardY + cardH / 2;
      ctx.strokeStyle = '#1D4ED8';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(ax, ay);
      ctx.lineTo(ax + 18, ay);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(ax + 13, ay - 6);
      ctx.lineTo(ax + 21, ay);
      ctx.lineTo(ax + 13, ay + 6);
      ctx.fillStyle = '#1D4ED8';
      ctx.fill();
    }
  });

  // Bottom ribbon
  drawRoundedRect(ctx, 62, 518, 1156, 86, 10, '#F0FDFA', '#0D9488', 2);
  ctx.textAlign = 'center';
  ctx.fillStyle = '#0F766E';
  ctx.font = `bold 19px ${CN_FONT}`;
  ctx.fillText(
    '单元核心迁移：农村校本零追加硬件预算 · 伴随式过程数据画像 + 局域网AI双师闭环（数据不出内网）',
    640,
    555
  );
  ctx.fillStyle = '#334155';
  ctx.font = `16px ${CN_FONT}`;
  ctx.fillText(
    '四大核心素养（信息意识、计算思维、数字化学习与创新、信息社会责任）全程贯穿“学—做—评—悟”闭环',
    640,
    586
  );

  return canvasToPngBytes(canvas);
}

export async function renderCsvCleaningComparePng(): Promise<Uint8Array | null> {
  const canvas = document.createElement('canvas');
  canvas.width = 1280;
  canvas.height = 540;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  ctx.fillStyle = '#F8FAFC';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Left Card: Dirty CSV
  drawRoundedRect(ctx, 28, 28, 580, 484, 12, '#FFFFFF', '#FCA5A5', 2);
  ctx.fillStyle = '#B91C1C';
  ctx.font = `bold 20px ${CN_FONT}`;
  ctx.textAlign = 'left';
  ctx.fillText('清洗前：原始CSV导出表（倒序 + 文本型数字）', 52, 66);

  const leftCols = [130, 140, 140, 130];
  const lHeaders = ['完成时间(倒)', '得分(文本)', '用时(文本)', '异常状态'];
  let cx = 48;
  drawRoundedRect(ctx, 48, 86, 540, 44, 4, '#FEF2F2');
  ctx.fillStyle = '#991B1B';
  ctx.font = `bold 15px ${CN_FONT}`;
  lHeaders.forEach((h, i) => {
    ctx.fillText(h, cx + 10, 114);
    cx += leftCols[i];
  });

  DIRTY_CSV_SAMPLE.forEach((r, rowIdx) => {
    const ry = 136 + rowIdx * 62;
    drawRoundedRect(ctx, 48, ry, 540, 56, 4, rowIdx % 2 === 0 ? '#FFFFFF' : '#F8FAFC', '#E2E8F0', 1);
    let x = 48;
    ctx.font = `15px ${CN_FONT}`;
    ctx.fillStyle = '#0F172A';
    ctx.textAlign = 'left';
    ctx.fillText(r.finishTime, x + 10, ry + 34);
    x += leftCols[0];

    // Green triangle warning mark
    ctx.fillStyle = '#16A34A';
    ctx.beginPath();
    ctx.moveTo(x + 2, ry + 4);
    ctx.lineTo(x + 14, ry + 4);
    ctx.lineTo(x + 2, ry + 16);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#DC2626';
    ctx.fillText(r.scoreRaw, x + 14, ry + 34);
    x += leftCols[1];

    ctx.fillStyle = '#16A34A';
    ctx.beginPath();
    ctx.moveTo(x + 2, ry + 4);
    ctx.lineTo(x + 14, ry + 4);
    ctx.lineTo(x + 2, ry + 16);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#DC2626';
    ctx.fillText(r.durationRaw, x + 14, ry + 34);
    x += leftCols[2];

    ctx.fillStyle = '#64748B';
    ctx.fillText('左对齐·不可绘图', x + 8, ry + 34);
  });

  // Middle Arrow
  ctx.fillStyle = '#1D4ED8';
  ctx.font = `bold 16px ${CN_FONT}`;
  ctx.textAlign = 'center';
  ctx.fillText('升序 + 转数值', 640, 240);
  ctx.strokeStyle = '#1D4ED8';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(616, 266);
  ctx.lineTo(662, 266);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(652, 256);
  ctx.lineTo(666, 266);
  ctx.lineTo(652, 276);
  ctx.fill();

  // Right Card: Clean CSV
  drawRoundedRect(ctx, 672, 28, 580, 484, 12, '#FFFFFF', '#5EEAD4', 2);
  ctx.fillStyle = '#0F766E';
  ctx.font = `bold 20px ${CN_FONT}`;
  ctx.textAlign = 'left';
  ctx.fillText('清洗后：时间升序 + 数值右对齐（规范可建模）', 696, 66);

  const rightCols = [72, 128, 95, 105, 140];
  const rHeaders = ['序号', '时间(升序)', '得分', '用时(秒)', '清洗状态'];
  drawRoundedRect(ctx, 692, 86, 540, 44, 4, '#F0FDFA');
  ctx.fillStyle = '#0F766E';
  ctx.font = `bold 15px ${CN_FONT}`;
  cx = 692;
  rHeaders.forEach((h, i) => {
    ctx.textAlign = i === 2 || i === 3 ? 'right' : 'left';
    ctx.fillText(h, i === 2 || i === 3 ? cx + rightCols[i] - 10 : cx + 10, 114);
    cx += rightCols[i];
  });

  const cleanRows = [
    { seq: 1, time: '09:12:08', score: 40, dur: 285, st: '右对齐·起点' },
    { seq: 5, time: '09:19:31', score: 20, dur: 3, st: '右对齐·低谷' },
    { seq: 8, time: '09:26:01', score: 80, dur: 95, st: '右对齐·AI赋能' },
    { seq: 9, time: '09:27:19', score: 100, dur: 78, st: '右对齐·波峰' },
    { seq: 16, time: '09:29:08', score: 100, dur: 4, st: '右对齐·通关' },
  ];

  cleanRows.forEach((r, rowIdx) => {
    const ry = 136 + rowIdx * 62;
    drawRoundedRect(ctx, 692, ry, 540, 56, 4, rowIdx % 2 === 0 ? '#FFFFFF' : '#F8FAFC', '#E2E8F0', 1);
    let x = 692;
    ctx.font = `bold 15px ${CN_FONT}`;
    ctx.fillStyle = '#1E3A8A';
    ctx.textAlign = 'center';
    ctx.fillText(String(r.seq), x + rightCols[0] / 2, ry + 34);
    x += rightCols[0];

    ctx.font = `15px ${CN_FONT}`;
    ctx.fillStyle = '#0F172A';
    ctx.textAlign = 'left';
    ctx.fillText(r.time, x + 10, ry + 34);
    x += rightCols[1];

    ctx.font = `bold 15px ${CN_FONT}`;
    ctx.fillStyle = '#1D4ED8';
    ctx.textAlign = 'right';
    ctx.fillText(String(r.score), x + rightCols[2] - 12, ry + 34);
    x += rightCols[2];

    ctx.fillStyle = '#0F172A';
    ctx.fillText(String(r.dur), x + rightCols[3] - 12, ry + 34);
    x += rightCols[3];

    ctx.font = `14px ${CN_FONT}`;
    ctx.fillStyle = '#0D9488';
    ctx.textAlign = 'left';
    ctx.fillText(r.st, x + 10, ry + 34);
  });

  return canvasToPngBytes(canvas);
}

export async function renderXiaoZhangDualAxisPng(): Promise<Uint8Array | null> {
  const canvas = document.createElement('canvas');
  canvas.width = 1280;
  canvas.height = 640;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  drawRoundedRect(ctx, 16, 16, 1248, 608, 12, '#FFFFFF', '#CBD5E1', 2);

  ctx.fillStyle = '#1E3A8A';
  ctx.font = `bold 24px ${CN_FONT}`;
  ctx.textAlign = 'center';
  ctx.fillText(
    '小张同学（已匿名脱敏）16次递进自测“得分与总用时”双轴组合折线图',
    640,
    58
  );

  // Legend
  ctx.strokeStyle = '#1D4ED8';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(460, 88);
  ctx.lineTo(500, 88);
  ctx.stroke();
  ctx.fillStyle = '#1D4ED8';
  ctx.font = `bold 16px ${CN_FONT}`;
  ctx.textAlign = 'left';
  ctx.fillText('得分（分 · 左轴）', 508, 94);

  ctx.strokeStyle = '#DC2626';
  ctx.lineWidth = 3;
  ctx.setLineDash([8, 5]);
  ctx.beginPath();
  ctx.moveTo(680, 88);
  ctx.lineTo(720, 88);
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.fillStyle = '#DC2626';
  ctx.fillText('总用时（秒 · 右轴）', 728, 94);

  const padL = 100;
  const padR = 110;
  const padT = 125;
  const padB = 85;
  const plotW = canvas.width - padL - padR;
  const plotH = canvas.height - padT - padB;

  const getX = (i: number) =>
    padL + (i / (XIAO_ZHANG_ATTEMPTS.length - 1)) * plotW;
  const getYScore = (v: number) => padT + plotH - (v / 100) * plotH;
  const getYDur = (v: number) => padT + plotH - (v / 300) * plotH;

  // Grid & dual axis ticks
  for (let i = 0; i <= 5; i++) {
    const t = i / 5;
    const y = padT + plotH * (1 - t);
    ctx.strokeStyle = '#E2E8F0';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(padL, y);
    ctx.lineTo(canvas.width - padR, y);
    ctx.stroke();

    ctx.fillStyle = '#1D4ED8';
    ctx.font = `bold 15px ${CN_FONT}`;
    ctx.textAlign = 'right';
    ctx.fillText(`${Math.round(t * 100)}分`, padL - 14, y + 5);

    ctx.fillStyle = '#DC2626';
    ctx.textAlign = 'left';
    ctx.fillText(`${Math.round(t * 300)}秒`, canvas.width - padR + 14, y + 5);
  }

  // X ticks
  ctx.fillStyle = '#475569';
  ctx.font = `15px ${CN_FONT}`;
  ctx.textAlign = 'center';
  XIAO_ZHANG_ATTEMPTS.forEach((d, i) => {
    ctx.fillText(`第${d.attempt}次`, getX(i), padT + plotH + 30);
  });
  ctx.font = `bold 16px ${CN_FONT}`;
  ctx.fillText('提交序号（按完成时间升序排列）', 640, canvas.height - 24);

  // Duration line
  ctx.strokeStyle = '#DC2626';
  ctx.lineWidth = 3.2;
  ctx.setLineDash([9, 5]);
  ctx.beginPath();
  XIAO_ZHANG_ATTEMPTS.forEach((d, i) => {
    const x = getX(i);
    const y = getYDur(d.durationSec);
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  });
  ctx.stroke();
  ctx.setLineDash([]);

  // Score line
  ctx.strokeStyle = '#1D4ED8';
  ctx.lineWidth = 4.2;
  ctx.beginPath();
  XIAO_ZHANG_ATTEMPTS.forEach((d, i) => {
    const x = getX(i);
    const y = getYScore(d.score);
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  });
  ctx.stroke();

  // Points
  XIAO_ZHANG_ATTEMPTS.forEach((d, i) => {
    const x = getX(i);
    const ys = getYScore(d.score);
    const yd = getYDur(d.durationSec);

    ctx.beginPath();
    ctx.arc(x, yd, 5.5, 0, Math.PI * 2);
    ctx.fillStyle = '#FFFFFF';
    ctx.fill();
    ctx.strokeStyle = '#DC2626';
    ctx.lineWidth = 2.5;
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(x, ys, d.attempt === 5 || d.attempt === 9 ? 8 : 6, 0, Math.PI * 2);
    ctx.fillStyle =
      d.attempt === 5 ? '#DC2626' : d.attempt === 9 ? '#0D9488' : '#1D4ED8';
    ctx.fill();
    ctx.strokeStyle = '#FFFFFF';
    ctx.lineWidth = 2;
    ctx.stroke();
  });

  // Annotations
  drawRoundedRect(ctx, getX(4) - 115, getYScore(20) - 52, 230, 34, 6, '#FEF2F2', '#DC2626', 1.5);
  ctx.fillStyle = '#B91C1C';
  ctx.font = `bold 14px ${CN_FONT}`;
  ctx.textAlign = 'center';
  ctx.fillText('第5次：3秒盲点跌至20分', getX(4), getYScore(20) - 30);

  drawRoundedRect(ctx, getX(8) - 120, getYScore(100) - 46, 240, 34, 6, '#F0FDFA', '#0D9488', 1.5);
  ctx.fillStyle = '#0F766E';
  ctx.fillText('第9次：AI苏格拉底首获100分', getX(8), getYScore(100) - 24);

  drawRoundedRect(ctx, getX(15) - 205, getYScore(100) - 46, 200, 34, 6, '#EFF6FF', '#1D4ED8', 1.5);
  ctx.fillStyle = '#1E3A8A';
  ctx.fillText('第16次：4秒稳健通关', getX(15) - 105, getYScore(100) - 24);

  return canvasToPngBytes(canvas);
}

export async function renderTargeted56BarPng(): Promise<Uint8Array | null> {
  const canvas = document.createElement('canvas');
  canvas.width = 1280;
  canvas.height = 560;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  drawRoundedRect(ctx, 16, 16, 1248, 528, 12, '#FFFFFF', '#CBD5E1', 2);

  ctx.fillStyle = '#1E3A8A';
  ctx.font = `bold 24px ${CN_FONT}`;
  ctx.textAlign = 'center';
  ctx.fillText(
    '教师端【智能靶向助教】：全班首答知识点正确率归因诊断统计',
    640,
    60
  );

  const padL = 100;
  const padR = 80;
  const padT = 105;
  const padB = 100;
  const plotW = canvas.width - padL - padR;
  const plotH = canvas.height - padT - padB;

  for (let i = 0; i <= 5; i++) {
    const val = i * 20;
    const y = padT + plotH * (1 - val / 100);
    ctx.strokeStyle = '#E2E8F0';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(padL, y);
    ctx.lineTo(canvas.width - padR, y);
    ctx.stroke();

    ctx.fillStyle = '#64748B';
    ctx.font = `15px ${CN_FONT}`;
    ctx.textAlign = 'right';
    ctx.fillText(`${val}%`, padL - 12, y + 5);
  }

  const slotW = plotW / DIAGNOSTIC_TOPICS.length;
  const barW = 96;

  DIAGNOSTIC_TOPICS.forEach((t, i) => {
    const cx = padL + slotW * i + slotW / 2;
    const bh = (t.accuracy / 100) * plotH;
    const by = padT + plotH - bh;
    const color = t.isWeakest ? '#DC2626' : '#0D9488';

    drawRoundedRect(ctx, cx - barW / 2, by, barW, bh, 6, color);

    ctx.fillStyle = t.isWeakest ? '#B91C1C' : '#0F766E';
    ctx.font = `bold 20px ${CN_FONT}`;
    ctx.textAlign = 'center';
    ctx.fillText(`${t.accuracy}%`, cx, by - 12);

    ctx.fillStyle = t.isWeakest ? '#B91C1C' : '#1E293B';
    ctx.font = `${t.isWeakest ? 'bold ' : ''}16px ${CN_FONT}`;
    ctx.fillText(t.topic, cx, padT + plotH + 34);

    if (t.isWeakest) {
      drawRoundedRect(ctx, cx - 105, padT + plotH + 50, 210, 30, 6, '#FEF2F2', '#DC2626', 1.5);
      ctx.fillStyle = '#B91C1C';
      ctx.font = `bold 14px ${CN_FONT}`;
      ctx.fillText('▲ 靶向精讲（1.5分钟）', cx, padT + plotH + 70);
    }
  });

  return canvasToPngBytes(canvas);
}

export async function renderBlackboardMindMapPng(): Promise<Uint8Array | null> {
  const canvas = document.createElement('canvas');
  canvas.width = 1280;
  canvas.height = 560;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  drawRoundedRect(ctx, 12, 12, 1256, 536, 16, '#0F172A', '#334155', 4);

  ctx.fillStyle = '#F8FAFC';
  ctx.font = `bold 25px ${CN_FONT}`;
  ctx.textAlign = 'center';
  ctx.fillText(
    '4.3 用数据说话：基于伴随式数据的学习轨迹分析与可视化（板书思维路径）',
    640,
    66
  );

  const cols = [
    {
      title: '1. 产数留痕',
      accent: '#34D399',
      lines: ['校本局域网智慧平台', 'AI苏格拉底式启发自测', '导出个人CSV伴随日志', '（所做即所得）'],
    },
    {
      title: '2. 数据清洗',
      accent: '#FBBF24',
      lines: ['按“完成时间”升序重排', '精简字段重建提交序号', '文本型数字→转换为数字', '（左对齐变右对齐）'],
    },
    {
      title: '3. 图形建模',
      accent: '#38BDF8',
      lines: ['破除得分与用时量纲差', '勾选【次坐标轴】分治', '左轴：得分（0–100分）', '右轴：总用时（秒）'],
    },
    {
      title: '4. 循证决策',
      accent: '#34D399',
      lines: ['解码波峰波谷思考心路', '56%生命周期靶向精讲', '展示前主动匿名脱敏', '（做自己数据的主人）'],
    },
  ];

  const boxW = 266;
  const gap = 32;
  const startX = 62;

  cols.forEach((col, i) => {
    const x = startX + i * (boxW + gap);
    drawRoundedRect(
      ctx,
      x,
      104,
      boxW,
      300,
      12,
      '#1E293B',
      i === 1 || i === 2 ? '#38BDF8' : '#475569',
      2
    );

    ctx.fillStyle = col.accent;
    ctx.font = `bold 20px ${CN_FONT}`;
    ctx.textAlign = 'left';
    ctx.fillText(col.title, x + 22, 146);

    ctx.fillStyle = '#E2E8F0';
    ctx.font = `16px ${CN_FONT}`;
    col.lines.forEach((line, lIdx) => {
      ctx.fillText(line, x + 22, 196 + lIdx * 42);
    });

    if (i < 3) {
      const ax = x + boxW + 6;
      const ay = 254;
      ctx.strokeStyle = '#38BDF8';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(ax, ay);
      ctx.lineTo(ax + 18, ay);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(ax + 12, ay - 6);
      ctx.lineTo(ax + 21, ay);
      ctx.lineTo(ax + 12, ay + 6);
      ctx.fillStyle = '#38BDF8';
      ctx.fill();
    }
  });

  drawRoundedRect(ctx, 62, 434, 1156, 80, 10, '#1E3A8A', '#60A5FA', 2);
  ctx.fillStyle = '#FFFFFF';
  ctx.font = `bold 19px ${CN_FONT}`;
  ctx.textAlign = 'center';
  ctx.fillText(
    '思维跃迁主线：物联网土壤湿度呈现  ──迁移──▶  有温度的学习轨迹双轴画像（过程比结果更有温度）',
    640,
    481
  );

  return canvasToPngBytes(canvas);
}
