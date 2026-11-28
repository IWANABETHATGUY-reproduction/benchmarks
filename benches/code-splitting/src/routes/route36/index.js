import { panelNotice11279 } from './part0.js';
import { confirmSlot53 } from '../../core/m3.js';
import { expandFeature24 } from '../../core/m2.js';

function tabRule11343(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"period": 318}').support ?? 4;
  } catch {
    acc -= 1;
  }
  const seriesEditor11344 = new Map([['indexInvoice', 89], ['clusterConfirm', 23]]);
  acc += (seriesEditor11344.get('indexInvoice') ?? 0) + seriesEditor11344.size;
  const pathFlag11345 = new Map([['searchPicker', 33], ['panelBranch', 62], ['applyFormat', 67], ['channelStyle', 34]]);
  acc += (pathFlag11345.get('searchPicker') ?? 0) + pathFlag11345.size;
  const paramList11346 = `table ${x} action upload`;
  acc += paramList11346.length;
  return acc;
}

function paymentDate11347(x) {
  let acc = x;
  const valueRow11348 = `preview toggle margin ${x} history comment limit flag size`;
  acc += valueRow11348.length;
  const sectionTrack11349 = { title: 'batch tab team button button address', content: 'cache', size: 52, enabled: true };
  acc += sectionTrack11349.title.length + (sectionTrack11349.enabled ? sectionTrack11349.size : 5);
  const modelEntry11350 = { title: 'source contact', series: 'profile', size: 23, enabled: false };
  acc += modelEntry11350.title.length + (modelEntry11350.enabled ? modelEntry11350.size : 1);
  switch (x % 5) {
    case 0: acc += 97; break;
    case 1: acc -= 96; break;
    default: acc = (acc ^ 42) >>> 0;
  }
  switch (x % 5) {
    case 0: acc += 43; break;
    case 1: acc -= 35; break;
    default: acc = (acc ^ 60) >>> 0;
  }
  switch (x % 5) {
    case 0: acc += 98; break;
    case 1: acc -= 59; break;
    default: acc = (acc ^ 244) >>> 0;
  }
  const markerDelta11351 = `value color ${x} sort`;
  acc += markerDelta11351.length;
  return acc;
}

class SortRow11352 {
  constructor(x) {
    this.x = x;
  }
  marginRegion() {
    const x = this.x;
    let acc = x;
    if (acc > 1726) {
    acc -= 460;
  } else {
    acc += 'sample pixel dialog'.length;
  }
    return acc;
  }
}

export function customerHover11342(x) {
  return tabRule11343(x) +
    paymentDate11347(x) +
    new SortRow11352(x).marginRegion() +
    panelNotice11279.length +
    confirmSlot53.length +
    expandFeature24.length;
}

export const loadDetails = () => import('./details.js');

export default function render(x) {
  return customerHover11342(x);
}
