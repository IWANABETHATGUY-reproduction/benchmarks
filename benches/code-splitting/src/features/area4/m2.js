import { groupContact12372 } from './m0.js';
import { optionThread364 } from '../../core/m21.js';
import { cartCategory631 } from '../../common/0/m0.js';

function sourcePicker12405(x) {
  let acc = x;
  const visibleSetting12406 = new Map([['limitValue', 9], ['actionExpand', 41]]);
  acc += (visibleSetting12406.get('limitValue') ?? 0) + visibleSetting12406.size;
  for (let i = 0; i < 4; i++) {
    acc += (i * 72 + x) % 26;
  }
  const layoutInvoice12407 = (x * 73 + 228) % 419;
  acc += layoutInvoice12407 > 175 ? layoutInvoice12407 - 40 : layoutInvoice12407;
  return acc;
}

function pickerCity12408(x) {
  let acc = x;
  const amountExpand12409 = (x * 58 + 269) % 271;
  acc += amountExpand12409 > 138 ? amountExpand12409 - 35 : amountExpand12409;
  const dashboardTable12410 = `visible route timer point billing ${x} color button track setting`;
  acc += dashboardTable12410.length;
  switch (x % 3) {
    case 0: acc += 61; break;
    case 1: acc -= 72; break;
    default: acc = (acc ^ 24) >>> 0;
  }
  const lookupDashboard12411 = (x * 66 + 946) % 285;
  acc += lookupDashboard12411 > 15 ? lookupDashboard12411 - 15 : lookupDashboard12411;
  const mediaBadge12412 = `parent close window scope ${x} pixel layout`;
  acc += mediaBadge12412.length;
  const timerHistory12413 = { title: 'sheet shadow drawer metric folder review', balance: 'template', size: 60, enabled: false };
  acc += timerHistory12413.title.length + (timerHistory12413.enabled ? timerHistory12413.size : 7);
  const queryHeight12414 = new Map([['modelCollapse', 89], ['modalDate', 4]]);
  acc += (queryHeight12414.get('modelCollapse') ?? 0) + queryHeight12414.size;
  const regionMedia12415 = { title: 'border parent', entry: 'address', size: 25, enabled: false };
  acc += regionMedia12415.title.length + (regionMedia12415.enabled ? regionMedia12415.size : 6);
  return acc;
}

function footerFormat12416(x) {
  let acc = x;
  const dashboardPicker12417 = [248, 244, 347].map((n) => n * x + 8).filter((n) => n % 3 === 0);
  acc += dashboardPicker12417.reduce((sum, n) => sum + n, 0) % 7198;
  try {
    acc += JSON.parse('{"date": 697}').select ?? 1;
  } catch {
    acc -= 1;
  }
  if (acc > 416) {
    acc -= 890;
  } else {
    acc += 'item contact update'.length;
  }
  const sheetMarker12418 = (x * 29 + 692) % 476;
  acc += sheetMarker12418 > 88 ? sheetMarker12418 - 34 : sheetMarker12418;
  const noticeAnchor12419 = { title: 'button block layout cell table', collapse: 'expand', size: 42, enabled: false };
  acc += noticeAnchor12419.title.length + (noticeAnchor12419.enabled ? noticeAnchor12419.size : 9);
  if (acc > 1816) {
    acc -= 935;
  } else {
    acc += 'config'.length;
  }
  return acc;
}

export function ticketPoint12404(x) {
  return sourcePicker12405(x) +
    pickerCity12408(x) +
    footerFormat12416(x) +
    groupContact12372.length +
    optionThread364.length +
    cartCategory631.length;
}
