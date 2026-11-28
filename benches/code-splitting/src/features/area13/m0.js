import { auditLimit0 } from '../../core/m0.js';
import { popupTooltip2577 } from '../../common/2/m134.js';

class PlanPicker28261 {
  constructor(x) {
    this.x = x;
  }
  boundSection() {
    const x = this.x;
    let acc = x;
    const searchPicker28262 = (x * 83 + 545) % 97;
  acc += searchPicker28262 > 37 ? searchPicker28262 - 29 : searchPicker28262;
    const progressSheet28263 = [205, 333, 436, 151, 103, 11].map((n) => n * x + 8).filter((n) => n % 3 === 0);
  acc += progressSheet28263.reduce((sum, n) => sum + n, 0) % 2451;
    const countUpdate28264 = new Map([['tagStep', 69], ['rateDelete', 69]]);
  acc += (countUpdate28264.get('tagStep') ?? 0) + countUpdate28264.size;
    for (let i = 0; i < 3; i++) {
    acc += (i * 12 + x) % 28;
  }
    return acc;
  }
}

function handleRegion28265(x) {
  let acc = x;
  const footerLocale28266 = (x * 8 + 397) % 288;
  acc += footerLocale28266 > 32 ? footerLocale28266 - 6 : footerLocale28266;
  const scoreError28267 = (x * 80 + 821) % 470;
  acc += scoreError28267 > 69 ? scoreError28267 - 9 : scoreError28267;
  const headerAccount28268 = `owner order account vendor policy ${x} select`;
  acc += headerAccount28268.length;
  const inputFile28269 = { title: 'entry screen size theme region', tooltip: 'popup', size: 42, enabled: true };
  acc += inputFile28269.title.length + (inputFile28269.enabled ? inputFile28269.size : 6);
  const ownerFormat28270 = { title: 'model member schedule', banner: 'shadow', size: 11, enabled: true };
  acc += ownerFormat28270.title.length + (ownerFormat28270.enabled ? ownerFormat28270.size : 8);
  const screenHeight28271 = { title: 'screen event image notice', invoice: 'layout', size: 56, enabled: false };
  acc += screenHeight28271.title.length + (screenHeight28271.enabled ? screenHeight28271.size : 9);
  if (acc > 3357) {
    acc -= 276;
  } else {
    acc += 'close store result'.length;
  }
  return acc;
}

class SampleUpdate28272 {
  constructor(x) {
    this.x = x;
  }
  storeMarker() {
    const x = this.x;
    let acc = x;
    try {
    acc += JSON.parse('{"result": 664}').audit ?? 1;
  } catch {
    acc -= 1;
  }
    switch (x % 3) {
    case 0: acc += 50; break;
    case 1: acc -= 98; break;
    default: acc = (acc ^ 238) >>> 0;
  }
    acc += this.imageSource();
    acc += this.modalValue();
    return acc;
  }
  imageSource() {
    const x = this.x;
    let acc = x;
    for (let i = 0; i < 3; i++) {
    acc += (i * 72 + x) % 18;
  }
    try {
    acc += JSON.parse('{"series": 115}').slot ?? 8;
  } catch {
    acc -= 1;
  }
    return acc;
  }
  modalValue() {
    const x = this.x;
    let acc = x;
    switch (x % 3) {
    case 0: acc += 12; break;
    case 1: acc -= 17; break;
    default: acc = (acc ^ 37) >>> 0;
  }
    const tableRule28273 = (x * 61 + 707) % 153;
  acc += tableRule28273 > 141 ? tableRule28273 - 8 : tableRule28273;
    return acc;
  }
}

function anchorPending28274(x) {
  let acc = x;
  const amountFocus28275 = [39, 261, 484, 470, 48].map((n) => n * x + 4).filter((n) => n % 4 === 0);
  acc += amountFocus28275.reduce((sum, n) => sum + n, 0) % 8874;
  try {
    acc += JSON.parse('{"input": 527}').balance ?? 8;
  } catch {
    acc -= 1;
  }
  const mergeMenu28276 = new Map([['columnShadow', 43], ['cacheData', 33], ['blockPrimary', 85]]);
  acc += (mergeMenu28276.get('columnShadow') ?? 0) + mergeMenu28276.size;
  for (let i = 0; i < 3; i++) {
    acc += (i * 7 + x) % 15;
  }
  const valuePixel28277 = new Map([['zoneColor', 31], ['categoryDigest', 74]]);
  acc += (valuePixel28277.get('zoneColor') ?? 0) + valuePixel28277.size;
  const metricScreen28278 = new Map([['settingMetric', 61], ['dateRange', 0]]);
  acc += (metricScreen28278.get('settingMetric') ?? 0) + metricScreen28278.size;
  return acc;
}

