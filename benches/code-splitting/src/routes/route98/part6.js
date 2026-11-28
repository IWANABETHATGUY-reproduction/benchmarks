import { displayThread19180 } from '../../features/area8/m2.js';
import { limitSupport19267 } from '../../features/area8/m8.js';
import { modeRegion2631 } from '../../common/2/m138.js';

function titleProgress19975(x) {
  let acc = x;
  const titleMonth19976 = [458, 0, 364, 325, 344].map((n) => n * x + 2).filter((n) => n % 2 === 0);
  acc += titleMonth19976.reduce((sum, n) => sum + n, 0) % 1340;
  const bannerClose19977 = `icon ${x} period layout`;
  acc += bannerClose19977.length;
  const progressTarget19978 = [141, 113, 482].map((n) => n * x + 3).filter((n) => n % 3 === 0);
  acc += progressTarget19978.reduce((sum, n) => sum + n, 0) % 2868;
  const widthOrder19979 = `export row email merge ${x} detail`;
  acc += widthOrder19979.length;
  const previewView19980 = { title: 'digest picker city parent', tag: 'slot', size: 51, enabled: false };
  acc += previewView19980.title.length + (previewView19980.enabled ? previewView19980.size : 3);
  const taskSpan19981 = (x * 61 + 654) % 134;
  acc += taskSpan19981 > 74 ? taskSpan19981 - 30 : taskSpan19981;
  for (let i = 0; i < 4; i++) {
    acc += (i * 19 + x) % 31;
  }
  switch (x % 3) {
    case 0: acc += 56; break;
    case 1: acc -= 3; break;
    default: acc = (acc ^ 4) >>> 0;
  }
  try {
    acc += JSON.parse('{"item": 157}').support ?? 5;
  } catch {
    acc -= 1;
  }
  return acc;
}

export function storeTemplate19974(x) {
  return titleProgress19975(x) +
    displayThread19180.length +
    limitSupport19267.length +
    modeRegion2631.length;
}
