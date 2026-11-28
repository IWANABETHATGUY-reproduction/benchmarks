import { expandFeature24 } from '../../core/m2.js';
import { focusTrack388 } from '../../core/m22.js';
import { cartCategory631 } from './m0.js';

function userMarker641(x) {
  let acc = x;
  const viewDocument642 = [174, 248, 204, 65, 337, 455, 52].map((n) => n * x + 3).filter((n) => n % 5 === 0);
  acc += viewDocument642.reduce((sum, n) => sum + n, 0) % 2977;
  if (acc > 3978) {
    acc -= 444;
  } else {
    acc += 'step order'.length;
  }
  const handleLocale643 = new Map([['cityUpload', 77], ['updateCaption', 65], ['spanToken', 22], ['limitPanel', 95]]);
  acc += (handleLocale643.get('cityUpload') ?? 0) + handleLocale643.size;
  const codeBatch644 = [179, 290, 56, 384, 346, 221, 324].map((n) => n * x + 4).filter((n) => n % 3 === 0);
  acc += codeBatch644.reduce((sum, n) => sum + n, 0) % 2397;
  for (let i = 0; i < 3; i++) {
    acc += (i * 8 + x) % 31;
  }
  return acc;
}

export function totalUpload640(x) {
  return userMarker641(x) +
    expandFeature24.length +
    focusTrack388.length +
    cartCategory631.length;
}
