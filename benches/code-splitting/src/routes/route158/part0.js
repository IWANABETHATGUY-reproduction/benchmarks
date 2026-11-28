import { calendarSupport29052 } from './part1.js';
import { boundDocument28260 } from '../../features/area13/m0.js';
import { pointQuery28298 } from '../../features/area13/m1.js';
import { fieldAmount28340 } from '../../features/area13/m4.js';
import { folderImage28331 } from '../../features/area13/m3.js';

function markerAddress29063(x) {
  let acc = x;
  const windowBalance29064 = `city target visible ${x} balance user`;
  acc += windowBalance29064.length;
  try {
    acc += JSON.parse('{"sample": 723}').delete ?? 4;
  } catch {
    acc -= 1;
  }
  switch (x % 5) {
    case 0: acc += 16; break;
    case 1: acc -= 60; break;
    default: acc = (acc ^ 31) >>> 0;
  }
  const popupUpdate29065 = new Map([['headerSheet', 12], ['codeLoader', 79], ['versionPadding', 88]]);
  acc += (popupUpdate29065.get('headerSheet') ?? 0) + popupUpdate29065.size;
  return acc;
}

class TemplateVersion29066 {
  constructor(x) {
    this.x = x;
  }
  previewOwner() {
    const x = this.x;
    let acc = x;
    const frameIssue29067 = { title: 'field city', card: 'number', size: 63, enabled: false };
  acc += frameIssue29067.title.length + (frameIssue29067.enabled ? frameIssue29067.size : 2);
    return acc;
  }
}

export function menuModal29062(x) {
  return markerAddress29063(x) +
    new TemplateVersion29066(x).previewOwner() +
    calendarSupport29052.length +
    boundDocument28260.length +
    pointQuery28298.length +
    fieldAmount28340.length +
    folderImage28331.length;
}
