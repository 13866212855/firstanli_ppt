import fs from 'node:fs';
import path from 'node:path';
import { DeckMetadata, SlideData } from './presentation-data';
import { createCompetitionPptxInstance } from './pptx-builder';

function loadAssetDataUri(filename: string): string | null {
  try {
    const filePath = path.join(process.cwd(), 'src', 'assets', 'images', filename);
    if (!fs.existsSync(filePath)) return null;
    const buffer = fs.readFileSync(filePath);
    return `image/jpeg;base64,${buffer.toString('base64')}`;
  } catch {
    return null;
  }
}

export async function generateCompetitionPptxBuffer(params: {
  metadata: DeckMetadata;
  slides: SlideData[];
  includeReviewSlides: boolean;
}): Promise<Buffer> {
  const pptx = createCompetitionPptxInstance({
    ...params,
    assets: {
      coverImg: loadAssetDataUri('cover_iot_plant_1796217175791.jpg'),
      classroomImg: loadAssetDataUri('classroom_ai_socratic_1796217177154.jpg'),
    },
  });

  const arrayBuffer = (await pptx.write({ outputType: 'nodebuffer' })) as Buffer;
  return Buffer.from(arrayBuffer);
}
