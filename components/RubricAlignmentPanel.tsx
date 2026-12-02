'use client';

import React, { useEffect, useState } from 'react';
import {
  COMPETITION_RUBRIC,
  DeckMetadata,
} from '@/lib/presentation-data';
import {
  BasicInfoFields,
  DEFAULT_BASIC_INFO,
  OPTIMIZATION_HIGHLIGHTS,
} from '@/lib/documents-data';
import {
  buildBasicInfoDocxBlob,
  buildLessonPlanDocxBlob,
  buildUnitPlanDocxBlob,
} from '@/lib/docx-exporter';
import classroomSocraticImg from '@/src/assets/images/classroom_ai_socratic_1796217177154.jpg';
import {
  CheckSquare,
  Download,
  ExternalLink,
  Eye,
  ShieldAlert,
  Square,
} from 'lucide-react';

type MaterialId = 'basic-info' | 'unit-plan' | 'lesson-plan' | 'pptx-deck';

interface RubricAlignmentPanelProps {
  metadata: DeckMetadata;
  onJumpToSlideNumber: (slideNumber: number) => void;
  onExportPptx: () => Promise<void>;
  isExportingPptx: boolean;
}

const STORAGE_KEY_BASIC_INFO = 'ai_studio_liujy_basic_info_v1';

