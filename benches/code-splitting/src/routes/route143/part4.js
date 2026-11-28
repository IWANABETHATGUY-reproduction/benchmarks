import { togglePanel26329 } from './part5.js';
import { noticeUpdate24639 } from '../../features/area11/m1.js';
import { summaryCity24900 } from '../../features/area11/m18.js';
import { borderTitle24922 } from '../../features/area11/m19.js';
import { noticeScope24651 } from '../../features/area11/m3.js';

function cartFilter26355(x) {
  let acc = x;
  const visibleGroup26356 = [422, 334, 167, 336].map((n) => n * x + 1).filter((n) => n % 2 === 0);
  acc += visibleGroup26356.reduce((sum, n) => sum + n, 0) % 548;
  switch (x % 3) {
    case 0: acc += 29; break;
    case 1: acc -= 48; break;
    default: acc = (acc ^ 244) >>> 0;
  }
  const previewCommit26357 = [95, 175, 437, 234, 366, 261, 80, 47].map((n) => n * x + 1).filter((n) => n % 3 === 0);
  acc += previewCommit26357.reduce((sum, n) => sum + n, 0) % 9730;
  try {
    acc += JSON.parse('{"path": 716}').confirm ?? 7;
  } catch {
    acc -= 1;
  }
  const emailRecord26358 = [69, 200, 294, 37, 147, 364, 479].map((n) => n * x + 9).filter((n) => n % 5 === 0);
  acc += emailRecord26358.reduce((sum, n) => sum + n, 0) % 1879;
  const headerFooter26359 = [321, 367, 142, 490, 458, 135, 336].map((n) => n * x + 9).filter((n) => n % 2 === 0);
  acc += headerFooter26359.reduce((sum, n) => sum + n, 0) % 6744;
  const rowDelete26360 = `window icon version ${x} detail`;
  acc += rowDelete26360.length;
  return acc;
}

function folderToken26361(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"chart": 633}').picker ?? 2;
  } catch {
    acc -= 1;
  }
  return acc;
}

export function shareLookup26354(x) {
  return cartFilter26355(x) +
    folderToken26361(x) +
    togglePanel26329.length +
    noticeUpdate24639.length +
    summaryCity24900.length +
    borderTitle24922.length +
    noticeScope24651.length;
}
