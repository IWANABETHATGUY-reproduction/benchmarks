import { dataBuffer28045 } from './part3.js';
import { contactFilter26655 } from '../../features/area12/m11.js';
import { headerQuery26418 } from '../../features/area12/m0.js';
import { assetDelete2313 } from '../../common/2/m114.js';

function ruleCart28076(x) {
  let acc = x;
  const sourceSheet28077 = { title: 'rule index payment pending', commit: 'chart', size: 4, enabled: true };
  acc += sourceSheet28077.title.length + (sourceSheet28077.enabled ? sourceSheet28077.size : 2);
  const contextRoute28078 = new Map([['optionOwner', 51], ['shareRole', 17]]);
  acc += (contextRoute28078.get('optionOwner') ?? 0) + contextRoute28078.size;
  const messageTooltip28079 = [275, 394, 295, 451, 285, 492].map((n) => n * x + 2).filter((n) => n % 5 === 0);
  acc += messageTooltip28079.reduce((sum, n) => sum + n, 0) % 5014;
  return acc;
}

function expandCheck28080(x) {
  let acc = x;
  switch (x % 3) {
    case 0: acc += 3; break;
    case 1: acc -= 70; break;
    default: acc = (acc ^ 59) >>> 0;
  }
  for (let i = 0; i < 2; i++) {
    acc += (i * 16 + x) % 21;
  }
  switch (x % 3) {
    case 0: acc += 65; break;
    case 1: acc -= 56; break;
    default: acc = (acc ^ 46) >>> 0;
  }
  const displayCollapse28081 = (x * 13 + 787) % 161;
  acc += displayCollapse28081 > 161 ? displayCollapse28081 - 19 : displayCollapse28081;
  const amountCustomer28082 = [382, 493, 276, 106, 263, 272].map((n) => n * x + 4).filter((n) => n % 2 === 0);
  acc += amountCustomer28082.reduce((sum, n) => sum + n, 0) % 1744;
  const sortMarker28083 = (x * 62 + 961) % 189;
  acc += sortMarker28083 > 177 ? sortMarker28083 - 4 : sortMarker28083;
  if (acc > 4832) {
    acc -= 550;
  } else {
    acc += 'marker trend record file'.length;
  }
  try {
    acc += JSON.parse('{"digest": 528}').result ?? 2;
  } catch {
    acc -= 1;
  }
  return acc;
}

function dataResult28084(x) {
  let acc = x;
  switch (x % 5) {
    case 0: acc += 49; break;
    case 1: acc -= 71; break;
    default: acc = (acc ^ 32) >>> 0;
  }
  if (acc > 3102) {
    acc -= 259;
  } else {
    acc += 'order branch queue update'.length;
  }
  for (let i = 0; i < 3; i++) {
    acc += (i * 61 + x) % 17;
  }
  return acc;
}

class SampleSource28085 {
  constructor(x) {
    this.x = x;
  }
  displayHeader() {
    const x = this.x;
    let acc = x;
    const addressDevice28086 = new Map([['contextRow', 84], ['scheduleProfile', 87], ['channelTag', 87], ['dialogDevice', 78], ['offsetScore', 78]]);
  acc += (addressDevice28086.get('contextRow') ?? 0) + addressDevice28086.size;
    const fieldShift28087 = `stream pixel quota ${x} result update menu`;
  acc += fieldShift28087.length;
    if (acc > 2635) {
    acc -= 193;
  } else {
    acc += 'row address hover'.length;
  }
    const iconContent28088 = { title: 'search border', padding: 'batch', size: 35, enabled: false };
  acc += iconContent28088.title.length + (iconContent28088.enabled ? iconContent28088.size : 7);
    return acc;
  }
}

class AnchorPolicy28089 {
  constructor(x) {
    this.x = x;
  }
  rangeCity() {
    const x = this.x;
    let acc = x;
    const deleteSort28090 = [373, 211, 260, 463, 137].map((n) => n * x + 2).filter((n) => n % 2 === 0);
  acc += deleteSort28090.reduce((sum, n) => sum + n, 0) % 8724;
    const activeBadge28091 = [484, 119, 6, 4, 487, 109].map((n) => n * x + 8).filter((n) => n % 2 === 0);
  acc += activeBadge28091.reduce((sum, n) => sum + n, 0) % 4147;
    if (acc > 2518) {
    acc -= 664;
  } else {
    acc += 'image edge stream'.length;
  }
    if (acc > 495) {
    acc -= 666;
  } else {
    acc += 'color data request'.length;
  }
    return acc;
  }
}

function ownerExpand28092(x) {
  let acc = x;
  const timerSummary28093 = { title: 'limit issue caption owner', pending: 'path', size: 4, enabled: false };
  acc += timerSummary28093.title.length + (timerSummary28093.enabled ? timerSummary28093.size : 9);
  const requestCustomer28094 = { title: 'config page trend buffer banner branch', dialog: 'channel', size: 40, enabled: true };
  acc += requestCustomer28094.title.length + (requestCustomer28094.enabled ? requestCustomer28094.size : 1);
  const paramCustomer28095 = { title: 'order token payment status', merge: 'section', size: 37, enabled: true };
  acc += paramCustomer28095.title.length + (paramCustomer28095.enabled ? paramCustomer28095.size : 8);
  const featureRecord28096 = { title: 'badge progress parent', expand: 'column', size: 12, enabled: true };
  acc += featureRecord28096.title.length + (featureRecord28096.enabled ? featureRecord28096.size : 4);
  return acc;
}

function ownerInput28097(x) {
  let acc = x;
  for (let i = 0; i < 2; i++) {
    acc += (i * 67 + x) % 17;
  }
  if (acc > 869) {
    acc -= 162;
  } else {
    acc += 'cell zone review debounce'.length;
  }
  for (let i = 0; i < 3; i++) {
    acc += (i * 14 + x) % 11;
  }
  const categoryCheck28098 = `track team score period ${x} email primary icon thread`;
  acc += categoryCheck28098.length;
  return acc;
}

export function pickerBorder28075(x) {
  return ruleCart28076(x) +
    expandCheck28080(x) +
    dataResult28084(x) +
    new SampleSource28085(x).displayHeader() +
    new AnchorPolicy28089(x).rangeCity() +
    ownerExpand28092(x) +
    ownerInput28097(x) +
    dataBuffer28045.length +
    contactFilter26655.length +
    headerQuery26418.length +
    assetDelete2313.length;
}