export default function RubricAlignmentPanel({
  metadata,
  onJumpToSlideNumber,
  onExportPptx,
  isExportingPptx,
}: RubricAlignmentPanelProps) {
  const [checkedIds, setCheckedIds] = useState<string[]>([]);
  const [basicInfo, setBasicInfo] = useState<BasicInfoFields>(DEFAULT_BASIC_INFO);
  const [activeInspectId, setActiveInspectId] = useState<MaterialId>('lesson-plan');
  const [exportingId, setExportingId] = useState<MaterialId | null>(null);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      try {
        const saved = window.localStorage.getItem(STORAGE_KEY_BASIC_INFO);
        if (saved) {
          const parsed = JSON.parse(saved) as Partial<BasicInfoFields>;
          setBasicInfo((prev) => ({ ...prev, ...parsed }));
        }
      } catch {
        // Ignore storage read errors
      }
    }, 0);
    return () => window.clearTimeout(timer);
  }, []);

  const updateBasicField = <K extends keyof BasicInfoFields>(
    key: K,
    val: BasicInfoFields[K]
  ) => {
    const next = { ...basicInfo, [key]: val };
    setBasicInfo(next);
    try {
      window.localStorage.setItem(STORAGE_KEY_BASIC_INFO, JSON.stringify(next));
    } catch {
      // Ignore storage write errors
    }
  };

  const toggleCheck = (id: string) => {
    setCheckedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const markChecked = (id: string) => {
    setCheckedIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
  };

  const triggerBlobDownload = (blob: Blob, fileName: string, materialLabel: string) => {
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = fileName;
    document.body.appendChild(a);
    a.click();
    a.remove();
    window.setTimeout(() => window.URL.revokeObjectURL(url), 1000);

    const sizeText =
      blob.size >= 1024 * 1024
        ? `${(blob.size / (1024 * 1024)).toFixed(2)} MB`
        : `${Math.round(blob.size / 1024)} KB`;
    setStatusMessage(`已成功导出《${materialLabel}》（${sizeText} · 可直接用 Word / WPS 打开核验上报）`);
  };

  const handleExportMaterial = async (id: MaterialId) => {
    setStatusMessage(null);
    if (id === 'pptx-deck') {
      await onExportPptx();
      markChecked('pptx-deck');
      return;
    }

    setExportingId(id);
    try {
      const teacher = (metadata.teacherName || '刘家阳').replace(/[\\/:*?"<>|]/g, '');
      if (id === 'basic-info') {
        const blob = await buildBasicInfoDocxBlob(metadata, basicInfo);
        triggerBlobDownload(blob, `${teacher}+基本信息表.docx`, `${teacher}+基本信息表`);
        markChecked('basic-info');
      } else if (id === 'unit-plan') {
        const blob = await buildUnitPlanDocxBlob(metadata);
        triggerBlobDownload(
          blob,
          `${teacher}-第4单元物联网数据使用-单元整体规划（优化版）.docx`,
          '单元整体规划（模板1）'
        );
        markChecked('unit-plan');
      } else if (id === 'lesson-plan') {
        const blob = await buildLessonPlanDocxBlob(metadata, classroomSocraticImg.src);
        triggerBlobDownload(
          blob,
          `${teacher}-4.3用数据说话-课时教学设计（优化版）.docx`,
          '课时教学设计（模板2）'
        );
        markChecked('lesson-plan');
      }
    } catch {
      setStatusMessage('文档导出失败，请刷新页面后重试。');
    } finally {
      setExportingId(null);
    }
  };

  const materialItems: {
    id: MaterialId;
    title: string;
    detail: string;
    btnLabel: string;
  }[] = [
    {
      id: 'basic-info',
      title: `《${metadata.teacherName || '刘家阳'}+基本信息表》独立文件（DOCX）`,
      detail:
        '严格按通知“姓名+基本信息表”格式编排，已预填安徽省阜阳市、专题三及学校意识形态/原创性合规审核意见，导出后补充手机号邮箱并加盖公章即可。',
      btnLabel: '导出 DOCX',
    },
    {
      id: 'unit-plan',
      title: '《单元整体规划》（模板1 · 优化版 DOCX）',
      detail:
        '优化单元课标价值引领，补齐各课时核心驱动问题、过程性评价证据链及三大创新点，并自动内嵌高清《图1：第4单元内容结构与素养进阶图》。',
      btnLabel: '导出 DOCX',
    },
    {
      id: 'lesson-plan',
      title: '《课时教学设计》（模板2 · 优化版 DOCX）',
      detail:
        '补齐生成式AI应用规范、1★/2★/3★评价判据、AI伦理风险四位一体反思，修复作业编号并直接嵌入图1—图5全套高清教学图示。',
      btnLabel: '导出 DOCX',
    },
    {
      id: 'pptx-deck',
      title: '《教学课件》（模板3 · 完整申报版 PPTX）',
      detail:
        '含小张同学16次双轴组合折线图、CSV清洗对比表、56%《数据分析生命周期》靶向柱状图及逐页演讲者备注，导出即可直接打开演示。',
      btnLabel: '导出 PPTX',
    },
  ];

  const activeHighlight =
    OPTIMIZATION_HIGHLIGHTS.find((h) => h.materialId === activeInspectId) ||
    OPTIMIZATION_HIGHLIGHTS[2];

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* Header summary */}
      <div className="bg-white border border-slate-200 rounded-lg p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-bold text-slate-900">
            一等奖复审标准（满分100分）对标与全套上报材料优化导出
          </h2>
          <p className="mt-1 text-xs text-slate-600">
            严格对照教育部课程教材研究所、北京师范大学出版社《信息科技学科案例遴选标准》对四项上报材料逐一精修，支持直接导出 Word（DOCX）与课件（PPTX）。
          </p>
        </div>
        <div className="text-xs text-slate-700 bg-slate-50 border border-slate-200 rounded-md px-3.5 py-2.5 shrink-0">
          <div className="font-semibold text-blue-900">官方申报信息</div>
          <div className="mt-0.5 tabular-nums">
            截止：{metadata.deadline} · 网址：{metadata.uploadUrl}
          </div>
        </div>
      </div>

      {/* 5 Rubric dimensions table */}
      <div className="bg-white border border-slate-200 rounded-lg overflow-hidden">
        <div className="px-5 py-3.5 border-b border-slate-200 flex items-center justify-between">
          <h3 className="text-sm font-bold text-slate-900">
            复审阶段五大维度逐项证据映射（共100分）
          </h3>
          <span className="text-xs text-slate-500">点击页码可直接跳转预览对应幻灯片</span>
        </div>

        <div className="divide-y divide-slate-200">
          {COMPETITION_RUBRIC.map((item) => {
            const pageNumbers = item.slideRefs
              .split(',')
              .map((s) => parseInt(s.replace(/\D/g, ''), 10))
              .filter((n) => !Number.isNaN(n));

            return (
              <div
                key={item.dimension}
                className="p-5 grid grid-cols-1 md:grid-cols-12 gap-4 items-start"
              >
                <div className="md:col-span-3">
                  <div className="text-sm font-bold text-blue-900">
                    {item.dimension}
                  </div>
                  <div className="mt-0.5 text-xs font-mono font-semibold text-teal-700 tabular-nums">
                    分值权重：{item.weight} 分
                  </div>
                </div>

                <div className="md:col-span-4 text-xs text-slate-600 leading-relaxed">
                  <span className="font-semibold text-slate-800 block mb-0.5">
                    遴选标准要求
                  </span>
                  {item.requirement}
                </div>

                <div className="md:col-span-3 text-xs text-slate-700 leading-relaxed">
                  <span className="font-semibold text-slate-800 block mb-0.5">
                    本案核心支撑证据
                  </span>
                  {item.evidenceInCase}
                </div>

                <div className="md:col-span-2 flex flex-wrap gap-1.5 md:justify-end">
                  {pageNumbers.map((num) => (
                    <button
                      key={num}
                      type="button"
                      onClick={() => onJumpToSlideNumber(num)}
                      className="px-2.5 py-1 text-xs font-mono font-semibold rounded border border-blue-200 bg-blue-50 text-blue-800 hover:bg-blue-100 transition-colors cursor-pointer tabular-nums"
                    >
                      P{String(num).padStart(2, '0')}
                    </button>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Bottom 2 columns: Submission checklist WITH EXPORT BUTTONS + Redlines */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7 bg-white border border-slate-200 rounded-lg p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-sm font-bold text-slate-900">
              上报前材料核验清单与逐项导出（{checkedIds.length}/{materialItems.length}）
            </h3>
            <span className="text-xs text-slate-500">纯电子化上传，不收取纸质文本</span>
          </div>

          {statusMessage && (
            <div className="px-3.5 py-2 rounded-md border border-teal-300 bg-teal-50 text-xs font-medium text-teal-800">
              {statusMessage}
            </div>
          )}

          <div className="divide-y divide-slate-100">
            {materialItems.map((item) => {
              const checked = checkedIds.includes(item.id);
              const isBusy =
                exportingId === item.id ||
                (item.id === 'pptx-deck' && isExportingPptx);
              const isInspecting = activeInspectId === item.id;

              return (
                <div
                  key={item.id}
                  className={`py-3.5 px-2.5 rounded transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                    isInspecting ? 'bg-slate-50' : 'hover:bg-slate-50/70'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => toggleCheck(item.id)}
                    className="flex-1 flex items-start gap-3 text-left cursor-pointer"
                  >
                    {checked ? (
                      <CheckSquare className="w-4 h-4 text-teal-700 mt-0.5 shrink-0" />
                    ) : (
                      <Square className="w-4 h-4 text-slate-400 mt-0.5 shrink-0" />
                    )}
                    <div>
                      <div
                        className={`text-xs font-bold ${
                          checked ? 'text-teal-800' : 'text-slate-900'
                        }`}
                      >
                        {item.title}
                      </div>
                      <p className="mt-1 text-xs text-slate-600 leading-relaxed">
                        {item.detail}
                      </p>
                    </div>
                  </button>

                  <div className="flex items-center gap-2 shrink-0 self-end sm:self-center">
                    <button
                      type="button"
                      onClick={() => setActiveInspectId(item.id)}
                      className={`px-2.5 py-1.5 text-xs font-medium rounded-md border transition-colors flex items-center gap-1 whitespace-nowrap cursor-pointer ${
                        isInspecting
                          ? 'border-blue-600 bg-blue-50 text-blue-800'
                          : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-100'
                      }`}
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>优化点</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => handleExportMaterial(item.id)}
                      disabled={isBusy}
                      className="px-3 py-1.5 text-xs font-semibold rounded-md bg-blue-900 hover:bg-blue-800 disabled:opacity-60 text-white transition-colors flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>{isBusy ? '生成中...' : item.btnLabel}</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right: Redlines + Active Material Optimization Details / Basic Info Quick Fill */}
        <div className="lg:col-span-5 space-y-5">
          {/* Active Material Optimization Breakdown */}
          <div className="bg-white border border-slate-200 rounded-lg p-5 space-y-3">
            <div className="flex items-center justify-between border-b border-slate-100 pb-2.5">
              <h3 className="text-sm font-bold text-blue-900">
                精修提升说明：{activeHighlight.title}
              </h3>
            </div>

            <div className="space-y-2.5 text-xs">
              {activeHighlight.upgrades.map((u, idx) => (
                <div
                  key={idx}
                  className="bg-slate-50 border border-slate-200 rounded-md p-3"
                >
                  <div className="font-bold text-slate-900">
                    {idx + 1}. {u.aspect}
                  </div>
                  <p className="mt-1 text-slate-600 leading-relaxed">{u.detail}</p>
                </div>
              ))}
            </div>

            {activeInspectId === 'basic-info' && (
              <div className="pt-2 border-t border-slate-200 space-y-2.5 text-xs">
                <div className="font-bold text-slate-900">
                  补充个人联络信息（导出“{metadata.teacherName}+基本信息表.docx”自动带入）
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block text-slate-600 mb-1">联系电话</label>
                    <input
                      type="text"
                      placeholder="请输入手机号码"
                      value={basicInfo.phone}
                      onChange={(e) => updateBasicField('phone', e.target.value)}
                      className="w-full px-2.5 py-1.5 border border-slate-300 rounded focus:outline-none focus:border-blue-600"
                    />
                  </div>
                  <div>
                    <label className="block text-slate-600 mb-1">电子邮箱</label>
                    <input
                      type="email"
                      placeholder="请输入常用邮箱"
                      value={basicInfo.email}
                      onChange={(e) => updateBasicField('email', e.target.value)}
                      className="w-full px-2.5 py-1.5 border border-slate-300 rounded focus:outline-none focus:border-blue-600"
                    />
                  </div>
                  <div>
                    <label className="block text-slate-600 mb-1">邮政编码</label>
                    <input
                      type="text"
                      value={basicInfo.postalCode}
                      onChange={(e) => updateBasicField('postalCode', e.target.value)}
                      className="w-full px-2.5 py-1.5 border border-slate-300 rounded focus:outline-none focus:border-blue-600"
                    />
                  </div>
                  <div>
                    <label className="block text-slate-600 mb-1">联系地址</label>
                    <input
                      type="text"
                      value={basicInfo.address}
                      onChange={(e) => updateBasicField('address', e.target.value)}
                      className="w-full px-2.5 py-1.5 border border-slate-300 rounded focus:outline-none focus:border-blue-600"
                    />
                  </div>
                </div>
              </div>
            )}

            <div className="text-[11px] text-slate-500 pt-1">
              建议上报文件名：<span className="font-mono text-slate-700">{activeHighlight.fileNameHint}</span>
            </div>
          </div>

          {/* Disqualification Redlines */}
          <div className="bg-white border border-slate-200 rounded-lg p-5 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-sm font-bold text-red-700 mb-3">
                <ShieldAlert className="w-4 h-4 shrink-0" />
                <span>初审“不予入选”红线逐条排除</span>
              </div>
              <ul className="space-y-2 text-xs text-slate-700 leading-relaxed">
                <li>
                  <strong className="text-slate-900">1. 育人导向与政治性：</strong>
                  立德树人主线鲜明，农村校本教育公平与内网隐私防护无懈可击。
                </li>
                <li>
                  <strong className="text-slate-900">2. 严禁碎片化教学：</strong>
                  单元4.1—4.4贯通，本课28分钟（70%）深度实践，非孤立按键教学。
                </li>
                <li>
                  <strong className="text-slate-900">3. 创设真实情境：</strong>
                  伴随式CSV数据“所做即所得”，拒绝静态虚构素材。
                </li>
                <li>
                  <strong className="text-slate-900">4. 模板与配图完整：</strong>
                  优化版教案与单元规划已自动内嵌图1—图5与单元结构图，无文字占位遗漏。
                </li>
              </ul>
            </div>

            <div className="mt-4 pt-3 border-t border-slate-200 flex items-center justify-between text-xs text-slate-600">
              <span>上报平台入口</span>
              <span className="font-mono text-blue-700 flex items-center gap-1">
                <span>{metadata.uploadUrl}</span>
                <ExternalLink className="w-3 h-3" />
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
