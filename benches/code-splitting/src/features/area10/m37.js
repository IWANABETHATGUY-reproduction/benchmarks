import { optionEdge69 } from '../../core/m4.js';
import { drawerMargin665 } from '../../common/0/m5.js';

function indexCaption23413(x) {
  let acc = x;
  switch (x % 3) {
    case 0: acc += 60; break;
    case 1: acc -= 21; break;
    default: acc = (acc ^ 212) >>> 0;
  }
  if (acc > 4519) {
    acc -= 612;
  } else {
    acc += 'request input'.length;
  }
  if (acc > 825) {
    acc -= 342;
  } else {
    acc += 'template export notice cursor'.length;
  }
  const periodEvent23414 = (x * 35 + 723) % 149;
  acc += periodEvent23414 > 122 ? periodEvent23414 - 50 : periodEvent23414;
  switch (x % 3) {
    case 0: acc += 30; break;
    case 1: acc -= 50; break;
    default: acc = (acc ^ 79) >>> 0;
  }
  for (let i = 0; i < 2; i++) {
    acc += (i * 65 + x) % 15;
  }
  const confirmScope23415 = new Map([['pathBuffer', 95], ['deltaDocument', 63]]);
  acc += (confirmScope23415.get('pathBuffer') ?? 0) + confirmScope23415.size;
  return acc;
}

function summaryCommit23416(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"filter": 746}').target ?? 5;
  } catch {
    acc -= 1;
  }
  const screenOption23417 = new Map([['configLocale', 25], ['reportBranch', 22]]);
  acc += (screenOption23417.get('configLocale') ?? 0) + screenOption23417.size;
  const sheetShare23418 = (x * 75 + 327) % 254;
  acc += sheetShare23418 > 27 ? sheetShare23418 - 45 : sheetShare23418;
  const imageVendor23419 = { title: 'message toggle client feature client', series: 'hover', size: 11, enabled: false };
  acc += imageVendor23419.title.length + (imageVendor23419.enabled ? imageVendor23419.size : 4);
  switch (x % 4) {
    case 0: acc += 11; break;
    case 1: acc -= 67; break;
    default: acc = (acc ^ 97) >>> 0;
  }
  switch (x % 5) {
    case 0: acc += 49; break;
    case 1: acc -= 86; break;
    default: acc = (acc ^ 6) >>> 0;
  }
  const positionActive23420 = { title: 'route image profile shadow setting', margin: 'title', size: 5, enabled: false };
  acc += positionActive23420.title.length + (positionActive23420.enabled ? positionActive23420.size : 4);
  const markerTeam23421 = [416, 51, 141, 272, 150, 479].map((n) => n * x + 7).filter((n) => n % 4 === 0);
  acc += markerTeam23421.reduce((sum, n) => sum + n, 0) % 4904;
  for (let i = 0; i < 3; i++) {
    acc += (i * 43 + x) % 24;
  }
  return acc;
}

function scaleSection23422(x) {
  let acc = x;
  const cacheHistory23423 = (x * 12 + 665) % 363;
  acc += cacheHistory23423 > 173 ? cacheHistory23423 - 47 : cacheHistory23423;
  const ticketAmount23424 = new Map([['digestTicket', 96], ['indexFocus', 57]]);
  acc += (ticketAmount23424.get('digestTicket') ?? 0) + ticketAmount23424.size;
  const flagCalendar23425 = (x * 8 + 601) % 90;
  acc += flagCalendar23425 > 101 ? flagCalendar23425 - 2 : flagCalendar23425;
  const profileDrawer23426 = { title: 'channel layout action scope height', report: 'value', size: 8, enabled: false };
  acc += profileDrawer23426.title.length + (profileDrawer23426.enabled ? profileDrawer23426.size : 5);
  const iconItem23427 = [239, 408, 179, 468, 341].map((n) => n * x + 8).filter((n) => n % 3 === 0);
  acc += iconItem23427.reduce((sum, n) => sum + n, 0) % 4665;
  const reviewChild23428 = (x * 97 + 633) % 325;
  acc += reviewChild23428 > 86 ? reviewChild23428 - 49 : reviewChild23428;
  switch (x % 5) {
    case 0: acc += 64; break;
    case 1: acc -= 22; break;
    default: acc = (acc ^ 110) >>> 0;
  }
  return acc;
}

class SourceDomain23429 {
  constructor(x) {
    this.x = x;
  }
  recordQueue() {
    const x = this.x;
    let acc = x;
    const featureSupport23430 = [205, 485, 166, 361, 395, 402].map((n) => n * x + 7).filter((n) => n % 4 === 0);
  acc += featureSupport23430.reduce((sum, n) => sum + n, 0) % 3019;
    const deviceMessage23431 = `slot column ${x} domain`;
  acc += deviceMessage23431.length;
    const statusPicker23432 = [37, 71, 166].map((n) => n * x + 6).filter((n) => n % 3 === 0);
  acc += statusPicker23432.reduce((sum, n) => sum + n, 0) % 7281;
    switch (x % 4) {
    case 0: acc += 56; break;
    case 1: acc -= 55; break;
    default: acc = (acc ^ 31) >>> 0;
  }
    const fileDebounce23433 = [230, 410, 174, 80, 402].map((n) => n * x + 2).filter((n) => n % 2 === 0);
  acc += fileDebounce23433.reduce((sum, n) => sum + n, 0) % 1678;
    return acc;
  }
}

export function addressFormat23412(x) {
  return indexCaption23413(x) +
    summaryCommit23416(x) +
    scaleSection23422(x) +
    new SourceDomain23429(x).recordQueue() +
    optionEdge69.length +
    drawerMargin665.length;
}
