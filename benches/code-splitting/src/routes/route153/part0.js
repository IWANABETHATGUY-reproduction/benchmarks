import { inputPixel28099 } from './part1.js';
import { captionPicker26983 } from '../../features/area12/m37.js';
import { headerQuery26418 } from '../../features/area12/m0.js';
import { confirmSlot53 } from '../../core/m3.js';

function heightContext28118(x) {
  let acc = x;
  const editorFile28119 = { title: 'upload query table role offset month', theme: 'hover', size: 35, enabled: false };
  acc += editorFile28119.title.length + (editorFile28119.enabled ? editorFile28119.size : 1);
  if (acc > 368) {
    acc -= 431;
  } else {
    acc += 'export'.length;
  }
  const amountAddress28120 = new Map([['routeStore', 76], ['sessionFlag', 2], ['detailSort', 81]]);
  acc += (amountAddress28120.get('routeStore') ?? 0) + amountAddress28120.size;
  return acc;
}

function cellTable28121(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"filter": 66}').role ?? 4;
  } catch {
    acc -= 1;
  }
  for (let i = 0; i < 2; i++) {
    acc += (i * 11 + x) % 13;
  }
  const accountEntry28122 = [334, 388, 47, 379, 175, 20].map((n) => n * x + 5).filter((n) => n % 4 === 0);
  acc += accountEntry28122.reduce((sum, n) => sum + n, 0) % 1596;
  return acc;
}

export function channelOption28117(x) {
  return heightContext28118(x) +
    cellTable28121(x) +
    inputPixel28099.length +
    captionPicker26983.length +
    headerQuery26418.length +
    confirmSlot53.length;
}
