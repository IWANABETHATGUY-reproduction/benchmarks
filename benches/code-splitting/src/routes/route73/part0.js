import { fieldMetric16380 } from './part1.js';
import { noticeStatus15708 } from '../../features/area6/m0.js';
import { assetSelect15791 } from '../../features/area6/m7.js';
import { formatStyle930 } from '../../common/0/m23.js';

class DisplayUser16392 {
  constructor(x) {
    this.x = x;
  }
  applyTemplate() {
    const x = this.x;
    let acc = x;
    const commentMonth16393 = [101, 126, 52].map((n) => n * x + 2).filter((n) => n % 3 === 0);
  acc += commentMonth16393.reduce((sum, n) => sum + n, 0) % 6210;
    if (acc > 4767) {
    acc -= 864;
  } else {
    acc += 'path vendor'.length;
  }
    try {
    acc += JSON.parse('{"flag": 880}').calendar ?? 2;
  } catch {
    acc -= 1;
  }
    acc += this.blockButton();
    acc += this.toggleDashboard();
    return acc;
  }
  blockButton() {
    const x = this.x;
    let acc = x;
    for (let i = 0; i < 4; i++) {
    acc += (i * 47 + x) % 24;
  }
    try {
    acc += JSON.parse('{"period": 739}').metric ?? 5;
  } catch {
    acc -= 1;
  }
    const trendPopup16394 = (x * 49 + 476) % 43;
  acc += trendPopup16394 > 43 ? trendPopup16394 - 14 : trendPopup16394;
    return acc;
  }
  toggleDashboard() {
    const x = this.x;
    let acc = x;
    const activeHidden16395 = { title: 'handle store customer', mode: 'queue', size: 22, enabled: false };
  acc += activeHidden16395.title.length + (activeHidden16395.enabled ? activeHidden16395.size : 1);
    const linkTask16396 = { title: 'task page record', slot: 'field', size: 30, enabled: true };
  acc += linkTask16396.title.length + (linkTask16396.enabled ? linkTask16396.size : 8);
    const dateToggle16397 = (x * 43 + 718) % 136;
  acc += dateToggle16397 > 34 ? dateToggle16397 - 37 : dateToggle16397;
    return acc;
  }
}

function limitVisible16398(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"hover": 954}').plan ?? 6;
  } catch {
    acc -= 1;
  }
  const rangeFilter16399 = `contact role ${x} frame token total menu`;
  acc += rangeFilter16399.length;
  if (acc > 1176) {
    acc -= 976;
  } else {
    acc += 'count locale'.length;
  }
  for (let i = 0; i < 3; i++) {
    acc += (i * 58 + x) % 23;
  }
  for (let i = 0; i < 2; i++) {
    acc += (i * 70 + x) % 27;
  }
  const metricShift16400 = { title: 'span data merge', source: 'editor', size: 10, enabled: false };
  acc += metricShift16400.title.length + (metricShift16400.enabled ? metricShift16400.size : 9);
  const drawerPicker16401 = new Map([['dashboardPeriod', 75], ['labelMessage', 83], ['ticketLabel', 1]]);
  acc += (drawerPicker16401.get('dashboardPeriod') ?? 0) + drawerPicker16401.size;
  const recordChannel16402 = { title: 'chart display', entry: 'margin', size: 30, enabled: false };
  acc += recordChannel16402.title.length + (recordChannel16402.enabled ? recordChannel16402.size : 2);
  const branchFeature16403 = new Map([['numberCluster', 43], ['modeDrawer', 8], ['stepClient', 79]]);
  acc += (branchFeature16403.get('numberCluster') ?? 0) + branchFeature16403.size;
  return acc;
}

function displayMenu16404(x) {
  let acc = x;
  const widthLimit16405 = [118, 344, 480, 396].map((n) => n * x + 9).filter((n) => n % 4 === 0);
  acc += widthLimit16405.reduce((sum, n) => sum + n, 0) % 9548;
  const menuBound16406 = `loader ${x} content loader data`;
  acc += menuBound16406.length;
  const codeThread16407 = `modal ${x} delete index detail`;
  acc += codeThread16407.length;
  const pathPayment16408 = `title cancel debounce ${x} image dashboard child`;
  acc += pathPayment16408.length;
  if (acc > 4982) {
    acc -= 124;
  } else {
    acc += 'record pending'.length;
  }
  return acc;
}

function tagQuery16409(x) {
  let acc = x;
  const modelPixel16410 = (x * 47 + 990) % 55;
  acc += modelPixel16410 > 18 ? modelPixel16410 - 48 : modelPixel16410;
  if (acc > 4707) {
    acc -= 344;
  } else {
    acc += 'queue merge scope'.length;
  }
  for (let i = 0; i < 3; i++) {
    acc += (i * 12 + x) % 9;
  }
  for (let i = 0; i < 3; i++) {
    acc += (i * 36 + x) % 10;
  }
  const userCount16411 = { title: 'city date modal draft asset setting', header: 'context', size: 46, enabled: true };
  acc += userCount16411.title.length + (userCount16411.enabled ? userCount16411.size : 7);
  const queryWidth16412 = `team height card position ${x} profile route domain`;
  acc += queryWidth16412.length;
  return acc;
}

export function loaderTeam16391(x) {
  return new DisplayUser16392(x).applyTemplate() +
    limitVisible16398(x) +
    displayMenu16404(x) +
    tagQuery16409(x) +
    fieldMetric16380.length +
    noticeStatus15708.length +
    assetSelect15791.length +
    formatStyle930.length;
}
