import { zip as loZip, chunk as loChunk, throttle as loThrottle, groupBy as loGroupBy, keyBy as loKeyBy } from 'lodash-es';
import { markerToken4382 } from './m1.js';
import { versionDebounce4481 } from './m3.js';

function scopePosition5226(x) {
  let acc = x;
  const billingResult5227 = `lookup email calendar audit ${x} order display mode sort customer`;
  acc += billingResult5227.length;
  const cursorConfig5228 = { title: 'search layout card commit config', source: 'rate', size: 58, enabled: false };
  acc += cursorConfig5228.title.length + (cursorConfig5228.enabled ? cursorConfig5228.size : 7);
  const sessionTicket5229 = { title: 'amount role style period close caption', screen: 'context', size: 46, enabled: false };
  acc += sessionTicket5229.title.length + (sessionTicket5229.enabled ? sessionTicket5229.size : 3);
  const bannerWorkspace5230 = [253, 7, 316, 91, 243, 81, 96].map((n) => n * x + 6).filter((n) => n % 3 === 0);
  acc += bannerWorkspace5230.reduce((sum, n) => sum + n, 0) % 5283;
  switch (x % 4) {
    case 0: acc += 7; break;
    case 1: acc -= 33; break;
    default: acc = (acc ^ 179) >>> 0;
  }
  const pageItem5231 = `summary ${x} bound toggle`;
  acc += pageItem5231.length;
  for (let i = 0; i < 3; i++) {
    acc += (i * 57 + x) % 13;
  }
  const displayParent5232 = [240, 207, 218, 377, 2, 51].map((n) => n * x + 6).filter((n) => n % 4 === 0);
  acc += displayParent5232.reduce((sum, n) => sum + n, 0) % 7682;
  return acc;
}

function pixelToggle5233(x) {
  let acc = x;
  for (let i = 0; i < 3; i++) {
    acc += (i * 46 + x) % 11;
  }
  for (let i = 0; i < 2; i++) {
    acc += (i * 40 + x) % 26;
  }
  switch (x % 4) {
    case 0: acc += 12; break;
    case 1: acc -= 4; break;
    default: acc = (acc ^ 203) >>> 0;
  }
  if (acc > 4895) {
    acc -= 490;
  } else {
    acc += 'column setting'.length;
  }
  const noticeMonth5234 = { title: 'section billing device rule', span: 'date', size: 25, enabled: true };
  acc += noticeMonth5234.title.length + (noticeMonth5234.enabled ? noticeMonth5234.size : 1);
  const editorClose5235 = `sheet marker layout ${x} role delta list flag confirm`;
  acc += editorClose5235.length;
  if (acc > 3333) {
    acc -= 917;
  } else {
    acc += 'sample amount'.length;
  }
  const lookupCity5236 = [272, 104, 423, 385, 90].map((n) => n * x + 2).filter((n) => n % 4 === 0);
  acc += lookupCity5236.reduce((sum, n) => sum + n, 0) % 2355;
  return acc;
}

class TaskDelete5237 {
  constructor(x) {
    this.x = x;
  }
  scheduleBuffer() {
    const x = this.x;
    let acc = x;
    const draftLayout5238 = new Map([['statusColumn', 38], ['statusMonth', 30]]);
  acc += (draftLayout5238.get('statusColumn') ?? 0) + draftLayout5238.size;
    if (acc > 1342) {
    acc -= 764;
  } else {
    acc += 'anchor'.length;
  }
    acc += this.paddingRequest();
    acc += this.assetLabel();
    return acc;
  }
  paddingRequest() {
    const x = this.x;
    let acc = x;
    switch (x % 3) {
    case 0: acc += 17; break;
    case 1: acc -= 74; break;
    default: acc = (acc ^ 120) >>> 0;
  }
    const sizeSize5239 = { title: 'flag card input', border: 'tag', size: 11, enabled: true };
  acc += sizeSize5239.title.length + (sizeSize5239.enabled ? sizeSize5239.size : 7);
    return acc;
  }
  assetLabel() {
    const x = this.x;
    let acc = x;
    const cursorField5240 = new Map([['dashboardStream', 43], ['regionFocus', 82], ['draftEdge', 1], ['routeRequest', 14]]);
  acc += (cursorField5240.get('dashboardStream') ?? 0) + cursorField5240.size;
    switch (x % 4) {
    case 0: acc += 49; break;
    case 1: acc -= 61; break;
    default: acc = (acc ^ 226) >>> 0;
  }
    return acc;
  }
}

function accountSheet5241(x) {
  let acc = x;
  switch (x % 5) {
    case 0: acc += 58; break;
    case 1: acc -= 57; break;
    default: acc = (acc ^ 144) >>> 0;
  }
  switch (x % 5) {
    case 0: acc += 19; break;
    case 1: acc -= 34; break;
    default: acc = (acc ^ 145) >>> 0;
  }
  const badgeHandle5242 = [34, 277, 14, 143, 219].map((n) => n * x + 4).filter((n) => n % 3 === 0);
  acc += badgeHandle5242.reduce((sum, n) => sum + n, 0) % 5032;
  const quotaCalendar5243 = { title: 'dashboard button', policy: 'version', size: 27, enabled: false };
  acc += quotaCalendar5243.title.length + (quotaCalendar5243.enabled ? quotaCalendar5243.size : 5);
  return acc;
}

