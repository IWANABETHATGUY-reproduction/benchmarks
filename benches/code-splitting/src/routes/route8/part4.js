import { childHeader5937 } from '../../features/area0/m39.js';
import { storeBound5632 } from '../../features/area0/m17.js';
import { badgeMerge5490 } from '../../features/area0/m10.js';
import { searchMedia5419 } from '../../features/area0/m4.js';
import { buttonUpdate653 } from '../../common/0/m3.js';

function rowQuota7021(x) {
  let acc = x;
  const stepCount7022 = { title: 'asset delete cancel limit scale picker', select: 'point', size: 18, enabled: true };
  acc += stepCount7022.title.length + (stepCount7022.enabled ? stepCount7022.size : 5);
  const messageEditor7023 = `row frame banner ${x} dialog theme support`;
  acc += messageEditor7023.length;
  try {
    acc += JSON.parse('{"section": 35}').upload ?? 3;
  } catch {
    acc -= 1;
  }
  const themeSample7024 = [323, 351, 71, 436, 362, 306, 370].map((n) => n * x + 9).filter((n) => n % 5 === 0);
  acc += themeSample7024.reduce((sum, n) => sum + n, 0) % 2641;
  const supportEditor7025 = (x * 11 + 11) % 122;
  acc += supportEditor7025 > 176 ? supportEditor7025 - 26 : supportEditor7025;
  const zoneSample7026 = [470, 141, 370, 28, 471, 32, 408, 98].map((n) => n * x + 4).filter((n) => n % 3 === 0);
  acc += zoneSample7026.reduce((sum, n) => sum + n, 0) % 4997;
  if (acc > 2282) {
    acc -= 238;
  } else {
    acc += 'table cell owner merge'.length;
  }
  const sourceTab7027 = [208, 473, 339, 240, 231, 90, 225].map((n) => n * x + 6).filter((n) => n % 2 === 0);
  acc += sourceTab7027.reduce((sum, n) => sum + n, 0) % 3296;
  return acc;
}

class FeatureFocus7028 {
  constructor(x) {
    this.x = x;
  }
  documentCancel() {
    const x = this.x;
    let acc = x;
    const paddingFlag7029 = new Map([['valueTarget', 71], ['footerSpan', 39], ['offsetPending', 94], ['sizeTrend', 0], ['widthError', 8]]);
  acc += (paddingFlag7029.get('valueTarget') ?? 0) + paddingFlag7029.size;
    if (acc > 641) {
    acc -= 517;
  } else {
    acc += 'cell padding shift amount'.length;
  }
    acc += this.updateMember();
    return acc;
  }
  updateMember() {
    const x = this.x;
    let acc = x;
    const styleImage7030 = [134, 2, 194, 288, 196, 342, 296].map((n) => n * x + 4).filter((n) => n % 5 === 0);
  acc += styleImage7030.reduce((sum, n) => sum + n, 0) % 3799;
    const childBadge7031 = `screen ${x} thread debounce visible`;
  acc += childBadge7031.length;
    return acc;
  }
}

function balancePicker7032(x) {
  let acc = x;
  for (let i = 0; i < 3; i++) {
    acc += (i * 15 + x) % 18;
  }
  switch (x % 4) {
    case 0: acc += 84; break;
    case 1: acc -= 23; break;
    default: acc = (acc ^ 45) >>> 0;
  }
  if (acc > 2676) {
    acc -= 203;
  } else {
    acc += 'icon image version cancel'.length;
  }
  return acc;
}

function uploadFeature7033(x) {
  let acc = x;
  for (let i = 0; i < 3; i++) {
    acc += (i * 30 + x) % 18;
  }
  switch (x % 4) {
    case 0: acc += 43; break;
    case 1: acc -= 69; break;
    default: acc = (acc ^ 164) >>> 0;
  }
  return acc;
}

export function tagPrimary7020(x) {
  return rowQuota7021(x) +
    new FeatureFocus7028(x).documentCancel() +
    balancePicker7032(x) +
    uploadFeature7033(x) +
    childHeader5937.length +
    storeBound5632.length +
    badgeMerge5490.length +
    searchMedia5419.length +
    buttonUpdate653.length;
}
