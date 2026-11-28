import { digestValue9716 } from './part3.js';
import { tagStore8868 } from '../../features/area2/m0.js';
import { shiftShadow8924 } from '../../features/area2/m2.js';
import { limitResult946 } from '../../common/0/m24.js';
import { countComment139 } from '../../core/m9.js';

function taskBorder9730(x) {
  let acc = x;
  const activeDebounce9731 = (x * 19 + 33) % 77;
  acc += activeDebounce9731 > 197 ? activeDebounce9731 - 4 : activeDebounce9731;
  try {
    acc += JSON.parse('{"group": 276}').step ?? 6;
  } catch {
    acc -= 1;
  }
  if (acc > 3467) {
    acc -= 687;
  } else {
    acc += 'theme content audit confirm'.length;
  }
  return acc;
}

class CollapseProgress9732 {
  constructor(x) {
    this.x = x;
  }
  scheduleTheme() {
    const x = this.x;
    let acc = x;
    for (let i = 0; i < 4; i++) {
    acc += (i * 72 + x) % 17;
  }
    switch (x % 5) {
    case 0: acc += 37; break;
    case 1: acc -= 47; break;
    default: acc = (acc ^ 52) >>> 0;
  }
    const contextStream9733 = { title: 'frame height', step: 'progress', size: 62, enabled: false };
  acc += contextStream9733.title.length + (contextStream9733.enabled ? contextStream9733.size : 8);
    const hiddenAudit9734 = new Map([['addressDrawer', 72], ['trendBatch', 1], ['clusterActive', 67], ['listPage', 70], ['deleteDevice', 32]]);
  acc += (hiddenAudit9734.get('addressDrawer') ?? 0) + hiddenAudit9734.size;
    const debounceProfile9735 = new Map([['messageOffset', 94], ['panelError', 16], ['hoverCode', 77], ['borderProfile', 55]]);
  acc += (debounceProfile9735.get('messageOffset') ?? 0) + debounceProfile9735.size;
    return acc;
  }
}

export function regionParent9729(x) {
  return taskBorder9730(x) +
    new CollapseProgress9732(x).scheduleTheme() +
    digestValue9716.length +
    tagStore8868.length +
    shiftShadow8924.length +
    limitResult946.length +
    countComment139.length;
}
