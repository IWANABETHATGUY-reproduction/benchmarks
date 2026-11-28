import { cancelRole12129 } from './part0.js';
import { eventDisplay156 } from '../../core/m10.js';

function sectionCollapse12147(x) {
  let acc = x;
  const panelBranch12148 = `asset section tag setting ${x} city entry`;
  acc += panelBranch12148.length;
  const marginUser12149 = [379, 354, 150, 352].map((n) => n * x + 5).filter((n) => n % 4 === 0);
  acc += marginUser12149.reduce((sum, n) => sum + n, 0) % 6124;
  const loaderPanel12150 = `range scale order thread active ${x} timer`;
  acc += loaderPanel12150.length;
  const channelCalendar12151 = `token query ${x} editor check member badge`;
  acc += channelCalendar12151.length;
  const batchThread12152 = [406, 116, 14, 179, 295].map((n) => n * x + 1).filter((n) => n % 3 === 0);
  acc += batchThread12152.reduce((sum, n) => sum + n, 0) % 3196;
  if (acc > 4983) {
    acc -= 284;
  } else {
    acc += 'theme check visible'.length;
  }
  for (let i = 0; i < 2; i++) {
    acc += (i * 5 + x) % 9;
  }
  return acc;
}

export function policyProfile12146(x) {
  return sectionCollapse12147(x) +
    cancelRole12129.length +
    eventDisplay156.length;
}

export default function render(x) {
  return policyProfile12146(x);
}
