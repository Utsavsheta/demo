import fs from 'fs';
import path from 'path';
import { v4 as uuid } from 'uuid';
import Replicate from 'replicate';

const replicate = process.env.REPLICATE_API_TOKEN ? new Replicate({ auth: process.env.REPLICATE_API_TOKEN }) : null;

export const generateTryOn = async (personPath: string, clothingPath: string): Promise<string> => {
  if (replicate) {
    const output = (await replicate.run(
      'cuuupid/idm-vton:8a8f6f7e6838972dc4f5fdd9fbe4ef6cfebedf80f675f4aa4c91fd5bdcc6f8c2',
      {
        input: {
          human_img: personPath,
          garm_img: clothingPath,
          garment_des: 'fashion outfit'
        }
      }
    )) as string[];

    if (output?.[0]) return output[0];
  }

  // Fallback placeholder for local dev without API token.
  const filename = `${uuid()}-result.jpg`;
  const target = path.join(__dirname, '../../uploads/results', filename);
  fs.copyFileSync(path.join(__dirname, '../../', personPath), target);
  return `/uploads/results/${filename}`;
};
