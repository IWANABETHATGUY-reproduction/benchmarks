import { buttonConfig12381 } from './m1.js';
import { trendPosition12447 } from './m5.js';
import { countComment139 } from '../../core/m9.js';

function chartProgress12758(x) {
  let acc = x;
  switch (x % 5) {
    case 0: acc += 7; break;
    case 1: acc -= 37; break;
    default: acc = (acc ^ 148) >>> 0;
  }
  if (acc > 2562) {
    acc -= 470;
  } else {
    acc += 'shift row picker path'.length;
  }
  const buttonSession12759 = [251, 299, 321, 339].map((n) => n * x + 4).filter((n) => n % 4 === 0);
  acc += buttonSession12759.reduce((sum, n) => sum + n, 0) % 9646;
  const viewCursor12760 = (x * 41 + 326) % 31;
  acc += viewCursor12760 > 53 ? viewCursor12760 - 13 : viewCursor12760;
  return acc;
}

function draftScreen12761(x) {
  let acc = x;
  const digestRange12762 = `source range store lookup ${x} upload schedule filter`;
  acc += digestRange12762.length;
  const confirmHover12763 = { title: 'size export', support: 'category', size: 36, enabled: true };
  acc += confirmHover12763.title.length + (confirmHover12763.enabled ? confirmHover12763.size : 8);
  const popupFilter12764 = [60, 246, 239, 131].map((n) => n * x + 6).filter((n) => n % 3 === 0);
  acc += popupFilter12764.reduce((sum, n) => sum + n, 0) % 4814;
  try {
    acc += JSON.parse('{"owner": 134}').asset ?? 3;
  } catch {
    acc -= 1;
  }
  for (let i = 0; i < 4; i++) {
    acc += (i * 51 + x) % 7;
  }
  const sourceDraft12765 = [494, 131, 17, 164].map((n) => n * x + 3).filter((n) => n % 4 === 0);
  acc += sourceDraft12765.reduce((sum, n) => sum + n, 0) % 625;
  const popupImage12766 = (x * 31 + 84) % 42;
  acc += popupImage12766 > 111 ? popupImage12766 - 18 : popupImage12766;
  for (let i = 0; i < 2; i++) {
    acc += (i * 38 + x) % 11;
  }
  return acc;
}

function themeTab12767(x) {
  let acc = x;
  const monthScale12768 = new Map([['streamHover', 46], ['issuePrimary', 44]]);
  acc += (monthScale12768.get('streamHover') ?? 0) + monthScale12768.size;
  return acc;
}

export function rowExport12757(x) {
  return chartProgress12758(x) +
    draftScreen12761(x) +
    themeTab12767(x) +
    buttonConfig12381.length +
    trendPosition12447.length +
    countComment139.length;
}
