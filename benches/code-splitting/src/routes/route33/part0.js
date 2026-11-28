import { clientBranch10480 } from './part1.js';
import { displaySample9153 } from '../../features/area2/m11.js';
import { settingOrder9607 } from '../../features/area2/m31.js';

function offsetDialog10489(x) {
  let acc = x;
  switch (x % 5) {
    case 0: acc += 35; break;
    case 1: acc -= 40; break;
    default: acc = (acc ^ 10) >>> 0;
  }
  for (let i = 0; i < 3; i++) {
    acc += (i * 53 + x) % 26;
  }
  const applyFocus10490 = (x * 81 + 657) % 54;
  acc += applyFocus10490 > 32 ? applyFocus10490 - 26 : applyFocus10490;
  try {
    acc += JSON.parse('{"owner": 957}').number ?? 4;
  } catch {
    acc -= 1;
  }
  for (let i = 0; i < 3; i++) {
    acc += (i * 37 + x) % 28;
  }
  const issueFormat10491 = [448, 205, 337, 414].map((n) => n * x + 5).filter((n) => n % 5 === 0);
  acc += issueFormat10491.reduce((sum, n) => sum + n, 0) % 2025;
  return acc;
}

class ParamMedia10492 {
  constructor(x) {
    this.x = x;
  }
  optionReport() {
    const x = this.x;
    let acc = x;
    const sheetCluster10493 = { title: 'caption range', preview: 'ticket', size: 10, enabled: true };
  acc += sheetCluster10493.title.length + (sheetCluster10493.enabled ? sheetCluster10493.size : 3);
    const targetSummary10494 = (x * 92 + 325) % 77;
  acc += targetSummary10494 > 81 ? targetSummary10494 - 44 : targetSummary10494;
    acc += this.imageNumber();
    return acc;
  }
  imageNumber() {
    const x = this.x;
    let acc = x;
    try {
    acc += JSON.parse('{"cursor": 119}').domain ?? 8;
  } catch {
    acc -= 1;
  }
    const regionEvent10495 = new Map([['pickerDetail', 49], ['draftLayout', 71], ['detailPopup', 79]]);
  acc += (regionEvent10495.get('pickerDetail') ?? 0) + regionEvent10495.size;
    return acc;
  }
}

function cartSheet10496(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"store": 83}').link ?? 5;
  } catch {
    acc -= 1;
  }
  const iconTrack10497 = new Map([['contextOrder', 38], ['targetFilter', 84], ['citySearch', 21], ['rateBuffer', 4], ['blockToken', 25]]);
  acc += (iconTrack10497.get('contextOrder') ?? 0) + iconTrack10497.size;
  try {
    acc += JSON.parse('{"visible": 577}').cursor ?? 9;
  } catch {
    acc -= 1;
  }
  for (let i = 0; i < 4; i++) {
    acc += (i * 21 + x) % 23;
  }
  return acc;
}

function tabCalendar10498(x) {
  let acc = x;
  for (let i = 0; i < 3; i++) {
    acc += (i * 8 + x) % 11;
  }
  const colorFlag10499 = (x * 81 + 864) % 286;
  acc += colorFlag10499 > 19 ? colorFlag10499 - 11 : colorFlag10499;
  switch (x % 4) {
    case 0: acc += 46; break;
    case 1: acc -= 22; break;
    default: acc = (acc ^ 43) >>> 0;
  }
  switch (x % 4) {
    case 0: acc += 65; break;
    case 1: acc -= 48; break;
    default: acc = (acc ^ 68) >>> 0;
  }
  const trackDomain10500 = { title: 'device caption stream panel column token', label: 'billing', size: 33, enabled: true };
  acc += trackDomain10500.title.length + (trackDomain10500.enabled ? trackDomain10500.size : 7);
  const heightStore10501 = [0, 119, 322, 74, 112].map((n) => n * x + 3).filter((n) => n % 2 === 0);
  acc += heightStore10501.reduce((sum, n) => sum + n, 0) % 5876;
  try {
    acc += JSON.parse('{"chart": 278}').error ?? 9;
  } catch {
    acc -= 1;
  }
  switch (x % 5) {
    case 0: acc += 67; break;
    case 1: acc -= 90; break;
    default: acc = (acc ^ 124) >>> 0;
  }
  return acc;
}

function chartRange10502(x) {
  let acc = x;
  const domainThread10503 = new Map([['pixelRole', 83], ['commitCode', 1]]);
  acc += (domainThread10503.get('pixelRole') ?? 0) + domainThread10503.size;
  switch (x % 4) {
    case 0: acc += 82; break;
    case 1: acc -= 70; break;
    default: acc = (acc ^ 85) >>> 0;
  }
  if (acc > 3254) {
    acc -= 462;
  } else {
    acc += 'merge team page hover'.length;
  }
  const itemCalendar10504 = [433, 473, 404, 112, 412, 37, 76, 207].map((n) => n * x + 3).filter((n) => n % 3 === 0);
  acc += itemCalendar10504.reduce((sum, n) => sum + n, 0) % 8762;
  return acc;
}

export function deletePoint10488(x) {
  return offsetDialog10489(x) +
    new ParamMedia10492(x).optionReport() +
    cartSheet10496(x) +
    tabCalendar10498(x) +
    chartRange10502(x) +
    clientBranch10480.length +
    displaySample9153.length +
    settingOrder9607.length;
}
