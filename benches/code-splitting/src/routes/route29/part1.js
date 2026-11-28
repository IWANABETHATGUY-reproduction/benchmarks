import { displayBound8902 } from '../../features/area2/m1.js';
import { queryPeriod9363 } from '../../features/area2/m20.js';
import { tagStore8868 } from '../../features/area2/m0.js';
import { balanceError9128 } from '../../features/area2/m9.js';

function sourceHeader10159(x) {
  let acc = x;
  switch (x % 3) {
    case 0: acc += 56; break;
    case 1: acc -= 70; break;
    default: acc = (acc ^ 14) >>> 0;
  }
  const tooltipIssue10160 = { title: 'badge role page shadow schedule flag', task: 'channel', size: 48, enabled: false };
  acc += tooltipIssue10160.title.length + (tooltipIssue10160.enabled ? tooltipIssue10160.size : 5);
  const customerDraft10161 = { title: 'color color cluster frame', hidden: 'child', size: 58, enabled: true };
  acc += customerDraft10161.title.length + (customerDraft10161.enabled ? customerDraft10161.size : 2);
  return acc;
}

function formatLimit10162(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"debounce": 808}').draft ?? 2;
  } catch {
    acc -= 1;
  }
  try {
    acc += JSON.parse('{"source": 871}').export ?? 7;
  } catch {
    acc -= 1;
  }
  for (let i = 0; i < 3; i++) {
    acc += (i * 63 + x) % 22;
  }
  const trendEditor10163 = `address route ${x} cell trend setting payment`;
  acc += trendEditor10163.length;
  if (acc > 3791) {
    acc -= 157;
  } else {
    acc += 'label check'.length;
  }
  try {
    acc += JSON.parse('{"preview": 783}').theme ?? 7;
  } catch {
    acc -= 1;
  }
  return acc;
}

export function paymentSupport10158(x) {
  return sourceHeader10159(x) +
    formatLimit10162(x) +
    displayBound8902.length +
    queryPeriod9363.length +
    tagStore8868.length +
    balanceError9128.length;
}
