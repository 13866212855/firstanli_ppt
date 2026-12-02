'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import coverIotPlantImg from '@/src/assets/images/cover_iot_plant_1796217175791.jpg';
import classroomSocraticImg from '@/src/assets/images/classroom_ai_socratic_1796217177154.jpg';
import {
  COMPETITION_RUBRIC,
  DeckMetadata,
  DIAGNOSTIC_TOPICS,
  DIRTY_CSV_SAMPLE,
  SlideData,
  XIAO_ZHANG_ATTEMPTS,
} from '@/lib/presentation-data';
import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Cpu,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';

interface SlideCanvasProps {
  slide: SlideData;
  metadata: DeckMetadata;
  displayNumber: number;
  totalSlides: number;
  compact?: boolean;
}

function DualAxisSvgChart({
  hideAnnotations = false,
  singleAxisMode = false,
  height = 240,
}: {
  hideAnnotations?: boolean;
  singleAxisMode?: boolean;
  height?: number;
}) {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const w = 600;
  const h = height;
  const padL = 44;
  const padR = singleAxisMode ? 24 : 50;
  const padT = 22;
  const padB = 30;
  const plotW = w - padL - padR;
  const plotH = h - padT - padB;

  const getX = (i: number) =>
    padL + (i / (XIAO_ZHANG_ATTEMPTS.length - 1)) * plotW;

  const getYScore = (score: number) => {
    const maxVal = singleAxisMode ? 300 : 100;
    return padT + plotH - (score / maxVal) * plotH;
  };

  const getYDur = (sec: number) => {
    return padT + plotH - (sec / 300) * plotH;
  };

  const scorePath = XIAO_ZHANG_ATTEMPTS.map(
    (d, i) => `${i === 0 ? 'M' : 'L'} ${getX(i).toFixed(1)} ${getYScore(d.score).toFixed(1)}`
  ).join(' ');

  const durPath = XIAO_ZHANG_ATTEMPTS.map(
    (d, i) => `${i === 0 ? 'M' : 'L'} ${getX(i).toFixed(1)} ${getYDur(d.durationSec).toFixed(1)}`
  ).join(' ');

  const activePoint = hoveredIdx !== null ? XIAO_ZHANG_ATTEMPTS[hoveredIdx] : null;

  return (
    <div className="relative w-full select-none">
      <svg
        viewBox={`0 0 ${w} ${h}`}
        className="w-full h-auto overflow-visible"
        role="img"
        aria-label="小张同学16次提交得分与总用时双轴折线图"
      >
        {/* Grid lines */}
        {[0, 0.25, 0.5, 0.75, 1].map((t, idx) => {
          const y = padT + plotH * (1 - t);
          return (
            <g key={idx}>
              <line
                x1={padL}
                y1={y}
                x2={w - padR}
                y2={y}
                stroke="#E2E8F0"
                strokeWidth="1"
              />
              <text
                x={padL - 8}
                y={y + 3}
                textAnchor="end"
                className="fill-blue-700 text-[10px] font-mono tabular-nums"
              >
                {singleAxisMode ? Math.round(t * 300) : Math.round(t * 100)}
              </text>
              {!singleAxisMode && (
                <text
                  x={w - padR + 8}
                  y={y + 3}
                  textAnchor="start"
                  className="fill-red-600 text-[10px] font-mono tabular-nums"
                >
                  {Math.round(t * 300)}s
                </text>
              )}
            </g>
          );
        })}

        {/* Axis labels */}
        <text
          x={padL}
          y={12}
          className="fill-blue-800 text-[10px] font-semibold"
        >
          {singleAxisMode ? '混合单一纵轴（0–300）' : '左轴：得分（分）'}
        </text>
        {!singleAxisMode && (
          <text
            x={w - padR}
            y={12}
            textAnchor="end"
            className="fill-red-600 text-[10px] font-semibold"
          >
            右轴：总用时（秒）
          </text>
        )}

        {/* X axis labels */}
        {XIAO_ZHANG_ATTEMPTS.map((d, i) => (
          <text
            key={d.attempt}
            x={getX(i)}
            y={h - 8}
            textAnchor="middle"
            className="fill-slate-500 text-[10px] font-mono tabular-nums"
          >
            {d.attempt}
          </text>
        ))}

        {/* Duration line (Coral dashed) */}
        <path
          d={durPath}
          fill="none"
          stroke="#DC2626"
          strokeWidth="2"
          strokeDasharray="5 3"
        />

        {/* Score line (Blue solid) */}
        <path
          d={scorePath}
          fill="none"
          stroke="#1D4ED8"
          strokeWidth="2.6"
        />

        {/* Data points */}
        {XIAO_ZHANG_ATTEMPTS.map((d, i) => {
          const cx = getX(i);
          const cyScore = getYScore(d.score);
          const cyDur = getYDur(d.durationSec);
          const isKey = d.attempt === 5 || d.attempt === 9 || d.attempt === 16;

          return (
            <g
              key={d.attempt}
              onMouseEnter={() => setHoveredIdx(i)}
              onMouseLeave={() => setHoveredIdx(null)}
              className="cursor-pointer"
            >
              <rect
                x={cx - 12}
                y={padT}
                width={24}
                height={plotH}
                fill="transparent"
              />
              <circle
                cx={cx}
                cy={cyDur}
                r={hoveredIdx === i ? 4.5 : 3}
                fill="#FFFFFF"
                stroke="#DC2626"
                strokeWidth="1.8"
              />
              <circle
                cx={cx}
                cy={cyScore}
                r={hoveredIdx === i ? 5.5 : isKey ? 4.5 : 3.2}
                fill={d.attempt === 5 ? '#DC2626' : d.attempt === 9 ? '#0D9488' : '#1D4ED8'}
                stroke="#FFFFFF"
                strokeWidth="1.5"
              />
            </g>
          );
        })}

        {/* Key milestone callouts */}
        {!hideAnnotations && !singleAxisMode && (
          <g className="pointer-events-none">
            {/* Attempt 5 valley */}
            <text
              x={getX(4)}
              y={getYScore(20) - 10}
              textAnchor="middle"
              className="fill-red-700 text-[9.5px] font-semibold"
            >
              第5次: 3秒盲点跌至20分
            </text>
            {/* Attempt 9 peak */}
            <text
              x={getX(8)}
              y={getYScore(100) - 8}
              textAnchor="middle"
              className="fill-teal-700 text-[9.5px] font-semibold"
            >
              第9次: AI启发首获100分
            </text>
            {/* Attempt 16 finish */}
            <text
              x={getX(15) - 6}
              y={getYScore(100) - 8}
              textAnchor="end"
              className="fill-blue-800 text-[9.5px] font-semibold"
            >
              第16次: 4秒稳健通关
            </text>
          </g>
        )}
      </svg>

      {activePoint && (
        <div className="mt-1 flex items-center justify-between border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs text-slate-700 rounded-md">
          <span className="font-semibold text-slate-900 tabular-nums">
            第 {activePoint.attempt} 次（{activePoint.timestamp}）· {activePoint.mode}
          </span>
          <span className="tabular-nums">
            得分 <strong className="text-blue-700">{activePoint.score}分</strong> · 用时{' '}
            <strong className="text-red-600">{activePoint.durationSec}秒</strong>
          </span>
          <span className="hidden sm:inline text-slate-500 truncate max-w-[260px]">
            {activePoint.note}
          </span>
        </div>
      )}
    </div>
  );
}