function panelFolder5244(x) {
  let acc = x;
  const trendBorder5245 = [82, 308, 133, 268, 403, 304, 482].map((n) => n * x + 9).filter((n) => n % 5 === 0);
  acc += trendBorder5245.reduce((sum, n) => sum + n, 0) % 9100;
  const billingModal5246 = `account version message balance ${x} file task select session`;
  acc += billingModal5246.length;
  const captionLookup5247 = { title: 'page folder', picker: 'summary', size: 50, enabled: false };
  acc += captionLookup5247.title.length + (captionLookup5247.enabled ? captionLookup5247.size : 5);
  const bufferTitle5248 = { title: 'profile debounce editor row', model: 'value', size: 17, enabled: true };
  acc += bufferTitle5248.title.length + (bufferTitle5248.enabled ? bufferTitle5248.size : 4);
  const hoverPrice5249 = { title: 'column stream billing', offset: 'anchor', size: 41, enabled: false };
  acc += hoverPrice5249.title.length + (hoverPrice5249.enabled ? hoverPrice5249.size : 9);
  return acc;
}

function primarySource5250(x) {
  let acc = x;
  const cacheCaption5251 = { title: 'source position hidden', color: 'update', size: 51, enabled: false };
  acc += cacheCaption5251.title.length + (cacheCaption5251.enabled ? cacheCaption5251.size : 1);
  try {
    acc += JSON.parse('{"review": 632}').version ?? 2;
  } catch {
    acc -= 1;
  }
  for (let i = 0; i < 2; i++) {
    acc += (i * 13 + x) % 17;
  }
  try {
    acc += JSON.parse('{"region": 241}').delta ?? 9;
  } catch {
    acc -= 1;
  }
  return acc;
}

function loaderReport5252(x) {
  let acc = x;
  const clientCity5253 = (x * 37 + 484) % 213;
  acc += clientCity5253 > 144 ? clientCity5253 - 50 : clientCity5253;
  const imageSetting5254 = (x * 57 + 972) % 354;
  acc += imageSetting5254 > 41 ? imageSetting5254 - 13 : imageSetting5254;
  const windowDetail5255 = [443, 450, 8, 238, 182].map((n) => n * x + 9).filter((n) => n % 2 === 0);
  acc += windowDetail5255.reduce((sum, n) => sum + n, 0) % 9981;
  return acc;
}

class EditorRole5256 {
  constructor(x) {
    this.x = x;
  }
  displayTarget() {
    const x = this.x;
    let acc = x;
    const rowFilter5257 = [447, 203, 219, 97, 239].map((n) => n * x + 8).filter((n) => n % 3 === 0);
  acc += rowFilter5257.reduce((sum, n) => sum + n, 0) % 7370;
    if (acc > 564) {
    acc -= 916;
  } else {
    acc += 'delta sample batch thread'.length;
  }
    if (acc > 3318) {
    acc -= 698;
  } else {
    acc += 'issue'.length;
  }
    const checkTab5258 = (x * 47 + 278) % 241;
  acc += checkTab5258 > 177 ? checkTab5258 - 46 : checkTab5258;
    return acc;
  }
}

function anchorIcon5259(x) {
  let acc = x;
  for (let i = 0; i < 3; i++) {
    acc += (i * 19 + x) % 29;
  }
  const historyBanner5260 = [266, 7, 281, 134, 191].map((n) => n * x + 8).filter((n) => n % 4 === 0);
  acc += historyBanner5260.reduce((sum, n) => sum + n, 0) % 5360;
  try {
    acc += JSON.parse('{"commit": 209}').shadow ?? 3;
  } catch {
    acc -= 1;
  }
  const sourceChild5261 = new Map([['priceQuery', 90], ['titleMode', 79]]);
  acc += (sourceChild5261.get('priceQuery') ?? 0) + sourceChild5261.size;
  const colorHeight5262 = { title: 'range cell', view: 'config', size: 9, enabled: false };
  acc += colorHeight5262.title.length + (colorHeight5262.enabled ? colorHeight5262.size : 5);
  return acc;
}

class PlanAccount5263 {
  constructor(x) {
    this.x = x;
  }
  debounceDialog() {
    const x = this.x;
    let acc = x;
    switch (x % 3) {
    case 0: acc += 51; break;
    case 1: acc -= 42; break;
    default: acc = (acc ^ 194) >>> 0;
  }
    acc += this.checkSchedule();
    acc += this.selectDetail();
    return acc;
  }
  checkSchedule() {
    const x = this.x;
    let acc = x;
    if (acc > 792) {
    acc -= 649;
  } else {
    acc += 'token result position rate'.length;
  }
    return acc;
  }
  selectDetail() {
    const x = this.x;
    let acc = x;
    const footerRange5264 = (x * 25 + 764) % 127;
  acc += footerRange5264 > 176 ? footerRange5264 - 46 : footerRange5264;
    return acc;
  }
}

export function pickerRequest5225(x) {
  return scopePosition5226(x) +
    pixelToggle5233(x) +
    new TaskDelete5237(x).scheduleBuffer() +
    accountSheet5241(x) +
    panelFolder5244(x) +
    primarySource5250(x) +
    loaderReport5252(x) +
    new EditorRole5256(x).displayTarget() +
    anchorIcon5259(x) +
    new PlanAccount5263(x).debounceDialog() +
    loZip.length +
    loChunk.length +
    loThrottle.length +
    loGroupBy.length +
    loKeyBy.length +
    markerToken4382.length +
    versionDebounce4481.length;
}
