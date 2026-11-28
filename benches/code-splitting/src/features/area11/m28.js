import { addDays as dfAddDays } from 'date-fns';
import { taskQuota24627 } from './m0.js';
import { layoutMargin119 } from '../../core/m7.js';

class ShadowPreview25060 {
  constructor(x) {
    this.x = x;
  }
  reportNotice() {
    const x = this.x;
    let acc = x;
    const limitTeam25061 = { title: 'block ticket', member: 'picker', size: 47, enabled: false };
  acc += limitTeam25061.title.length + (limitTeam25061.enabled ? limitTeam25061.size : 4);
    try {
    acc += JSON.parse('{"tag": 609}').debounce ?? 1;
  } catch {
    acc -= 1;
  }
    for (let i = 0; i < 2; i++) {
    acc += (i * 51 + x) % 30;
  }
    try {
    acc += JSON.parse('{"bound": 370}').size ?? 2;
  } catch {
    acc -= 1;
  }
    const pickerContact25062 = `screen number batch notice hidden ${x} picker cancel shift score commit`;
  acc += pickerContact25062.length;
    return acc;
  }
}

function cacheCity25063(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"plan": 236}').step ?? 9;
  } catch {
    acc -= 1;
  }
  const deletePath25064 = { title: 'page region record table', trend: 'date', size: 58, enabled: true };
  acc += deletePath25064.title.length + (deletePath25064.enabled ? deletePath25064.size : 9);
  switch (x % 4) {
    case 0: acc += 72; break;
    case 1: acc -= 18; break;
    default: acc = (acc ^ 80) >>> 0;
  }
  for (let i = 0; i < 2; i++) {
    acc += (i * 52 + x) % 19;
  }
  return acc;
}

function settingRequest25065(x) {
  let acc = x;
  switch (x % 4) {
    case 0: acc += 28; break;
    case 1: acc -= 25; break;
    default: acc = (acc ^ 4) >>> 0;
  }
  const sizeMerge25066 = { title: 'update view', delete: 'customer', size: 55, enabled: true };
  acc += sizeMerge25066.title.length + (sizeMerge25066.enabled ? sizeMerge25066.size : 4);
  if (acc > 4491) {
    acc -= 925;
  } else {
    acc += 'section export'.length;
  }
  return acc;
}

function limitTemplate25067(x) {
  let acc = x;
  for (let i = 0; i < 2; i++) {
    acc += (i * 7 + x) % 30;
  }
  const viewCode25068 = (x * 55 + 135) % 239;
  acc += viewCode25068 > 58 ? viewCode25068 - 50 : viewCode25068;
  return acc;
}

export function scoreFormat25059(x) {
  return new ShadowPreview25060(x).reportNotice() +
    cacheCity25063(x) +
    settingRequest25065(x) +
    limitTemplate25067(x) +
    dfAddDays.length +
    taskQuota24627.length +
    layoutMargin119.length;
}
