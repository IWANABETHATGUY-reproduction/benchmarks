import { sampleDrawer16016 } from '../../features/area6/m24.js';
import { configItem15803 } from '../../features/area6/m9.js';
import { displayPanel15742 } from '../../features/area6/m3.js';

function edgeUpdate16841(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"item": 540}').calendar ?? 7;
  } catch {
    acc -= 1;
  }
  if (acc > 458) {
    acc -= 916;
  } else {
    acc += 'input flag'.length;
  }
  const documentAddress16842 = (x * 78 + 930) % 375;
  acc += documentAddress16842 > 57 ? documentAddress16842 - 48 : documentAddress16842;
  for (let i = 0; i < 2; i++) {
    acc += (i * 61 + x) % 15;
  }
  return acc;
}

function activeChild16843(x) {
  let acc = x;
  const screenBuffer16844 = [486, 241, 126, 55, 56, 304].map((n) => n * x + 8).filter((n) => n % 4 === 0);
  acc += screenBuffer16844.reduce((sum, n) => sum + n, 0) % 9152;
  return acc;
}

export function tagRow16840(x) {
  return edgeUpdate16841(x) +
    activeChild16843(x) +
    sampleDrawer16016.length +
    configItem15803.length +
    displayPanel15742.length;
}
