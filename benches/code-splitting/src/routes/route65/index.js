import { configReview15093 } from './part0.js';
import { cursorToken87 } from '../../core/m5.js';

function taskColumn15131(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"toggle": 450}').dashboard ?? 1;
  } catch {
    acc -= 1;
  }
  const rulePrimary15132 = `input count editor ${x} layout account`;
  acc += rulePrimary15132.length;
  const assetInput15133 = `store branch modal team ${x} thread share batch`;
  acc += assetInput15133.length;
  const pixelMember15134 = (x * 70 + 855) % 309;
  acc += pixelMember15134 > 108 ? pixelMember15134 - 17 : pixelMember15134;
  switch (x % 4) {
    case 0: acc += 9; break;
    case 1: acc -= 99; break;
    default: acc = (acc ^ 173) >>> 0;
  }
  return acc;
}

function contentModal15135(x) {
  let acc = x;
  for (let i = 0; i < 3; i++) {
    acc += (i * 65 + x) % 18;
  }
  for (let i = 0; i < 4; i++) {
    acc += (i * 70 + x) % 21;
  }
  return acc;
}

export function loaderNotice15130(x) {
  return taskColumn15131(x) +
    contentModal15135(x) +
    configReview15093.length +
    cursorToken87.length;
}

export const loadDetails = () => import('./details.js');

export default function render(x) {
  return loaderNotice15130(x);
}
