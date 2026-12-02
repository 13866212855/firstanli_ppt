'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { MotionConfig, motion, AnimatePresence } from 'motion/react';
import {
  DeckMetadata,
  DEFAULT_DECK_METADATA,
  DEFAULT_SLIDES,
  SlideData,
} from '@/lib/presentation-data';
import { generateCompetitionPptxBlob } from '@/lib/pptx-builder';
import coverIotPlantImg from '@/src/assets/images/cover_iot_plant_1796217175791.jpg';
import classroomSocraticImg from '@/src/assets/images/classroom_ai_socratic_1796217177154.jpg';
import SlideCanvas from './SlideCanvas';
import InteractiveDualAxisLab from './InteractiveDualAxisLab';
import RubricAlignmentPanel from './RubricAlignmentPanel';
import {
  ChevronLeft,
  ChevronRight,
  Download,
  Maximize2,
  Minimize2,
  RotateCcw,
} from 'lucide-react';

type ActiveTab = 'preview' | 'edit' | 'lab' | 'rubric';

const STORAGE_KEY_SLIDES = 'ai_studio_liujy_slides_v1';
const STORAGE_KEY_META = 'ai_studio_liujy_meta_v1';

export default function WorkspaceShell() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('preview');
  const [includeReviewSlides, setIncludeReviewSlides] = useState<boolean>(true);
  const [slides, setSlides] = useState<SlideData[]>(DEFAULT_SLIDES);
  const [metadata, setMetadata] = useState<DeckMetadata>(DEFAULT_DECK_METADATA);
  const [selectedSlideId, setSelectedSlideId] = useState<string>(DEFAULT_SLIDES[0].id);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);
  const [isExporting, setIsExporting] = useState<boolean>(false);
  const [exportStatus, setExportStatus] = useState<string | null>(null);

  // Hydrate user edits from localStorage if available
  useEffect(() => {
    const timer = window.setTimeout(() => {
      try {
        const savedSlides = window.localStorage.getItem(STORAGE_KEY_SLIDES);
        const savedMeta = window.localStorage.getItem(STORAGE_KEY_META);
        if (savedSlides) {
          const parsed = JSON.parse(savedSlides) as SlideData[];
          if (Array.isArray(parsed) && parsed.length === DEFAULT_SLIDES.length) {
            setSlides(parsed);
          }
        }
        if (savedMeta) {
          const parsedMeta = JSON.parse(savedMeta) as Partial<DeckMetadata>;
          setMetadata((prev) => ({ ...prev, ...parsedMeta }));
        }
      } catch {
        // Ignore storage read errors
      }
    }, 0);
    return () => window.clearTimeout(timer);
  }, []);

  const persistEdits = (nextSlides: SlideData[], nextMeta: DeckMetadata) => {
    try {
      window.localStorage.setItem(STORAGE_KEY_SLIDES, JSON.stringify(nextSlides));
      window.localStorage.setItem(STORAGE_KEY_META, JSON.stringify(nextMeta));
    } catch {
      // Ignore storage write errors
    }
  };

  const visibleSlides = useMemo(() => {
    return includeReviewSlides
      ? slides
      : slides.filter((s) => !s.isReviewSupplement);
  }, [slides, includeReviewSlides]);

  const currentIdx = useMemo(() => {
    const idx = visibleSlides.findIndex((s) => s.id === selectedSlideId);
    return idx >= 0 ? idx : 0;
  }, [visibleSlides, selectedSlideId]);

  const currentSlide = visibleSlides[currentIdx] || visibleSlides[0];

  const goPrev = () => {
    if (currentIdx > 0) {
      setSelectedSlideId(visibleSlides[currentIdx - 1].id);
    }
  };

  const goNext = () => {
    if (currentIdx < visibleSlides.length - 1) {
      setSelectedSlideId(visibleSlides[currentIdx + 1].id);
    }
  };

  // Keyboard navigation in preview / fullscreen
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.isContentEditable)
      ) {
        return;
      }
      if (e.key === 'ArrowLeft') {
        setSelectedSlideId((prevId) => {
          const i = visibleSlides.findIndex((s) => s.id === prevId);
          return i > 0 ? visibleSlides[i - 1].id : prevId;
        });
      } else if (e.key === 'ArrowRight') {
        setSelectedSlideId((prevId) => {
          const i = visibleSlides.findIndex((s) => s.id === prevId);
          return i >= 0 && i < visibleSlides.length - 1
            ? visibleSlides[i + 1].id
            : prevId;
        });
      } else if (e.key === 'Escape' && isFullscreen) {
        setIsFullscreen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [visibleSlides, isFullscreen]);

  const loadBrowserImageDataUri = (src: string): Promise<string | null> => {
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
          canvas.width = img.naturalWidth || 1280;
          canvas.height = img.naturalHeight || 720;
          const ctx = canvas.getContext('2d');
          if (!ctx) {
            resolve(null);
            return;
          }
          ctx.drawImage(img, 0, 0);
          resolve(canvas.toDataURL('image/jpeg', 0.9));
        } catch {
          resolve(null);
        }
      };
      img.onerror = () => resolve(null);
      img.src = src;
    });
  };

  const handleExportPptx = async () => {
    setIsExporting(true);
    setExportStatus(null);
    try {
      const [coverImg, classroomImg] = await Promise.all([
        loadBrowserImageDataUri(coverIotPlantImg.src),
        loadBrowserImageDataUri(classroomSocraticImg.src),
      ]);

      const blob = await generateCompetitionPptxBlob({
        metadata,
        slides,
        includeReviewSlides,
        assets: { coverImg, classroomImg },
      });

      const header = new Uint8Array(await blob.slice(0, 2).arrayBuffer());
      const isValidZip = header[0] === 0x50 && header[1] === 0x4b; // 'PK'
      if (!isValidZip || blob.size < 10000) {
        throw new Error('生成的PPTX文件格式校验未通过');
      }

      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      const suffix = includeReviewSlides ? '完整申报版' : '纯课堂授课版';
      a.href = url;
      a.download = `${metadata.teacherName || '刘家阳'}-用数据说话-教学创新案例课件（${suffix}）.pptx`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      window.setTimeout(() => window.URL.revokeObjectURL(url), 1000);

      const sizeLabel =
        blob.size >= 1024 * 1024
          ? `${(blob.size / (1024 * 1024)).toFixed(2)} MB`
          : `${Math.round(blob.size / 1024)} KB`;

      setExportStatus(
        `已成功导出标准 PPTX（${sizeLabel} · ${visibleSlides.length}页 · 含原生双轴图表与备注）`
      );
    } catch {
      setExportStatus('PPTX导出失败，请刷新页面后重试。');
    } finally {
      setIsExporting(false);
    }
  };

  const updateCurrentSlide = (patch: Partial<SlideData>) => {
    const nextSlides = slides.map((s) =>
      s.id === currentSlide.id ? { ...s, ...patch } : s
    );
    setSlides(nextSlides);
    persistEdits(nextSlides, metadata);
  };

  const updateBullet = (bulletIdx: number, field: 'label' | 'detail', val: string) => {
    const nextBullets = currentSlide.bullets.map((b, i) =>
      i === bulletIdx ? { ...b, [field]: val } : b
    );
    updateCurrentSlide({ bullets: nextBullets });
  };

  const updateMetadataField = (field: keyof DeckMetadata, val: string) => {
    const nextMeta = { ...metadata, [field]: val };
    setMetadata(nextMeta);
    persistEdits(slides, nextMeta);
  };

  const handleResetAll = () => {
    setSlides(DEFAULT_SLIDES);
    setMetadata(DEFAULT_DECK_METADATA);
    setSelectedSlideId(DEFAULT_SLIDES[0].id);
    try {
      window.localStorage.removeItem(STORAGE_KEY_SLIDES);
      window.localStorage.removeItem(STORAGE_KEY_META);
    } catch {
      // Ignore
    }
    setExportStatus('已恢复至原始教案与单元规划默认内容。');
  };

  const handleJumpToSlideNumber = (slideNumber: number) => {
    if (!includeReviewSlides) {
      setIncludeReviewSlides(true);
    }
    const target = slides.find((s) => s.index === slideNumber);
    if (target) {
      setSelectedSlideId(target.id);
      setActiveTab('preview');
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
        {/* Strict 3-Zone Top Bar Contract */}
        <header className="sticky top-0 z-30 bg-white/95 backdrop-blur border-b border-slate-200">
          <div className="max-w-[1440px] mx-auto px-4 md:px-6 h-16 flex items-center justify-between gap-8">
            {/* Zone 1: Single text element wordmark */}
            <button
              type="button"
              onClick={() => setActiveTab('preview')}
              className="text-base md:text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 cursor-pointer"
            >
              用数据说话 · 课件工作台
            </button>

            {/* Zone 2: 4 clean single-line text nav links */}
            <nav
              aria-label="主工作区导航"
              className="hidden md:flex items-center gap-7 text-sm font-medium"
            >
              {[
                { id: 'preview' as const, label: '课件预览' },
                { id: 'edit' as const, label: '内容精修' },
                { id: 'lab' as const, label: '双轴仿真' },
                { id: 'rubric' as const, label: '评审对标' },
              ].map((item) => {
                const active = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveTab(item.id)}
                    className={`py-5 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'border-blue-700 text-blue-800 font-semibold'
                        : 'border-transparent text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </nav>

            {/* Zone 3: 1 primary CTA button */}
            <div className="flex items-center shrink-0">
              <button
                type="button"
                onClick={handleExportPptx}
                disabled={isExporting}
                className="px-4 py-2 text-xs md:text-sm font-semibold text-white bg-blue-900 hover:bg-blue-800 disabled:opacity-60 rounded-lg transition-colors flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Download className="w-4 h-4" />
                <span>{isExporting ? '正在生成 PPTX...' : '导出上报 PPTX'}</span>
              </button>
            </div>
          </div>

          {/* Mobile compact tab strip */}
          <div className="md:hidden flex items-center justify-around border-t border-slate-100 bg-white px-2">
            {[
              { id: 'preview' as const, label: '课件预览' },
              { id: 'edit' as const, label: '内容精修' },
              { id: 'lab' as const, label: '双轴仿真' },
              { id: 'rubric' as const, label: '评审对标' },
            ].map((item) => {
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveTab(item.id)}
                  className={`py-2.5 text-xs border-b-2 whitespace-nowrap ${
                    active
                      ? 'border-blue-700 text-blue-800 font-semibold'
                      : 'border-transparent text-slate-600'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </header>

        {/* Sub-toolbar for deck version + feedback */}
        <div className="border-b border-slate-200 bg-white">
          <div className="max-w-[1440px] mx-auto px-4 md:px-6 py-2.5 flex flex-wrap items-center justify-between gap-3 text-xs">
            <div className="flex flex-wrap items-center gap-2 text-slate-600">
              <span className="font-medium text-slate-900">
                {metadata.competitionName}
              </span>
              <span aria-hidden="true">·</span>
              <span>{metadata.topic}</span>
              <span aria-hidden="true">·</span>
              <span>
                {metadata.teacherName}（{metadata.schoolName}）
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              {exportStatus && (
                <span className="text-teal-700 font-medium">{exportStatus}</span>
              )}

              <div
                className="flex items-center gap-1 p-0.5 bg-slate-100 rounded-md border border-slate-200"
                role="group"
                aria-label="课件导出版本切换"
              >
                <button
                  type="button"
                  onClick={() => setIncludeReviewSlides(true)}
                  className={`px-2.5 py-1 text-xs rounded transition-colors whitespace-nowrap cursor-pointer ${
                    includeReviewSlides
                      ? 'bg-white text-blue-900 font-semibold shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  完整申报版（16页）
                </button>
                <button
                  type="button"
                  onClick={() => setIncludeReviewSlides(false)}
                  className={`px-2.5 py-1 text-xs rounded transition-colors whitespace-nowrap cursor-pointer ${
                    !includeReviewSlides
                      ? 'bg-white text-blue-900 font-semibold shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  纯课堂授课版（12页）
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Main Workspace Body */}
        <main className="flex-1 max-w-[1440px] w-full mx-auto px-4 md:px-6 py-6">
          <AnimatePresence mode="wait">
            {activeTab === 'preview' && (
              <motion.div
                key="tab-preview"
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.16 }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
              >
                {/* Left Slide Filmstrip */}
                <aside className="lg:col-span-3 bg-white border border-slate-200 rounded-lg p-3 max-h-[760px] overflow-y-auto">
                  <div className="px-2 pb-2.5 mb-2 border-b border-slate-200 flex items-center justify-between text-xs">
                    <span className="font-bold text-slate-900">
                      幻灯片目录（共 {visibleSlides.length} 页）
                    </span>
                    <span className="text-slate-500 tabular-nums">16:9 宽屏</span>
                  </div>

                  <div className="space-y-1.5">
                    {visibleSlides.map((s, idx) => {
                      const active = s.id === currentSlide.id;
                      return (
                        <button
                          key={s.id}
                          type="button"
                          onClick={() => setSelectedSlideId(s.id)}
                          className={`w-full text-left px-3 py-2.5 rounded-md border transition-colors cursor-pointer ${
                            active
                              ? 'bg-blue-50 border-blue-600'
                              : 'bg-white border-transparent hover:bg-slate-50 hover:border-slate-200'
                          }`}
                        >
                          <div className="flex items-center justify-between text-[11px] text-slate-500">
                            <span
                              className={`font-mono font-bold tabular-nums ${
                                active ? 'text-blue-800' : 'text-slate-600'
                              }`}
                            >
                              {String(idx + 1).padStart(2, '0')}
                            </span>
                            <span className="truncate max-w-[140px]">
                              {s.category} · {s.durationTag}
                            </span>
                          </div>
                          <div
                            className={`mt-1 text-xs font-semibold line-clamp-2 ${
                              active ? 'text-blue-950' : 'text-slate-800'
                            }`}
                          >
                            {s.title}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </aside>

                {/* Center Stage + Speaker Notes */}
                <section className="lg:col-span-9 space-y-4">
                  {/* Stage Controls */}
                  <div className="flex flex-wrap items-center justify-between gap-3 bg-white border border-slate-200 rounded-lg px-4 py-2.5">
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={goPrev}
                        disabled={currentIdx === 0}
                        className="p-1.5 rounded border border-slate-200 hover:bg-slate-50 disabled:opacity-40 cursor-pointer"
                        aria-label="上一页"
                      >
                        <ChevronLeft className="w-4 h-4" />
                      </button>
                      <span className="text-xs font-mono font-semibold text-slate-700 tabular-nums px-2">
                        第 {currentIdx + 1} / {visibleSlides.length} 页
                      </span>
                      <button
                        type="button"
                        onClick={goNext}
                        disabled={currentIdx === visibleSlides.length - 1}
                        className="p-1.5 rounded border border-slate-200 hover:bg-slate-50 disabled:opacity-40 cursor-pointer"
                        aria-label="下一页"
                      >
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="flex items-center gap-3">
                      <span className="hidden sm:inline text-xs text-slate-500">
                        支持键盘 ← / → 切换页面
                      </span>
                      <button
                        type="button"
                        onClick={() => setIsFullscreen(true)}
                        className="px-3 py-1.5 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-md flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
                      >
                        <Maximize2 className="w-3.5 h-3.5" />
                        <span>全屏放映</span>
                      </button>
                    </div>
                  </div>

                  {/* 16:9 Slide Canvas */}
                  <SlideCanvas
                    slide={currentSlide}
                    metadata={metadata}
                    displayNumber={currentIdx + 1}
                    totalSlides={visibleSlides.length}
                  />

                  {/* Speaker Notes & Lesson Plan Alignment */}
                  <div className="bg-white border border-slate-200 rounded-lg p-5 space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-2.5">
                      <h3 className="text-sm font-bold text-slate-900">
                        演讲者备注（已同步写入导出 PPTX 备注栏）
                      </h3>
                      <span className="text-xs font-medium text-teal-700">
                        {currentSlide.rubricAlignment}
                      </span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs leading-relaxed">
                      {currentSlide.teacherPrompt && (
                        <div className="bg-blue-50/60 border border-blue-200 rounded-md p-3">
                          <div className="font-bold text-blue-900 mb-1">预设教师话语与提问</div>
                          <p className="text-slate-700">{currentSlide.teacherPrompt}</p>
                        </div>
                      )}
                      {currentSlide.studentResponse && (
                        <div className="bg-teal-50/60 border border-teal-200 rounded-md p-3">
                          <div className="font-bold text-teal-800 mb-1">预设学生回答与表现</div>
                          <p className="text-slate-700">{currentSlide.studentResponse}</p>
                        </div>
                      )}
                    </div>

                    <div className="text-xs text-slate-700 leading-relaxed">
                      <strong className="text-slate-900">教学实施与设计意图：</strong>
                      {currentSlide.speakerNotes}
                    </div>
                  </div>
                </section>
              </motion.div>
            )}

            {activeTab === 'edit' && (
              <motion.div
                key="tab-edit"
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.16 }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-6"
              >
                {/* Left: Metadata & Slide Picker */}
                <div className="lg:col-span-4 space-y-4">
                  <div className="bg-white border border-slate-200 rounded-lg p-4 space-y-3">
                    <div className="flex items-center justify-between">
                      <h3 className="text-sm font-bold text-slate-900">申报基本信息设置</h3>
                      <button
                        type="button"
                        onClick={handleResetAll}
                        className="text-xs text-slate-600 hover:text-slate-900 flex items-center gap-1 cursor-pointer"
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                        <span>恢复默认</span>
                      </button>
                    </div>

                    <div className="space-y-2.5 text-xs">
                      <div>
                        <label className="block font-medium text-slate-700 mb-1">申报教师</label>
                        <input
                          type="text"
                          value={metadata.teacherName}
                          onChange={(e) => updateMetadataField('teacherName', e.target.value)}
                          className="w-full px-3 py-1.5 border border-slate-300 rounded-md focus:outline-none focus:border-blue-600"
                        />
                      </div>
                      <div>
                        <label className="block font-medium text-slate-700 mb-1">职称 / 职务</label>
                        <input
                          type="text"
                          value={metadata.teacherTitle}
                          onChange={(e) => updateMetadataField('teacherTitle', e.target.value)}
                          className="w-full px-3 py-1.5 border border-slate-300 rounded-md focus:outline-none focus:border-blue-600"
                        />
                      </div>
                      <div>
                        <label className="block font-medium text-slate-700 mb-1">工作单位</label>
                        <input
                          type="text"
                          value={metadata.schoolName}
                          onChange={(e) => updateMetadataField('schoolName', e.target.value)}
                          className="w-full px-3 py-1.5 border border-slate-300 rounded-md focus:outline-none focus:border-blue-600"
                        />
                      </div>
                      <div>
                        <label className="block font-medium text-slate-700 mb-1">申报专题</label>
                        <input
                          type="text"
                          value={metadata.topic}
                          onChange={(e) => updateMetadataField('topic', e.target.value)}
                          className="w-full px-3 py-1.5 border border-slate-300 rounded-md focus:outline-none focus:border-blue-600"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="bg-white border border-slate-200 rounded-lg p-3 max-h-[420px] overflow-y-auto">
                    <div className="text-xs font-bold text-slate-900 px-2 pb-2 border-b border-slate-200 mb-2">
                      选择要精修的幻灯片
                    </div>
                    <div className="space-y-1">
                      {visibleSlides.map((s, idx) => (
                        <button
                          key={s.id}
                          type="button"
                          onClick={() => setSelectedSlideId(s.id)}
                          className={`w-full text-left px-3 py-2 rounded text-xs cursor-pointer ${
                            s.id === currentSlide.id
                              ? 'bg-blue-50 text-blue-900 font-semibold border border-blue-300'
                              : 'text-slate-700 hover:bg-slate-50'
                          }`}
                        >
                          <span className="font-mono mr-2 tabular-nums">
                            {String(idx + 1).padStart(2, '0')}.
                          </span>
                          <span className="truncate">{s.title}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Right: Current Slide Form */}
                <div className="lg:col-span-8 bg-white border border-slate-200 rounded-lg p-5 space-y-4">
                  <div className="flex items-center justify-between border-b border-slate-200 pb-3">
                    <div>
                      <h3 className="text-sm font-bold text-slate-900">
                        正在编辑第 {currentIdx + 1} 页：{currentSlide.category} · {currentSlide.durationTag}
                      </h3>
                      <p className="text-xs text-slate-500 mt-0.5">
                        修改内容将自动保存在本地浏览器，并在点击右上角“导出上报 PPTX”时实时生效。
                      </p>
                    </div>
                  </div>

                  <div className="space-y-3 text-xs">
                    <div>
                      <label className="block font-semibold text-slate-700 mb-1">幻灯片主标题</label>
                      <input
                        type="text"
                        value={currentSlide.title}
                        onChange={(e) => updateCurrentSlide({ title: e.target.value })}
                        className="w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:border-blue-600"
                      />
                    </div>

                    <div>
                      <label className="block font-semibold text-slate-700 mb-1">副标题 / 核心导语</label>
                      <input
                        type="text"
                        value={currentSlide.subtitle}
                        onChange={(e) => updateCurrentSlide({ subtitle: e.target.value })}
                        className="w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:border-blue-600"
                      />
                    </div>

                    {currentSlide.teacherPrompt !== undefined && (
                      <div>
                        <label className="block font-semibold text-slate-700 mb-1">
                          预设教师话语与提问
                        </label>
                        <textarea
                          rows={2}
                          value={currentSlide.teacherPrompt}
                          onChange={(e) =>
                            updateCurrentSlide({ teacherPrompt: e.target.value })
                          }
                          className="w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:border-blue-600"
                        />
                      </div>
                    )}

                    <div className="space-y-2">
                      <label className="block font-semibold text-slate-700">
                        本页核心模块文案（{currentSlide.bullets.length} 项）
                      </label>
                      {currentSlide.bullets.map((b, idx) => (
                        <div
                          key={idx}
                          className="grid grid-cols-1 md:grid-cols-12 gap-2 p-2.5 bg-slate-50 border border-slate-200 rounded-md"
                        >
                          <input
                            type="text"
                            value={b.label}
                            onChange={(e) => updateBullet(idx, 'label', e.target.value)}
                            className="md:col-span-4 px-2.5 py-1.5 bg-white border border-slate-300 rounded font-medium"
                          />
                          <input
                            type="text"
                            value={b.detail}
                            onChange={(e) => updateBullet(idx, 'detail', e.target.value)}
                            className="md:col-span-8 px-2.5 py-1.5 bg-white border border-slate-300 rounded"
                          />
                        </div>
                      ))}
                    </div>

                    <div>
                      <label className="block font-semibold text-slate-700 mb-1">
                        PPT 演讲者备注（评审专家查看教法细节的重要窗口）
                      </label>
                      <textarea
                        rows={3}
                        value={currentSlide.speakerNotes}
                        onChange={(e) =>
                          updateCurrentSlide({ speakerNotes: e.target.value })
                        }
                        className="w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:border-blue-600"
                      />
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === 'lab' && (
              <motion.div
                key="tab-lab"
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.16 }}
              >
                <InteractiveDualAxisLab />
              </motion.div>
            )}

            {activeTab === 'rubric' && (
              <motion.div
                key="tab-rubric"
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.16 }}
              >
                <RubricAlignmentPanel
                  metadata={metadata}
                  onJumpToSlideNumber={handleJumpToSlideNumber}
                  onExportPptx={handleExportPptx}
                  isExportingPptx={isExporting}
                />
              </motion.div>
            )}
          </AnimatePresence>
        </main>

        {/* Fullscreen Presentation Modal */}
        {isFullscreen && (
          <div className="fixed inset-0 z-50 bg-slate-950 flex flex-col justify-between p-4 md:p-6">
            <div className="flex items-center justify-between text-slate-300 text-xs">
              <span>
                全屏课堂放映模式 · 第 {currentIdx + 1} / {visibleSlides.length} 页（Esc 退出）
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={goPrev}
                  disabled={currentIdx === 0}
                  className="px-3 py-1.5 rounded bg-slate-800 hover:bg-slate-700 disabled:opacity-40 cursor-pointer"
                >
                  上一页
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  disabled={currentIdx === visibleSlides.length - 1}
                  className="px-3 py-1.5 rounded bg-slate-800 hover:bg-slate-700 disabled:opacity-40 cursor-pointer"
                >
                  下一页
                </button>
                <button
                  type="button"
                  onClick={() => setIsFullscreen(false)}
                  className="px-3 py-1.5 rounded bg-blue-700 text-white hover:bg-blue-600 flex items-center gap-1 cursor-pointer"
                >
                  <Minimize2 className="w-3.5 h-3.5" />
                  <span>退出全屏</span>
                </button>
              </div>
            </div>

            <div className="flex-1 flex items-center justify-center my-3 overflow-hidden">
              <div className="w-full max-w-[1220px]">
                <SlideCanvas
                  slide={currentSlide}
                  metadata={metadata}
                  displayNumber={currentIdx + 1}
                  totalSlides={visibleSlides.length}
                />
              </div>
            </div>
          </div>
        )}
      </div>
    </MotionConfig>
  );
}
