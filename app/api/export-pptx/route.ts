import { NextRequest, NextResponse } from 'next/server';
import {
  DeckMetadata,
  DEFAULT_DECK_METADATA,
  DEFAULT_SLIDES,
  SlideData,
} from '@/lib/presentation-data';
import { generateCompetitionPptxBuffer } from '@/lib/pptx-exporter';

export const runtime = 'nodejs';

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json().catch(() => ({}))) as {
      metadata?: Partial<DeckMetadata>;
      slides?: SlideData[];
      includeReviewSlides?: boolean;
    };

    const metadata: DeckMetadata = {
      ...DEFAULT_DECK_METADATA,
      ...(body.metadata || {}),
    };

    const slides: SlideData[] =
      Array.isArray(body.slides) && body.slides.length > 0
        ? body.slides
        : DEFAULT_SLIDES;

    const includeReviewSlides =
      typeof body.includeReviewSlides === 'boolean'
        ? body.includeReviewSlides
        : true;

    const buffer = await generateCompetitionPptxBuffer({
      metadata,
      slides,
      includeReviewSlides,
    });

    const safeTeacher = (metadata.teacherName || '刘家阳').replace(/[\\/:*?"<>|]/g, '');
    const suffix = includeReviewSlides ? '完整申报版' : '纯课堂授课版';
    const fileName = `${safeTeacher}-用数据说话-教学创新案例课件（${suffix}）.pptx`;
    const encodedName = encodeURIComponent(fileName);

    return new NextResponse(new Uint8Array(buffer), {
      status: 200,
      headers: {
        'Content-Type':
          'application/vnd.openxmlformats-officedocument.presentationml.presentation',
        'Content-Disposition': `attachment; filename="teaching-case-deck.pptx"; filename*=UTF-8''${encodedName}`,
        'Cache-Control': 'no-store',
      },
    });
  } catch (error) {
    console.error('PPTX generation failed:', error);
    return NextResponse.json(
      { error: 'PPTX课件生成失败，请检查数据格式后重试。' },
      { status: 500 }
    );
  }
}
