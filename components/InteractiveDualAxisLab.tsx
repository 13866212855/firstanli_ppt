'use client';

import React, { useMemo, useState } from 'react';
import { XIAO_ZHANG_ATTEMPTS } from '@/lib/presentation-data';
import { ArrowUpDown, Binary, Layers, RotateCcw } from 'lucide-react';

export default function InteractiveDualAxisLab() {
  const [isSortedAsc, setIsSortedAsc] = useState(false);
  const [isConvertedNumeric, setIsConvertedNumeric] = useState(false);
  const [useSecondaryAxis, setUseSecondaryAxis] = useState(false);
  const [selectedAttempt, setSelectedAttempt] = useState<number>(5);

  const displayRows = useMemo(() => {
    const base = [...XIAO_ZHANG_ATTEMPTS];
    if (!isSortedAsc) {
      // Raw export order: newest timestamp first
      return base.sort((a, b) => a.rawOrder - b.rawOrder);
    }
    return base.sort((a, b) => a.attempt - b.attempt);
  }, [isSortedAsc]);

  const activePoint =
    XIAO_ZHANG_ATTEMPTS.find((p) => p.attempt === selectedAttempt) ||
    XIAO_ZHANG_ATTEMPTS[4];

  const handleReset = () => {
    setIsSortedAsc(false);
    setIsConvertedNumeric(false);
    setUseSecondaryAxis(false);
    setSelectedAttempt(5);
  };

  // Chart SVG dimensions
  const w = 640;
  const h = 280;
  const padL = 46;
  const padR = useSecondaryAxis ? 52 : 24;
  const padT = 26;
  const padB = 34;
  const plotW = w - padL - padR;
  const plotH = h - padT - padB;

  const chartPoints = displayRows;
  const getX = (i: number) => padL + (i / (chartPoints.length - 1)) * plotW;
  const getYScore = (score: number) => {
    const maxVal = useSecondaryAxis ? 100 : 300;
    return padT + plotH - (score / maxVal) * plotH;
  };
  const getYDur = (sec: number) => padT + plotH - (sec / 300) * plotH;

  const scorePath = chartPoints
    .map((d, i) => `${i === 0 ? 'M' : 'L'} ${getX(i).toFixed(1)} ${getYScore(d.score).toFixed(1)}`)
    .join(' ');
  const durPath = chartPoints
    .map((d, i) => `${i === 0 ? 'M' : 'L'} ${getX(i).toFixed(1)} ${getYDur(d.durationSec).toFixed(1)}`)
    .join(' ');

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* Top interactive step toolbar */}
      <div className="bg-white border border-slate-200 rounded-lg p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-bold text-slate-900">
            课堂难点交互仿真：CSV三步清洗与“次坐标轴”量纲解放演示台
          </h2>
          <p className="mt-1 text-xs text-slate-600">
            按课堂真实教学顺序依次触发清洗与建模操作，直观向学生或评审展示“脏数据 → 双轴轨迹图”的演变原理。
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => setIsSortedAsc((v) => !v)}
            className={`px-3.5 py-2 rounded-md text-xs font-medium border transition-colors flex items-center gap-1.5 whitespace-nowrap cursor-pointer ${
              isSortedAsc
                ? 'bg-blue-900 text-white border-blue-900'
                : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50'
            }`}
          >
            <ArrowUpDown className="w-3.5 h-3.5" />
            <span>1. 按完成时间升序</span>
          </button>

          <button
            type="button"
            onClick={() => setIsConvertedNumeric((v) => !v)}
            className={`px-3.5 py-2 rounded-md text-xs font-medium border transition-colors flex items-center gap-1.5 whitespace-nowrap cursor-pointer ${
              isConvertedNumeric
                ? 'bg-teal-700 text-white border-teal-700'
                : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50'
            }`}
          >
            <Binary className="w-3.5 h-3.5" />
            <span>2. 文本转换为数字</span>
          </button>

          <button
            type="button"
            onClick={() => setUseSecondaryAxis((v) => !v)}
            className={`px-3.5 py-2 rounded-md text-xs font-medium border transition-colors flex items-center gap-1.5 whitespace-nowrap cursor-pointer ${
              useSecondaryAxis
                ? 'bg-blue-700 text-white border-blue-700'
                : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            <span>3. 启用次坐标轴</span>
          </button>

          <button
            type="button"
            onClick={handleReset}
            className="px-3 py-2 rounded-md text-xs font-medium text-slate-600 border border-slate-200 hover:bg-slate-100 flex items-center gap-1 whitespace-nowrap cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>重置初始态</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Live CSV Table */}
        <div className="lg:col-span-5 bg-white border border-slate-200 rounded-lg p-4 flex flex-col">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-bold text-slate-900">
              个人伴随式CSV日志预览（小张同学 · 已脱敏）
            </h3>
            <span className="text-[11px] font-mono text-slate-500 tabular-nums">
              {isSortedAsc ? '时间正序' : '原始倒序'} · {isConvertedNumeric ? '数值右对齐' : '文本左对齐'}
            </span>
          </div>

          <div className="overflow-auto max-h-[380px] border border-slate-200 rounded">
            <table className="w-full text-xs border-collapse tabular-nums">
              <thead className="bg-slate-100 sticky top-0">
                <tr>
                  <th className="px-2.5 py-2 text-center border-b border-slate-200">
                    {isSortedAsc ? '提交序号' : '原始行'}
                  </th>
                  <th className="px-2.5 py-2 text-left border-b border-slate-200">完成时间</th>
                  <th
                    className={`px-2.5 py-2 border-b border-slate-200 ${
                      isConvertedNumeric ? 'text-right' : 'text-left'
                    }`}
                  >
                    得分
                  </th>
                  <th
                    className={`px-2.5 py-2 border-b border-slate-200 ${
                      isConvertedNumeric ? 'text-right' : 'text-left'
                    }`}
                  >
                    总用时(秒)
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {displayRows.map((row) => {
                  const isSelected = row.attempt === selectedAttempt;
                  return (
                    <tr
                      key={row.attempt}
                      onClick={() => setSelectedAttempt(row.attempt)}
                      className={`cursor-pointer transition-colors ${
                        isSelected ? 'bg-blue-50' : 'hover:bg-slate-50'
                      }`}
                    >
                      <td className="px-2.5 py-1.5 text-center font-mono text-slate-600">
                        {isSortedAsc ? row.attempt : row.rawOrder}
                      </td>
                      <td className="px-2.5 py-1.5 font-mono text-slate-700">
                        {row.timestamp}
                      </td>
                      <td
                        className={`px-2.5 py-1.5 font-mono relative ${
                          isConvertedNumeric
                            ? 'text-right font-semibold text-blue-700'
                            : 'text-left text-red-700 bg-amber-50/40'
                        }`}
                      >
                        {!isConvertedNumeric && (
                          <span
                            className="inline-block w-1.5 h-1.5 bg-emerald-600 mr-1 align-top"
                            title="文本型数字警告角标"
                          />
                        )}
                        {isConvertedNumeric ? row.score : row.scoreText}
                      </td>
                      <td
                        className={`px-2.5 py-1.5 font-mono ${
                          isConvertedNumeric
                            ? 'text-right text-slate-900'
                            : 'text-left text-red-700 bg-amber-50/40'
                        }`}
                      >
                        {isConvertedNumeric ? row.durationSec : row.durationSecText}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <p className="mt-2.5 text-[11px] text-slate-500">
            点击任意数据行可在右侧图表中高亮对应提交轮次；未点击“文本转换为数字”前，带引号前缀与左上角绿色角标的单元格在电子表格中无法直接绘制数值折线。
          </p>
        </div>

        {/* Right: Live Transforming Chart */}
        <div className="lg:col-span-7 bg-white border border-slate-200 rounded-lg p-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-2 mb-2">
              <h3 className="text-sm font-bold text-slate-900">
                实时可视化输出：{useSecondaryAxis ? '双轴组合折线图（量纲已分离）' : '单纵轴折线图（量纲压制态）'}
              </h3>
              <span className="text-xs text-slate-500 tabular-nums">
                {isConvertedNumeric ? '数值校验通过' : '等待文本转数值'}
              </span>
            </div>

            {!isConvertedNumeric ? (
              <div className="h-[280px] border border-dashed border-slate-300 rounded-lg bg-slate-50 flex flex-col items-center justify-center text-center px-6">
                <Binary className="w-8 h-8 text-amber-600 mb-2" />
                <div className="text-sm font-bold text-slate-900">
                  电子表格提示：无法用“文本型数字”生成有效数值折线
                </div>
                <p className="mt-1.5 text-xs text-slate-600 max-w-md leading-relaxed">
                  当前“得分”与“总用时”列仍为左对齐文本格式（带绿色警告角标）。请点击上方「2. 文本转换为数字」完成清洗，即可唤醒实时折线图！
                </p>
              </div>
            ) : (
              <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-auto overflow-visible">
                {[0, 0.25, 0.5, 0.75, 1].map((t, idx) => {
                  const y = padT + plotH * (1 - t);
                  return (
                    <g key={idx}>
                      <line x1={padL} y1={y} x2={w - padR} y2={y} stroke="#E2E8F0" strokeWidth="1" />
                      <text
                        x={padL - 8}
                        y={y + 3}
                        textAnchor="end"
                        className="fill-blue-700 text-[10px] font-mono tabular-nums"
                      >
                        {useSecondaryAxis ? Math.round(t * 100) : Math.round(t * 300)}
                      </text>
                      {useSecondaryAxis && (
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

                <text x={padL} y={14} className="fill-blue-800 text-[10.5px] font-semibold">
                  {useSecondaryAxis ? '左轴：得分（0–100分）' : '单一纵轴（0–300）'}
                </text>
                {useSecondaryAxis && (
                  <text x={w - padR} y={14} textAnchor="end" className="fill-red-600 text-[10.5px] font-semibold">
                    右轴：总用时（0–300秒）
                  </text>
                )}

                {chartPoints.map((d, i) => (
                  <text
                    key={d.attempt}
                    x={getX(i)}
                    y={h - 10}
                    textAnchor="middle"
                    className="fill-slate-500 text-[10px] font-mono tabular-nums"
                  >
                    {isSortedAsc ? `#${d.attempt}` : d.timestamp.slice(3)}
                  </text>
                ))}

                <path d={durPath} fill="none" stroke="#DC2626" strokeWidth="2" strokeDasharray="5 3" />
                <path d={scorePath} fill="none" stroke="#1D4ED8" strokeWidth="2.8" />

                {chartPoints.map((d, i) => {
                  const isSel = d.attempt === selectedAttempt;
                  return (
                    <g
                      key={d.attempt}
                      onClick={() => setSelectedAttempt(d.attempt)}
                      className="cursor-pointer"
                    >
                      <circle
                        cx={getX(i)}
                        cy={getYDur(d.durationSec)}
                        r={isSel ? 5 : 3.2}
                        fill="#FFFFFF"
                        stroke="#DC2626"
                        strokeWidth="1.8"
                      />
                      <circle
                        cx={getX(i)}
                        cy={getYScore(d.score)}
                        r={isSel ? 6 : 3.8}
                        fill={d.attempt === 5 ? '#DC2626' : d.attempt === 9 ? '#0D9488' : '#1D4ED8'}
                        stroke="#FFFFFF"
                        strokeWidth="1.5"
                      />
                    </g>
                  );
                })}
              </svg>
            )}
          </div>

          <div className="mt-4 border-t border-slate-200 pt-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
            <div>
              <span className="font-bold text-blue-900 tabular-nums">
                当前聚焦：第 {activePoint.attempt} 次（{activePoint.timestamp}）
              </span>
              <span className="mx-2 text-slate-300">|</span>
              <span className="text-slate-700">{activePoint.note}</span>
            </div>
            <div className="font-mono tabular-nums shrink-0 text-slate-800">
              得分 <strong className="text-blue-700">{activePoint.score}</strong> · 用时{' '}
              <strong className="text-red-600">{activePoint.durationSec}s</strong>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
