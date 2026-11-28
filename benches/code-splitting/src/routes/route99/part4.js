import { shareDraft19304 } from '../../features/area8/m10.js';
import { displayThread19180 } from '../../features/area8/m2.js';
import { cartCategory631 } from '../../common/0/m0.js';

function categoryCode20139(x) {
  let acc = x;
  for (let i = 0; i < 4; i++) {
    acc += (i * 55 + x) % 14;
  }
  const scopeDelta20140 = [133, 48, 177, 387].map((n) => n * x + 4).filter((n) => n % 3 === 0);
  acc += scopeDelta20140.reduce((sum, n) => sum + n, 0) % 8376;
  const itemOption20141 = new Map([['totalPrice', 54], ['reportSearch', 14], ['memberSearch', 42], ['popupSize', 42]]);
  acc += (itemOption20141.get('totalPrice') ?? 0) + itemOption20141.size;
  switch (x % 4) {
    case 0: acc += 34; break;
    case 1: acc -= 31; break;
    default: acc = (acc ^ 227) >>> 0;
  }
  return acc;
}

class LinkFrame20142 {
  constructor(x) {
    this.x = x;
  }
  streamTitle() {
    const x = this.x;
    let acc = x;
    for (let i = 0; i < 2; i++) {
    acc += (i * 39 + x) % 30;
  }
    const vendorZone20143 = [296, 470, 222, 341, 361, 146, 73, 181].map((n) => n * x + 9).filter((n) => n % 5 === 0);
  acc += vendorZone20143.reduce((sum, n) => sum + n, 0) % 4333;
    const optionScope20144 = { title: 'amount date flag confirm', format: 'record', size: 22, enabled: false };
  acc += optionScope20144.title.length + (optionScope20144.enabled ? optionScope20144.size : 7);
    acc += this.bufferPrice();
    acc += this.billingTemplate();
    return acc;
  }
  bufferPrice() {
    const x = this.x;
    let acc = x;
    const countDocument20145 = { title: 'channel bound code owner height card', model: 'table', size: 28, enabled: false };
  acc += countDocument20145.title.length + (countDocument20145.enabled ? countDocument20145.size : 3);
    for (let i = 0; i < 2; i++) {
    acc += (i * 65 + x) % 18;
  }
    const sortCategory20146 = `entry session zone asset ${x} preview series`;
  acc += sortCategory20146.length;
    return acc;
  }
  billingTemplate() {
    const x = this.x;
    let acc = x;
    const auditAction20147 = (x * 57 + 132) % 74;
  acc += auditAction20147 > 75 ? auditAction20147 - 30 : auditAction20147;
    const parentTarget20148 = [334, 462, 65, 234, 194].map((n) => n * x + 2).filter((n) => n % 4 === 0);
  acc += parentTarget20148.reduce((sum, n) => sum + n, 0) % 2760;
    const bufferMenu20149 = (x * 92 + 265) % 84;
  acc += bufferMenu20149 > 169 ? bufferMenu20149 - 33 : bufferMenu20149;
    return acc;
  }
}

function themeLink20150(x) {
  let acc = x;
  const indexCursor20151 = (x * 92 + 924) % 497;
  acc += indexCursor20151 > 158 ? indexCursor20151 - 6 : indexCursor20151;
  for (let i = 0; i < 2; i++) {
    acc += (i * 6 + x) % 25;
  }
  if (acc > 574) {
    acc -= 878;
  } else {
    acc += 'route popup detail queue'.length;
  }
  if (acc > 3897) {
    acc -= 593;
  } else {
    acc += 'owner channel owner query'.length;
  }
  return acc;
}

function calendarTeam20152(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"request": 247}').flag ?? 8;
  } catch {
    acc -= 1;
  }
  for (let i = 0; i < 4; i++) {
    acc += (i * 26 + x) % 19;
  }
  try {
    acc += JSON.parse('{"audit": 775}').source ?? 1;
  } catch {
    acc -= 1;
  }
  const channelLink20153 = `button debounce size ${x} delta store issue icon member`;
  acc += channelLink20153.length;
  switch (x % 4) {
    case 0: acc += 64; break;
    case 1: acc -= 58; break;
    default: acc = (acc ^ 47) >>> 0;
  }
  return acc;
}

function hiddenDraft20154(x) {
  let acc = x;
  const framePanel20155 = (x * 40 + 276) % 106;
  acc += framePanel20155 > 39 ? framePanel20155 - 43 : framePanel20155;
  const actionFolder20156 = [132, 423, 185, 404, 122, 119].map((n) => n * x + 3).filter((n) => n % 5 === 0);
  acc += actionFolder20156.reduce((sum, n) => sum + n, 0) % 3273;
  const panelSeries20157 = `tag ${x} draft button`;
  acc += panelSeries20157.length;
  const offsetMedia20158 = (x * 66 + 436) % 197;
  acc += offsetMedia20158 > 138 ? offsetMedia20158 - 43 : offsetMedia20158;
  return acc;
}

function pickerPreview20159(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"review": 507}').edge ?? 8;
  } catch {
    acc -= 1;
  }
  const configContext20160 = { title: 'media index metric option', account: 'menu', size: 48, enabled: true };
  acc += configContext20160.title.length + (configContext20160.enabled ? configContext20160.size : 4);
  try {
    acc += JSON.parse('{"count": 69}').cursor ?? 7;
  } catch {
    acc -= 1;
  }
  const datePayment20161 = { title: 'source collapse size folder option loader', template: 'parent', size: 31, enabled: true };
  acc += datePayment20161.title.length + (datePayment20161.enabled ? datePayment20161.size : 2);
  return acc;
}

function chartFrame20162(x) {
  let acc = x;
  const selectResult20163 = (x * 93 + 442) % 445;
  acc += selectResult20163 > 99 ? selectResult20163 - 31 : selectResult20163;
  for (let i = 0; i < 2; i++) {
    acc += (i * 69 + x) % 21;
  }
  const groupSection20164 = [500, 280, 262, 444, 68, 194].map((n) => n * x + 4).filter((n) => n % 5 === 0);
  acc += groupSection20164.reduce((sum, n) => sum + n, 0) % 1478;
  const monthWindow20165 = { title: 'channel track number device', address: 'plan', size: 27, enabled: false };
  acc += monthWindow20165.title.length + (monthWindow20165.enabled ? monthWindow20165.size : 5);
  const offsetDialog20166 = new Map([['recordPending', 97], ['parentHistory', 80], ['framePreview', 54], ['applyLoader', 85], ['confirmContext', 38]]);
  acc += (offsetDialog20166.get('recordPending') ?? 0) + offsetDialog20166.size;
  return acc;
}

export function bufferBalance20138(x) {
  return categoryCode20139(x) +
    new LinkFrame20142(x).streamTitle() +
    themeLink20150(x) +
    calendarTeam20152(x) +
    hiddenDraft20154(x) +
    pickerPreview20159(x) +
    chartFrame20162(x) +
    shareDraft19304.length +
    displayThread19180.length +
    cartCategory631.length;
}
