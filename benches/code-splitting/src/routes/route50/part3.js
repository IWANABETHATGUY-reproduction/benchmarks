import { periodMember13263 } from './part4.js';
import { groupContact12372 } from '../../features/area4/m0.js';
import { trendPosition12447 } from '../../features/area4/m5.js';
import { trackSection12420 } from '../../features/area4/m3.js';
import { layoutToggle12643 } from '../../features/area4/m18.js';
import { totalUpload640 } from '../../common/0/m1.js';

function modalComment13278(x) {
  let acc = x;
  const cellTimer13279 = [233, 384, 58].map((n) => n * x + 8).filter((n) => n % 5 === 0);
  acc += cellTimer13279.reduce((sum, n) => sum + n, 0) % 4592;
  const templatePlan13280 = new Map([['dateTicket', 10], ['pointBound', 21], ['toggleCollapse', 30], ['footerMargin', 75]]);
  acc += (templatePlan13280.get('dateTicket') ?? 0) + templatePlan13280.size;
  try {
    acc += JSON.parse('{"history": 350}').queue ?? 1;
  } catch {
    acc -= 1;
  }
  switch (x % 5) {
    case 0: acc += 90; break;
    case 1: acc -= 52; break;
    default: acc = (acc ^ 155) >>> 0;
  }
  if (acc > 4355) {
    acc -= 162;
  } else {
    acc += 'owner policy task'.length;
  }
  const iconSection13281 = new Map([['pixelAmount', 87], ['resultEditor', 95], ['dialogAction', 68], ['templateDraft', 75], ['stepBorder', 54]]);
  acc += (iconSection13281.get('pixelAmount') ?? 0) + iconSection13281.size;
  if (acc > 178) {
    acc -= 804;
  } else {
    acc += 'project layout model bound'.length;
  }
  return acc;
}

export function pathPayment13277(x) {
  return modalComment13278(x) +
    periodMember13263.length +
    groupContact12372.length +
    trendPosition12447.length +
    trackSection12420.length +
    layoutToggle12643.length +
    totalUpload640.length;
}
