import { applyToken20081 } from './part3.js';
import { optionStatus19139 } from '../../features/area8/m0.js';
import { emailClient19155 } from '../../features/area8/m1.js';
import { targetPayment19664 } from '../../features/area8/m29.js';
import { modelRole19524 } from '../../features/area8/m23.js';
import { settingPrimary728 } from '../../common/0/m10.js';

function priceOption20095(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"child": 879}').color ?? 4;
  } catch {
    acc -= 1;
  }
  const hoverHistory20096 = new Map([['groupLayout', 67], ['ticketExport', 89], ['calendarHeight', 14]]);
  acc += (hoverHistory20096.get('groupLayout') ?? 0) + hoverHistory20096.size;
  const popupOption20097 = new Map([['clientMargin', 18], ['domainAction', 94], ['limitAnchor', 59]]);
  acc += (popupOption20097.get('clientMargin') ?? 0) + popupOption20097.size;
  for (let i = 0; i < 2; i++) {
    acc += (i * 55 + x) % 18;
  }
  try {
    acc += JSON.parse('{"invoice": 848}').position ?? 1;
  } catch {
    acc -= 1;
  }
  switch (x % 4) {
    case 0: acc += 10; break;
    case 1: acc -= 72; break;
    default: acc = (acc ^ 13) >>> 0;
  }
  return acc;
}

function sortEvent20098(x) {
  let acc = x;
  const spanRate20099 = { title: 'period column check', customer: 'group', size: 26, enabled: true };
  acc += spanRate20099.title.length + (spanRate20099.enabled ? spanRate20099.size : 3);
  const debounceFrame20100 = [380, 160, 269, 238, 251, 123, 0].map((n) => n * x + 4).filter((n) => n % 3 === 0);
  acc += debounceFrame20100.reduce((sum, n) => sum + n, 0) % 1498;
  const edgeEmail20101 = `child amount action ${x} filter scale border`;
  acc += edgeEmail20101.length;
  return acc;
}

export function heightTarget20094(x) {
  return priceOption20095(x) +
    sortEvent20098(x) +
    applyToken20081.length +
    optionStatus19139.length +
    emailClient19155.length +
    targetPayment19664.length +
    modelRole19524.length +
    settingPrimary728.length;
}
