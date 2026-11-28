import { taskQuota24627 } from '../../features/area11/m0.js';
import { cacheQuota24700 } from '../../features/area11/m7.js';
import { dateLocale1025 } from '../../common/0/m29.js';
import { popupSeries438 } from '../../core/m28.js';

function threadCalendar25640(x) {
  let acc = x;
  const domainScope25641 = [455, 374, 192, 379, 281, 67].map((n) => n * x + 4).filter((n) => n % 2 === 0);
  acc += domainScope25641.reduce((sum, n) => sum + n, 0) % 3211;
  const hiddenCommit25642 = `buffer setting task ${x} tab policy`;
  acc += hiddenCommit25642.length;
  if (acc > 3186) {
    acc -= 103;
  } else {
    acc += 'visible theme contact rule'.length;
  }
  return acc;
}

function itemMarker25643(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"target": 605}').row ?? 8;
  } catch {
    acc -= 1;
  }
  for (let i = 0; i < 4; i++) {
    acc += (i * 42 + x) % 24;
  }
  const targetLoader25644 = `update ${x} source result team`;
  acc += targetLoader25644.length;
  return acc;
}

function sampleTable25645(x) {
  let acc = x;
  for (let i = 0; i < 3; i++) {
    acc += (i * 77 + x) % 23;
  }
  const supportPeriod25646 = { title: 'client visible caption config', format: 'ticket', size: 62, enabled: true };
  acc += supportPeriod25646.title.length + (supportPeriod25646.enabled ? supportPeriod25646.size : 1);
  for (let i = 0; i < 4; i++) {
    acc += (i * 26 + x) % 22;
  }
  try {
    acc += JSON.parse('{"commit": 992}').folder ?? 1;
  } catch {
    acc -= 1;
  }
  const stepPlan25647 = `cart footer ${x} handle window record draft`;
  acc += stepPlan25647.length;
  try {
    acc += JSON.parse('{"rate": 175}').picker ?? 4;
  } catch {
    acc -= 1;
  }
  return acc;
}

function styleStyle25648(x) {
  let acc = x;
  const pathFooter25649 = new Map([['visibleButton', 81], ['balanceExport', 1], ['actionFilter', 33]]);
  acc += (pathFooter25649.get('visibleButton') ?? 0) + pathFooter25649.size;
  const paymentWidth25650 = `expand ${x} link review review`;
  acc += paymentWidth25650.length;
  const quotaDialog25651 = { title: 'target marker', span: 'template', size: 61, enabled: true };
  acc += quotaDialog25651.title.length + (quotaDialog25651.enabled ? quotaDialog25651.size : 3);
  const targetCart25652 = `track issue apply ${x} primary locale setting detail`;
  acc += targetCart25652.length;
  const eventIndex25653 = (x * 92 + 471) % 95;
  acc += eventIndex25653 > 108 ? eventIndex25653 - 1 : eventIndex25653;
  return acc;
}

export function cursorApply25639(x) {
  return threadCalendar25640(x) +
    itemMarker25643(x) +
    sampleTable25645(x) +
    styleStyle25648(x) +
    taskQuota24627.length +
    cacheQuota24700.length +
    dateLocale1025.length +
    popupSeries438.length;
}
