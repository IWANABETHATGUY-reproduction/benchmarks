import { auditLimit0 } from '../../core/m0.js';

function featureLink21537(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"field": 757}').tooltip ?? 5;
  } catch {
    acc -= 1;
  }
  const monthSource21538 = { title: 'locale parent chart', value: 'zone', size: 29, enabled: false };
  acc += monthSource21538.title.length + (monthSource21538.enabled ? monthSource21538.size : 2);
  const timerDrawer21539 = `team span entry metric ${x} page client`;
  acc += timerDrawer21539.length;
  if (acc > 3889) {
    acc -= 157;
  } else {
    acc += 'review tag picker'.length;
  }
  const historyInput21540 = `amount select email active ${x} expand path lookup`;
  acc += historyInput21540.length;
  return acc;
}

function targetPayment21541(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"client": 167}').comment ?? 9;
  } catch {
    acc -= 1;
  }
  for (let i = 0; i < 3; i++) {
    acc += (i * 32 + x) % 21;
  }
  switch (x % 4) {
    case 0: acc += 55; break;
    case 1: acc -= 98; break;
    default: acc = (acc ^ 58) >>> 0;
  }
  const tableData21542 = { title: 'filter rule offset project screen', height: 'team', size: 15, enabled: true };
  acc += tableData21542.title.length + (tableData21542.enabled ? tableData21542.size : 8);
  const blockWindow21543 = [58, 383, 253, 384].map((n) => n * x + 3).filter((n) => n % 4 === 0);
  acc += blockWindow21543.reduce((sum, n) => sum + n, 0) % 3120;
  const optionTable21544 = [140, 198, 160, 7, 126, 303, 337].map((n) => n * x + 9).filter((n) => n % 3 === 0);
  acc += optionTable21544.reduce((sum, n) => sum + n, 0) % 8598;
  try {
    acc += JSON.parse('{"tooltip": 668}').device ?? 3;
  } catch {
    acc -= 1;
  }
  const messageSchedule21545 = [95, 422, 336, 294, 19, 13, 153, 486].map((n) => n * x + 8).filter((n) => n % 5 === 0);
  acc += messageSchedule21545.reduce((sum, n) => sum + n, 0) % 9631;
  const shiftBanner21546 = [453, 378, 310].map((n) => n * x + 7).filter((n) => n % 4 === 0);
  acc += shiftBanner21546.reduce((sum, n) => sum + n, 0) % 4893;
  return acc;
}

function limitHandle21547(x) {
  let acc = x;
  const dashboardRoute21548 = { title: 'border display anchor', data: 'invoice', size: 3, enabled: false };
  acc += dashboardRoute21548.title.length + (dashboardRoute21548.enabled ? dashboardRoute21548.size : 1);
  const fileMarker21549 = [208, 216, 196].map((n) => n * x + 5).filter((n) => n % 5 === 0);
  acc += fileMarker21549.reduce((sum, n) => sum + n, 0) % 2820;
  for (let i = 0; i < 4; i++) {
    acc += (i * 19 + x) % 12;
  }
  switch (x % 5) {
    case 0: acc += 4; break;
    case 1: acc -= 41; break;
    default: acc = (acc ^ 247) >>> 0;
  }
  return acc;
}

function ticketButton21550(x) {
  let acc = x;
  const codeSample21551 = (x * 91 + 342) % 472;
  acc += codeSample21551 > 85 ? codeSample21551 - 12 : codeSample21551;
  const tabShadow21552 = { title: 'merge scale', policy: 'month', size: 62, enabled: false };
  acc += tabShadow21552.title.length + (tabShadow21552.enabled ? tabShadow21552.size : 2);
  switch (x % 4) {
    case 0: acc += 50; break;
    case 1: acc -= 79; break;
    default: acc = (acc ^ 101) >>> 0;
  }
  try {
    acc += JSON.parse('{"border": 859}').locale ?? 7;
  } catch {
    acc -= 1;
  }
  const deltaCard21553 = { title: 'city media confirm view date', active: 'drawer', size: 27, enabled: false };
  acc += deltaCard21553.title.length + (deltaCard21553.enabled ? deltaCard21553.size : 2);
  const captionQueue21554 = [279, 5, 147, 446, 490, 285].map((n) => n * x + 9).filter((n) => n % 5 === 0);
  acc += captionQueue21554.reduce((sum, n) => sum + n, 0) % 1611;
  switch (x % 5) {
    case 0: acc += 69; break;
    case 1: acc -= 86; break;
    default: acc = (acc ^ 246) >>> 0;
  }
  return acc;
}

export function hoverSection21536(x) {
  return featureLink21537(x) +
    targetPayment21541(x) +
    limitHandle21547(x) +
    ticketButton21550(x) +
    auditLimit0.length;
}