export default function SlideCanvas({
  slide,
  metadata,
  displayNumber,
  totalSlides,
  compact = false,
}: SlideCanvasProps) {
  const [coverFailed, setCoverFailed] = useState(false);
  const [classroomFailed, setClassroomFailed] = useState(false);

  if (slide.kind === 'cover') {
    return (
      <div className="relative w-full aspect-[16/9] bg-white border border-slate-200 shadow-sm overflow-hidden flex">
        {/* Left Navy Edge */}
        <div className="w-2.5 bg-blue-900 shrink-0" />

        {/* Main Content Grid */}
        <div className="flex-1 grid grid-cols-12 gap-6 p-6 md:p-8 items-stretch">
          <div className="col-span-12 md:col-span-7 flex flex-col justify-between">
            <div>
              <div className="text-xs md:text-sm font-semibold text-blue-700 tracking-wide">
                {metadata.competitionName}
              </div>
              <div className="mt-1 text-[11px] md:text-xs text-slate-500">
                {metadata.organizer}
              </div>

              <h1 className="mt-4 md:mt-6 text-xl md:text-3xl font-bold text-slate-900 leading-tight text-balance">
                {slide.title}
              </h1>
              <p className="mt-3 text-xs md:text-sm text-slate-600 leading-relaxed">
                {slide.subtitle}
              </p>
            </div>

            <div className="mt-4 border border-slate-200 bg-slate-50/80 rounded-lg divide-y divide-slate-200 text-xs">
              <div className="grid grid-cols-12 px-3.5 py-2">
                <span className="col-span-3 font-semibold text-blue-900">申报专题</span>
                <span className="col-span-9 text-slate-800">{metadata.topic}</span>
              </div>
              <div className="grid grid-cols-12 px-3.5 py-2">
                <span className="col-span-3 font-semibold text-blue-900">申报教师</span>
                <span className="col-span-9 text-slate-800">
                  {metadata.teacherName}（{metadata.teacherTitle}）
                </span>
              </div>
              <div className="grid grid-cols-12 px-3.5 py-2">
                <span className="col-span-3 font-semibold text-blue-900">工作单位</span>
                <span className="col-span-9 text-slate-800">{metadata.schoolName}</span>
              </div>
              <div className="grid grid-cols-12 px-3.5 py-2">
                <span className="col-span-3 font-semibold text-blue-900">课时安排</span>
                <span className="col-span-9 font-medium text-teal-700">
                  {metadata.duration} · 学生有效动手实践占比 70%（28分钟）
                </span>
              </div>
            </div>
          </div>

          <div className="hidden md:flex col-span-5 flex-col justify-between border border-slate-200 bg-slate-50 rounded-lg p-4">
            <div className="relative w-full aspect-[16/9] rounded overflow-hidden border border-slate-200 bg-white">
              {!coverFailed ? (
                <Image
                  src={coverIotPlantImg}
                  alt="物联网绿植土壤湿度传感器与学习轨迹双轴曲线迁移示意"
                  fill
                  className="object-cover"
                  referrerPolicy="no-referrer"
                  onError={() => setCoverFailed(true)}
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center bg-slate-100 text-slate-500 text-xs">
                  <Cpu className="w-6 h-6 mb-1 text-teal-700" />
                  <span>物联网土壤湿度监测与数据呈现</span>
                </div>
              )}
            </div>

            <div className="mt-3 space-y-2 text-xs text-slate-700 leading-relaxed">
              <div className="font-semibold text-blue-900 text-sm">
                核心设计理念：所做即所得，让过程成长被看见
              </div>
              <ul className="space-y-1.5 text-[11.5px]">
                <li>• 真实素材：告别静态虚构数据，采集学生当堂伴随式CSV日志</li>
                <li>• 双轴建模：次坐标轴破除“得分-用时”量纲悬殊压制</li>
                <li>• AI双师闭环：零硬件预算盘活旧主机，苏格拉底启发+靶向精讲</li>
                <li>• 科技向善：数据不出内网，全流程匿名脱敏培育数字公民素养</li>
              </ul>
            </div>

            <div className="pt-2 border-t border-slate-200 text-[11px] text-slate-500">
              2024版义务教育教材配套教学指南 · 模板3：教学课件
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative w-full aspect-[16/9] bg-slate-50 border border-slate-200 shadow-sm overflow-hidden flex flex-col">
      {/* Top hairline */}
      <div className="h-1.5 bg-blue-900 shrink-0" />

      {/* Slide Header */}
      <div className="px-6 pt-3.5 pb-2.5 border-b border-slate-200 bg-white/80 shrink-0">
        <div className="flex items-center justify-between gap-4">
          <span className="text-[11px] md:text-xs font-semibold text-blue-700 truncate">
            {slide.kicker}
          </span>
          <span className="text-[11px] text-slate-500 whitespace-nowrap shrink-0 tabular-nums">
            {slide.category} · {slide.durationTag}
          </span>
        </div>
        <h2 className="mt-1 text-base md:text-xl font-bold text-slate-900 leading-snug text-balance">
          {slide.title}
        </h2>
        <p className="mt-0.5 text-[11px] md:text-xs text-slate-600 line-clamp-1">
          {slide.subtitle}
        </p>
      </div>

      {/* Main Stage */}
      <div className="flex-1 px-6 py-4 overflow-y-auto">
        {slide.kind === 'unit-progression' && (
          <div className="h-full flex flex-col justify-between gap-3">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-3 flex-1">
              {slide.bullets.map((b, idx) => {
                const isCore = idx === 2;
                return (
                  <div
                    key={idx}
                    className={`rounded-lg border p-3.5 flex flex-col justify-between ${
                      isCore
                        ? 'bg-blue-50/70 border-blue-600'
                        : 'bg-white border-slate-200'
                    }`}
                  >
                    <div>
                      <div
                        className={`text-xs font-bold tabular-nums ${
                          isCore ? 'text-blue-700' : 'text-teal-700'
                        }`}
                      >
                        0{idx + 1}
                      </div>
                      <div className="mt-1.5 font-semibold text-sm text-slate-900 leading-snug">
                        {b.label}
                      </div>
                      <div className="my-2 border-t border-slate-200" />
                      <p className="text-xs text-slate-600 leading-relaxed">
                        {b.detail}
                      </p>
                    </div>
                    {idx < 3 && (
                      <div className="mt-2 hidden md:flex items-center justify-end text-slate-400">
                        <ArrowRight className="w-3.5 h-3.5" />
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
            <div className="rounded-lg border border-teal-600/40 bg-teal-50/70 px-4 py-2.5 text-xs">
              <span className="font-semibold text-teal-800">{slide.calloutTitle}：</span>
              <span className="text-slate-700">{slide.calloutBody}</span>
            </div>
          </div>
        )}

        {slide.kind === 'goals-learners' && (
          <div className="grid grid-cols-12 gap-4 h-full">
            <div className="col-span-12 md:col-span-8 grid grid-cols-2 gap-3">
              {slide.bullets.slice(0, 4).map((b, idx) => (
                <div
                  key={idx}
                  className="bg-white border border-slate-200 rounded-lg p-3.5 flex flex-col"
                >
                  <div className="text-sm font-bold text-blue-900">{b.label}</div>
                  <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">
                    {b.detail}
                  </p>
                </div>
              ))}
            </div>
            <div className="col-span-12 md:col-span-4 bg-blue-50/70 border border-blue-200 rounded-lg p-3.5 flex flex-col justify-between text-xs">
              <div>
                <div className="font-bold text-blue-900 text-sm">
                  {slide.calloutTitle || '教学重难点与学情对策'}
                </div>
                <p className="mt-2 text-slate-700 leading-relaxed">
                  {slide.calloutBody}
                </p>
              </div>
              <div className="mt-3 pt-2.5 border-t border-blue-200 space-y-1 text-[11px] text-slate-600">
                <div>• 农村八年级学生实操保障：28分钟（70%）</div>
                <div>• 难点突破：苏格拉底式AI安全试错环境</div>
              </div>
            </div>
          </div>
        )}

        {slide.kind === 'hook-mystery' && (
          <div className="grid grid-cols-12 gap-4 h-full">
            <div className="col-span-12 md:col-span-7 bg-white border border-slate-200 rounded-lg p-3.5 flex flex-col justify-between">
              <div className="text-xs font-semibold text-blue-900 mb-1">
                神秘双轴成长曲线（已匿名脱敏 · 观察趋势猜含义）
              </div>
              <DualAxisSvgChart hideAnnotations height={225} />
            </div>
            <div className="col-span-12 md:col-span-5 flex flex-col gap-2.5">
              {slide.teacherPrompt && (
                <div className="bg-blue-50/70 border border-blue-200 rounded-lg p-3 text-xs">
                  <div className="font-semibold text-blue-900 mb-1">教师驱动提问</div>
                  <p className="text-slate-700 leading-relaxed">{slide.teacherPrompt}</p>
                </div>
              )}
              {slide.bullets.map((b, idx) => (
                <div
                  key={idx}
                  className="bg-white border border-slate-200 rounded-lg px-3 py-2 text-xs"
                >
                  <div className="font-semibold text-teal-700">{b.label}</div>
                  <div className="text-slate-600 mt-0.5">{b.detail}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {slide.kind === 'task1-ai-socratic' && (
          <div className="grid grid-cols-12 gap-4 h-full">
            <div className="col-span-12 md:col-span-7 flex flex-col justify-between gap-2.5">
              <div className="space-y-2.5">
                {slide.bullets.map((b, idx) => (
                  <div
                    key={idx}
                    className="bg-white border border-slate-200 rounded-lg p-3 text-xs"
                  >
                    <div className="font-bold text-blue-900 text-sm">{b.label}</div>
                    <div className="mt-1 text-slate-600 leading-relaxed">{b.detail}</div>
                  </div>
                ))}
              </div>
              {slide.teacherPrompt && (
                <div className="bg-amber-50 border border-amber-300/70 rounded-lg p-3 text-xs">
                  <div className="font-bold text-amber-800 mb-1">课堂规则提醒</div>
                  <p className="text-slate-800 leading-relaxed">{slide.teacherPrompt}</p>
                </div>
              )}
            </div>
            <div className="col-span-12 md:col-span-5 bg-white border border-slate-200 rounded-lg p-3 flex flex-col justify-between">
              <div className="relative w-full aspect-[4/3] rounded overflow-hidden border border-slate-200 bg-slate-100">
                {!classroomFailed ? (
                  <Image
                    src={classroomSocraticImg}
                    alt="学生使用校本智慧平台开展人机苏格拉底式对话自测实景"
                    fill
                    className="object-cover"
                    referrerPolicy="no-referrer"
                    onError={() => setClassroomFailed(true)}
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center text-slate-500 text-xs">
                    <BookOpen className="w-6 h-6 mb-1" />
                    <span>图1 课堂人机苏格拉底对话自测</span>
                  </div>
                )}
              </div>
              <div className="mt-2.5 text-[11px] text-slate-600 leading-relaxed">
                <strong className="text-blue-900 block mb-0.5">
                  图1 · 校本局域网平台自测实景（可替换为本校实拍图）
                </strong>
                淘汰旧主机部署局域网平台，异步调用大模型苏格拉底启发，原始日志不出内网。
              </div>
            </div>
          </div>
        )}

        {slide.kind === 'task2-csv-diagnosis' && (
          <div className="flex flex-col gap-3 h-full justify-between">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              <div className="bg-white border border-red-200 rounded-lg p-3">
                <div className="text-xs font-bold text-red-700 mb-2 flex items-center gap-1.5">
                  <AlertTriangle className="w-3.5 h-3.5" />
                  <span>清洗前：原始CSV日志（时间倒序 + 文本左对齐）</span>
                </div>
                <table className="w-full text-[11px] border-collapse tabular-nums">
                  <thead>
                    <tr className="bg-red-50 text-red-800">
                      <th className="border border-slate-200 px-2 py-1 text-left">完成时间</th>
                      <th className="border border-slate-200 px-2 py-1 text-left">得分(文本)</th>
                      <th className="border border-slate-200 px-2 py-1 text-left">用时(文本)</th>
                      <th className="border border-slate-200 px-2 py-1 text-left">异常诊断</th>
                    </tr>
                  </thead>
                  <tbody>
                    {DIRTY_CSV_SAMPLE.map((row) => (
                      <tr key={row.rawSeq} className="bg-white">
                        <td className="border border-slate-200 px-2 py-1 font-mono">{row.finishTime}</td>
                        <td className="border border-slate-200 px-2 py-1 text-left text-red-700 font-mono">
                          {row.scoreRaw}
                        </td>
                        <td className="border border-slate-200 px-2 py-1 text-left text-red-700 font-mono">
                          {row.durationRaw}
                        </td>
                        <td className="border border-slate-200 px-2 py-1 text-slate-500">左对齐不可绘图</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="bg-white border border-teal-200 rounded-lg p-3">
                <div className="text-xs font-bold text-teal-700 mb-2 flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>清洗后：时间升序重排 + 文本转数值（规范右对齐）</span>
                </div>
                <table className="w-full text-[11px] border-collapse tabular-nums">
                  <thead>
                    <tr className="bg-teal-50 text-teal-800">
                      <th className="border border-slate-200 px-2 py-1 text-center">序号</th>
                      <th className="border border-slate-200 px-2 py-1 text-left">时间(升序)</th>
                      <th className="border border-slate-200 px-2 py-1 text-right">得分</th>
                      <th className="border border-slate-200 px-2 py-1 text-right">用时(秒)</th>
                      <th className="border border-slate-200 px-2 py-1 text-left">状态</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      { seq: 1, t: '09:12:08', s: 40, d: 285, st: '右对齐·起点' },
                      { seq: 5, t: '09:19:31', s: 20, d: 3, st: '右对齐·低谷' },
                      { seq: 8, t: '09:26:01', s: 80, d: 95, st: '右对齐·AI赋能' },
                      { seq: 9, t: '09:27:19', s: 100, d: 78, st: '右对齐·波峰' },
                      { seq: 16, t: '09:29:08', s: 100, d: 4, st: '右对齐·通关' },
                    ].map((r) => (
                      <tr key={r.seq}>
                        <td className="border border-slate-200 px-2 py-1 text-center font-semibold text-blue-900">
                          {r.seq}
                        </td>
                        <td className="border border-slate-200 px-2 py-1 font-mono">{r.t}</td>
                        <td className="border border-slate-200 px-2 py-1 text-right font-semibold text-blue-700 font-mono">
                          {r.s}
                        </td>
                        <td className="border border-slate-200 px-2 py-1 text-right font-mono">{r.d}</td>
                        <td className="border border-slate-200 px-2 py-1 text-teal-700">{r.st}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              {slide.bullets.map((b, idx) => (
                <div
                  key={idx}
                  className="bg-white border border-slate-200 rounded-lg p-3 text-xs"
                >
                  <div className="font-bold text-blue-900">{b.label}</div>
                  <p className="mt-1 text-slate-600">{b.detail}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {slide.kind === 'task2-cleaning-steps' && (
          <div className="flex flex-col justify-between gap-3.5 h-full">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 flex-1">
              {slide.bullets.slice(0, 3).map((b, idx) => (
                <div
                  key={idx}
                  className="bg-white border border-slate-200 rounded-lg p-4 flex flex-col"
                >
                  <div
                    className={`inline-flex w-fit px-2.5 py-1 rounded text-[11px] font-bold text-white ${
                      idx === 2 ? 'bg-teal-600' : 'bg-blue-900'
                    }`}
                  >
                    步骤 0{idx + 1}
                  </div>
                  <h3 className="mt-3 text-sm font-bold text-slate-900">{b.label}</h3>
                  <p className="mt-2 text-xs text-slate-600 leading-relaxed">{b.detail}</p>
                </div>
              ))}
            </div>
            <div className="rounded-lg border border-teal-500/40 bg-teal-50/70 px-4 py-3 text-xs">
              <span className="font-bold text-teal-800">{slide.calloutTitle}：</span>
              <span className="text-slate-700">{slide.calloutBody}</span>
            </div>
          </div>
        )}

        {slide.kind === 'task3-scale-conflict' && (
          <div className="flex flex-col justify-between gap-3 h-full">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              <div className="bg-white border border-red-300 rounded-lg p-3">
                <div className="text-xs font-bold text-red-700 mb-1">
                  错误示范：单纵轴合图（得分线被压扁贴底）
                </div>
                <DualAxisSvgChart singleAxisMode hideAnnotations height={175} />
              </div>
              <div className="bg-white border border-teal-400 rounded-lg p-3">
                <div className="text-xs font-bold text-teal-700 mb-1">
                  正确破局：启用【次坐标轴】双轴分治呈现
                </div>
                <DualAxisSvgChart hideAnnotations height={175} />
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              {slide.bullets.map((b, idx) => (
                <div
                  key={idx}
                  className={`rounded-lg border p-3 text-xs ${
                    idx === 1
                      ? 'bg-blue-50/70 border-blue-300'
                      : 'bg-white border-slate-200'
                  }`}
                >
                  <div className="font-bold text-blue-900">{b.label}</div>
                  <p className="mt-1 text-slate-600">{b.detail}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {slide.kind === 'task3-dual-axis-guide' && (
          <div className="flex flex-col justify-between gap-3.5 h-full">
            <div className="grid grid-cols-12 gap-3.5 flex-1">
              <div className="col-span-12 md:col-span-6 flex flex-col gap-3">
                {slide.bullets.slice(0, 2).map((b, idx) => (
                  <div
                    key={idx}
                    className={`rounded-lg border p-3.5 flex-1 ${
                      idx === 1
                        ? 'bg-blue-50/70 border-blue-400'
                        : 'bg-white border-slate-200'
                    }`}
                  >
                    <div
                      className={`text-sm font-bold ${
                        idx === 1 ? 'text-blue-900' : 'text-teal-700'
                      }`}
                    >
                      {b.label}
                    </div>
                    <p className="mt-1.5 text-xs text-slate-700 leading-relaxed">
                      {b.detail}
                    </p>
                  </div>
                ))}
              </div>
              <div className="col-span-12 md:col-span-6 bg-white border border-slate-200 rounded-lg p-4 flex flex-col justify-between">
                <div>
                  <div className="text-sm font-bold text-blue-900">
                    {slide.bullets[2]?.label}
                  </div>
                  <div className="mt-2.5 space-y-2 text-xs text-slate-700 leading-relaxed">
                    <p>1. 图表主标题：明确主体与内容（如“学号08学习轨迹双轴变化图”）。</p>
                    <p>2. 双纵轴标注：左主轴“得分（分）”、右次轴“总用时（秒）”。</p>
                    <p>3. 图例与曲线样式：通过实线/虚线与高对比色彩区分双维走势。</p>
                  </div>
                </div>
                <div className="mt-2 pt-2 border-t border-slate-100 text-[11px] text-slate-500">
                  对应教案图3：学生绘制完成的“得分与总用时”双轴组合折线图作品示例
                </div>
              </div>
            </div>
            <div className="rounded-lg border border-amber-300 bg-amber-50 px-4 py-2.5 text-xs">
              <span className="font-bold text-amber-800">{slide.calloutTitle}：</span>
              <span className="text-slate-800">{slide.calloutBody}</span>
            </div>
          </div>
        )}

        {slide.kind === 'task4-xiaozhang-chart' && (
          <div className="grid grid-cols-12 gap-4 h-full">
            <div className="col-span-12 md:col-span-8 bg-white border border-slate-200 rounded-lg p-3.5 flex flex-col justify-between">
              <div className="flex items-center justify-between text-xs mb-1">
                <span className="font-bold text-blue-900">
                  小张同学（已脱敏）16次提交“得分与总用时”双轴轨迹图（可悬停查看明细）
                </span>
              </div>
              <DualAxisSvgChart height={235} />
            </div>
            <div className="col-span-12 md:col-span-4 flex flex-col justify-between gap-2">
              {slide.bullets.slice(0, 4).map((b, idx) => (
                <div
                  key={idx}
                  className={`rounded-lg border px-3 py-2 text-[11.5px] ${
                    idx === 1
                      ? 'bg-red-50 border-red-300'
                      : idx === 2
                      ? 'bg-teal-50 border-teal-300'
                      : 'bg-white border-slate-200'
                  }`}
                >
                  <div
                    className={`font-bold ${
                      idx === 1
                        ? 'text-red-700'
                        : idx === 2
                        ? 'text-teal-700'
                        : 'text-blue-900'
                    }`}
                  >
                    {b.label}
                  </div>
                  <div className="text-slate-700 mt-0.5">{b.detail}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {slide.kind === 'task4-targeted-56' && (
          <div className="grid grid-cols-12 gap-4 h-full">
            <div className="col-span-12 md:col-span-7 bg-white border border-slate-200 rounded-lg p-4 flex flex-col justify-between">
              <div className="text-xs font-bold text-blue-900">
                教师端【智能靶向助教】：全班首答知识点正确率归因统计（对应教案图4）
              </div>
              <div className="flex-1 flex items-end justify-between gap-3 pt-6 pb-2 px-2">
                {DIAGNOSTIC_TOPICS.map((t) => (
                  <div key={t.topic} className="flex-1 flex flex-col items-center gap-1.5 h-full justify-end">
                    <span
                      className={`text-xs font-bold tabular-nums ${
                        t.isWeakest ? 'text-red-600' : 'text-teal-700'
                      }`}
                    >
                      {t.accuracy}%
                    </span>
                    <div
                      className={`w-full max-w-[54px] rounded-t transition-all ${
                        t.isWeakest
                          ? 'bg-red-600'
                          : 'bg-teal-600/85'
                      }`}
                      style={{ height: `${Math.max(24, t.accuracy * 1.65)}px` }}
                    />
                    <span
                      className={`text-[11px] text-center leading-tight ${
                        t.isWeakest ? 'font-bold text-red-700' : 'text-slate-600'
                      }`}
                    >
                      {t.shortLabel}
                    </span>
                  </div>
                ))}
              </div>
              <div className="border-t border-slate-100 pt-2 text-[11px] text-red-700 font-medium">
                靶向预警：《数据分析生命周期》首答仅 56%，需开展 1.5 分钟高精度补救精讲
              </div>
            </div>
            <div className="col-span-12 md:col-span-5 flex flex-col justify-between gap-2.5">
              {slide.bullets.map((b, idx) => (
                <div
                  key={idx}
                  className={`rounded-lg border p-3 text-xs ${
                    idx === 0
                      ? 'bg-red-50 border-red-300'
                      : 'bg-white border-slate-200'
                  }`}
                >
                  <div
                    className={`font-bold ${
                      idx === 0 ? 'text-red-700' : 'text-blue-900'
                    }`}
                  >
                    {b.label}
                  </div>
                  <p className="mt-1 text-slate-700 leading-relaxed">{b.detail}</p>
                </div>
              ))}
              <div className="bg-blue-50/70 border border-blue-200 rounded-lg p-3 text-[11.5px] text-slate-700">
                <strong className="text-blue-900">{slide.calloutTitle}：</strong>
                {slide.calloutBody}
              </div>
            </div>
          </div>
        )}

        {slide.kind === 'task5-ethics-closing' && (
          <div className="grid grid-cols-12 gap-4 h-full">
            <div className="col-span-12 md:col-span-5 bg-white border border-slate-200 rounded-lg p-4 flex flex-col justify-between">
              <div className="text-xs font-bold text-blue-900">
                课尾即时反馈问卷：核心能力达标预期（目标 ≥90%）
              </div>
              <div className="space-y-3.5 my-auto py-2">
                {[
                  { name: '按时间升序重排清洗', val: 95 },
                  { name: '文本型数字转换为数值', val: 92 },
                  { name: '次坐标轴双轴折线图', val: 90 },
                  { name: '匿名脱敏与AI伦理意识', val: 96 },
                ].map((item) => (
                  <div key={item.name} className="space-y-1">
                    <div className="flex justify-between text-xs">
                      <span className="text-slate-700 font-medium">{item.name}</span>
                      <span className="font-bold text-teal-700 tabular-nums">{item.val}%</span>
                    </div>
                    <div className="h-2.5 bg-slate-100 rounded overflow-hidden">
                      <div
                        className="h-full bg-teal-600 rounded"
                        style={{ width: `${item.val}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
              <div className="text-[11px] text-slate-500 border-t border-slate-100 pt-2">
                大屏实时刷新全班统计柱状图，即时检验课堂学习达标度
              </div>
            </div>
            <div className="col-span-12 md:col-span-7 grid grid-cols-1 gap-2.5">
              {slide.bullets.map((b, idx) => (
                <div
                  key={idx}
                  className={`rounded-lg border px-3.5 py-2.5 text-xs ${
                    idx === 2
                      ? 'bg-teal-50/70 border-teal-400'
                      : 'bg-white border-slate-200'
                  }`}
                >
                  <div
                    className={`font-bold flex items-center gap-1.5 ${
                      idx === 2 ? 'text-teal-800' : 'text-blue-900'
                    }`}
                  >
                    {idx === 2 && <ShieldCheck className="w-3.5 h-3.5" />}
                    <span>{b.label}</span>
                  </div>
                  <p className="mt-1 text-slate-700">{b.detail}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {slide.kind === 'evaluation-rubric' && (
          <div className="bg-white border border-slate-200 rounded-lg overflow-hidden h-full flex flex-col justify-center">
            <table className="w-full text-xs border-collapse">
              <thead>
                <tr className="bg-blue-900 text-white">
                  <th className="px-3.5 py-2.5 text-left w-[20%]">评价维度</th>
                  <th className="px-3.5 py-2.5 text-left w-[42%]">核心观测指标</th>
                  <th className="px-3.5 py-2.5 text-left w-[24%]">评价方式与工具</th>
                  <th className="px-3.5 py-2.5 text-center w-[14%]">等级赋分</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {slide.bullets.map((b, idx) => {
                  const parts = b.detail.split('｜').map((s) => s.trim());
                  return (
                    <tr key={idx} className="hover:bg-slate-50">
                      <td className="px-3.5 py-3 font-bold text-blue-900 bg-blue-50/40">
                        {b.label}
                      </td>
                      <td className="px-3.5 py-3 text-slate-800">{parts[0] || b.detail}</td>
                      <td className="px-3.5 py-3 text-slate-600">{parts[1] || '课堂观察'}</td>
                      <td className="px-3.5 py-3 text-center font-bold text-amber-600">
                        {parts[2] || '☆☆☆'}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}

        {slide.kind === 'blackboard-design' && (
          <div className="flex flex-col justify-between gap-3.5 h-full">
            <div className="flex-1 rounded-xl bg-slate-900 border-2 border-slate-700 p-5 flex flex-col justify-between text-white">
              <div className="text-center text-sm md:text-base font-bold tracking-wide text-slate-100">
                4.3 用数据说话：基于伴随式数据的学习轨迹分析与可视化
              </div>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-3 my-2">
                {slide.bullets.slice(0, 4).map((b, idx) => (
                  <div
                    key={idx}
                    className={`rounded-lg bg-slate-800/90 border p-3.5 ${
                      idx === 1 || idx === 2 ? 'border-sky-400/70' : 'border-slate-600'
                    }`}
                  >
                    <div
                      className={`text-xs font-bold ${
                        idx === 1
                          ? 'text-amber-400'
                          : idx === 2
                          ? 'text-sky-400'
                          : 'text-emerald-400'
                      }`}
                    >
                      {b.label}
                    </div>
                    <p className="mt-2 text-xs text-slate-200 leading-relaxed">
                      {b.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
            <div className="rounded-lg border border-blue-200 bg-blue-50/80 px-4 py-2.5 text-xs font-semibold text-blue-900">
              {slide.calloutTitle}：{slide.calloutBody}
            </div>
          </div>
        )}

        {slide.kind === 'tiered-homework' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 h-full">
            <div className="bg-white border border-blue-300 rounded-lg p-4 flex flex-col justify-between">
              <div>
                <div className="text-sm font-bold text-blue-900">
                  {slide.bullets[0]?.label}
                </div>
                <p className="mt-2 text-xs text-slate-700 leading-relaxed">
                  {slide.bullets[0]?.detail}
                </p>
              </div>
              <div className="mt-3 bg-red-50 border border-red-200 rounded-lg p-3 text-xs">
                <div className="font-bold text-red-700">{slide.bullets[1]?.label}</div>
                <p className="mt-1 text-slate-700 leading-relaxed">
                  {slide.bullets[1]?.detail}
                </p>
              </div>
            </div>

            <div className="bg-teal-50/60 border border-teal-400 rounded-lg p-4 flex flex-col justify-between">
              <div>
                <div className="text-sm font-bold text-teal-800">
                  {slide.bullets[2]?.label}
                </div>
                <p className="mt-2 text-xs text-slate-700 leading-relaxed">
                  {slide.bullets[2]?.detail}
                </p>
              </div>
              <div className="mt-3 bg-white border border-slate-200 rounded-lg p-3 text-xs text-slate-600">
                <strong className="text-blue-900 block mb-1">分层弹性说明（适配农村生情）</strong>
                必做任务保障全体学生落实轨迹反思与脱敏规范；选做任务面向具备居家电脑条件的同学迁移应用。
              </div>
            </div>
          </div>
        )}

        {slide.kind === 'innovation-summary' && (
          <div className="flex flex-col justify-between gap-3 h-full">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
              {slide.bullets.slice(0, 3).map((b, idx) => (
                <div
                  key={idx}
                  className={`rounded-lg border p-3.5 bg-white ${
                    idx === 1 ? 'border-blue-500' : 'border-slate-200'
                  }`}
                >
                  <div className="text-xs font-bold text-blue-900 flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-teal-600 shrink-0" />
                    <span>{b.label}</span>
                  </div>
                  <p className="mt-2 text-[11.5px] text-slate-600 leading-relaxed">
                    {b.detail}
                  </p>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-5 gap-2 bg-white border border-slate-200 rounded-lg p-2.5 text-center text-[11px]">
              {COMPETITION_RUBRIC.map((r) => (
                <div key={r.dimension} className="px-1">
                  <div className="font-bold text-blue-900">
                    {r.dimension}（{r.weight}分）
                  </div>
                  <div className="text-teal-700 font-mono mt-0.5">{r.slideRefs}</div>
                </div>
              ))}
            </div>

            <div className="bg-blue-50/70 border border-blue-200 rounded-lg px-4 py-2 text-[11.5px] text-slate-800">
              <strong className="text-blue-900">{slide.calloutTitle}：</strong>
              {slide.calloutBody}
            </div>
          </div>
        )}
      </div>

      {/* Footer */}
      {!compact && (
        <div className="px-6 py-2 border-t border-slate-200 bg-white flex items-center justify-between text-[11px] text-slate-500 shrink-0">
          <span className="truncate">
            {metadata.textbookVersion}
            {metadata.gradeTerm} · {metadata.lessonTitle} · 汇报人：{metadata.teacherName}（
            {metadata.schoolName}）
          </span>
          <span className="font-bold text-blue-900 tabular-nums shrink-0">
            {String(displayNumber).padStart(2, '0')} / {String(totalSlides).padStart(2, '0')}
          </span>
        </div>
      )}
    </div>
  );
}