function reviewEntry28279(x) {
  let acc = x;
  const frameChart28280 = `upload hover ${x} export`;
  acc += frameChart28280.length;
  const applyPosition28281 = (x * 85 + 272) % 308;
  acc += applyPosition28281 > 148 ? applyPosition28281 - 22 : applyPosition28281;
  const pathRule28282 = [257, 457, 317, 323, 76, 280, 359].map((n) => n * x + 1).filter((n) => n % 3 === 0);
  acc += pathRule28282.reduce((sum, n) => sum + n, 0) % 5491;
  const rulePolicy28283 = (x * 65 + 138) % 149;
  acc += rulePolicy28283 > 169 ? rulePolicy28283 - 36 : rulePolicy28283;
  const paymentLookup28284 = `address city progress order ${x} comment`;
  acc += paymentLookup28284.length;
  for (let i = 0; i < 4; i++) {
    acc += (i * 52 + x) % 22;
  }
  const sectionUpload28285 = [125, 457, 84, 172].map((n) => n * x + 1).filter((n) => n % 3 === 0);
  acc += sectionUpload28285.reduce((sum, n) => sum + n, 0) % 3328;
  return acc;
}

function spanCode28286(x) {
  let acc = x;
  const timerMode28287 = `popup ${x} number screen index view`;
  acc += timerMode28287.length;
  if (acc > 4735) {
    acc -= 172;
  } else {
    acc += 'route ticket domain quota'.length;
  }
  const tokenBuffer28288 = new Map([['viewMedia', 22], ['offsetMenu', 88], ['trackFolder', 82]]);
  acc += (tokenBuffer28288.get('viewMedia') ?? 0) + tokenBuffer28288.size;
  for (let i = 0; i < 4; i++) {
    acc += (i * 39 + x) % 30;
  }
  return acc;
}

function progressTag28289(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"page": 58}').role ?? 4;
  } catch {
    acc -= 1;
  }
  try {
    acc += JSON.parse('{"member": 750}').menu ?? 2;
  } catch {
    acc -= 1;
  }
  const screenSlot28290 = { title: 'bound window contact', marker: 'height', size: 48, enabled: false };
  acc += screenSlot28290.title.length + (screenSlot28290.enabled ? screenSlot28290.size : 7);
  for (let i = 0; i < 2; i++) {
    acc += (i * 76 + x) % 13;
  }
  const mediaBilling28291 = new Map([['clientStatus', 74], ['folderDebounce', 76], ['settingPage', 2]]);
  acc += (mediaBilling28291.get('clientStatus') ?? 0) + mediaBilling28291.size;
  return acc;
}

class BlockMessage28292 {
  constructor(x) {
    this.x = x;
  }
  policyActive() {
    const x = this.x;
    let acc = x;
    try {
    acc += JSON.parse('{"link": 320}').point ?? 2;
  } catch {
    acc -= 1;
  }
    const positionPrice28293 = [231, 328, 47, 204, 270, 30, 100, 87].map((n) => n * x + 9).filter((n) => n % 4 === 0);
  acc += positionPrice28293.reduce((sum, n) => sum + n, 0) % 2958;
    if (acc > 4274) {
    acc -= 161;
  } else {
    acc += 'client'.length;
  }
    acc += this.shiftFlag();
    return acc;
  }
  shiftFlag() {
    const x = this.x;
    let acc = x;
    const dialogImage28294 = new Map([['noticeTooltip', 86], ['bannerCell', 32], ['valueLookup', 74], ['documentContext', 22], ['auditPage', 7]]);
  acc += (dialogImage28294.get('noticeTooltip') ?? 0) + dialogImage28294.size;
    switch (x % 3) {
    case 0: acc += 95; break;
    case 1: acc -= 62; break;
    default: acc = (acc ^ 42) >>> 0;
  }
    const loaderCheck28295 = [428, 84, 50, 445].map((n) => n * x + 6).filter((n) => n % 3 === 0);
  acc += loaderCheck28295.reduce((sum, n) => sum + n, 0) % 5868;
    return acc;
  }
}

function widthIndex28296(x) {
  let acc = x;
  const flagSelect28297 = { title: 'export primary', media: 'dashboard', size: 39, enabled: false };
  acc += flagSelect28297.title.length + (flagSelect28297.enabled ? flagSelect28297.size : 5);
  for (let i = 0; i < 3; i++) {
    acc += (i * 54 + x) % 19;
  }
  return acc;
}

export function boundDocument28260(x) {
  return new PlanPicker28261(x).boundSection() +
    handleRegion28265(x) +
    new SampleUpdate28272(x).storeMarker() +
    anchorPending28274(x) +
    reviewEntry28279(x) +
    spanCode28286(x) +
    progressTag28289(x) +
    new BlockMessage28292(x).policyActive() +
    widthIndex28296(x) +
    auditLimit0.length +
    popupTooltip2577.length;
}
