import { taskQuota24627 } from './m0.js';
import { detailCommit24644 } from './m2.js';
import { updateHover266 } from '../../core/m16.js';

function popupBuffer24978(x) {
  let acc = x;
  if (acc > 2676) {
    acc -= 364;
  } else {
    acc += 'footer channel cache item'.length;
  }
  const contentMarker24979 = [84, 429, 247, 189, 209, 275, 42, 212].map((n) => n * x + 2).filter((n) => n % 5 === 0);
  acc += contentMarker24979.reduce((sum, n) => sum + n, 0) % 1572;
  if (acc > 4117) {
    acc -= 190;
  } else {
    acc += 'setting team'.length;
  }
  const scheduleOrder24980 = { title: 'feature code', position: 'collapse', size: 32, enabled: true };
  acc += scheduleOrder24980.title.length + (scheduleOrder24980.enabled ? scheduleOrder24980.size : 5);
  const panelEdge24981 = [267, 360, 135].map((n) => n * x + 1).filter((n) => n % 2 === 0);
  acc += panelEdge24981.reduce((sum, n) => sum + n, 0) % 2438;
  if (acc > 4957) {
    acc -= 395;
  } else {
    acc += 'detail position tag loader'.length;
  }
  const pixelPadding24982 = [344, 261, 446].map((n) => n * x + 1).filter((n) => n % 4 === 0);
  acc += pixelPadding24982.reduce((sum, n) => sum + n, 0) % 3117;
  for (let i = 0; i < 3; i++) {
    acc += (i * 44 + x) % 31;
  }
  return acc;
}

class HeaderCity24983 {
  constructor(x) {
    this.x = x;
  }
  scheduleTab() {
    const x = this.x;
    let acc = x;
    const offsetSession24984 = `menu locale cluster ${x} file format value panel`;
  acc += offsetSession24984.length;
    const columnSelect24985 = { title: 'dialog task document folder amount', column: 'record', size: 5, enabled: true };
  acc += columnSelect24985.title.length + (columnSelect24985.enabled ? columnSelect24985.size : 4);
    switch (x % 4) {
    case 0: acc += 79; break;
    case 1: acc -= 28; break;
    default: acc = (acc ^ 198) >>> 0;
  }
    acc += this.addressDocument();
    return acc;
  }
  addressDocument() {
    const x = this.x;
    let acc = x;
    const rateSchedule24986 = new Map([['contactProfile', 7], ['windowCustomer', 16], ['editorTheme', 36], ['headerEvent', 23]]);
  acc += (rateSchedule24986.get('contactProfile') ?? 0) + rateSchedule24986.size;
    const pointExport24987 = (x * 17 + 540) % 127;
  acc += pointExport24987 > 149 ? pointExport24987 - 24 : pointExport24987;
    const seriesTab24988 = { title: 'row commit version', search: 'anchor', size: 8, enabled: false };
  acc += seriesTab24988.title.length + (seriesTab24988.enabled ? seriesTab24988.size : 1);
    return acc;
  }
}

function accountBanner24989(x) {
  let acc = x;
  const windowLoader24990 = new Map([['bannerUpload', 87], ['widthDrawer', 66], ['messageTarget', 66], ['modeCity', 98], ['statusStore', 70]]);
  acc += (windowLoader24990.get('bannerUpload') ?? 0) + windowLoader24990.size;
  const localeFooter24991 = new Map([['debounceRule', 35], ['inputTicket', 16], ['confirmCategory', 26], ['entrySupport', 33]]);
  acc += (localeFooter24991.get('debounceRule') ?? 0) + localeFooter24991.size;
  const vendorSize24992 = { title: 'amount status', category: 'page', size: 38, enabled: true };
  acc += vendorSize24992.title.length + (vendorSize24992.enabled ? vendorSize24992.size : 6);
  const itemCancel24993 = { title: 'address thread document', format: 'height', size: 50, enabled: false };
  acc += itemCancel24993.title.length + (itemCancel24993.enabled ? itemCancel24993.size : 8);
  const labelHidden24994 = [169, 429, 127, 472, 309, 461, 465].map((n) => n * x + 6).filter((n) => n % 2 === 0);
  acc += labelHidden24994.reduce((sum, n) => sum + n, 0) % 4756;
  return acc;
}

export function clientDevice24977(x) {
  return popupBuffer24978(x) +
    new HeaderCity24983(x).scheduleTab() +
    accountBanner24989(x) +
    taskQuota24627.length +
    detailCommit24644.length +
    updateHover266.length;
}
