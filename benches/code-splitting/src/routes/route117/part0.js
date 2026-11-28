import { orderBlock22605 } from './part1.js';
import { policyCard21313 } from '../../features/area9/m5.js';
import { domainBadge21248 } from '../../features/area9/m0.js';
import { modalDialog21563 } from '../../features/area9/m20.js';
import { categoryHeight21263 } from '../../features/area9/m1.js';
import { totalUpload640 } from '../../common/0/m1.js';
import { spanFooter187 } from '../../core/m12.js';

function closeItem22614(x) {
  let acc = x;
  const childContact22615 = `row record cart style route ${x} series banner section cell thread`;
  acc += childContact22615.length;
  const exportTotal22616 = { title: 'display folder email period branch edge', report: 'label', size: 50, enabled: true };
  acc += exportTotal22616.title.length + (exportTotal22616.enabled ? exportTotal22616.size : 3);
  const pageRule22617 = new Map([['hiddenButton', 64], ['memberCity', 20], ['cityConfig', 68], ['errorFocus', 8]]);
  acc += (pageRule22617.get('hiddenButton') ?? 0) + pageRule22617.size;
  const calendarInvoice22618 = [377, 330, 493].map((n) => n * x + 3).filter((n) => n % 3 === 0);
  acc += calendarInvoice22618.reduce((sum, n) => sum + n, 0) % 2916;
  return acc;
}

function collapseHidden22619(x) {
  let acc = x;
  if (acc > 1788) {
    acc -= 856;
  } else {
    acc += 'header'.length;
  }
  try {
    acc += JSON.parse('{"draft": 989}').stream ?? 4;
  } catch {
    acc -= 1;
  }
  const amountCache22620 = { title: 'team quota', anchor: 'series', size: 59, enabled: true };
  acc += amountCache22620.title.length + (amountCache22620.enabled ? amountCache22620.size : 3);
  const mediaData22621 = { title: 'collapse param entry', header: 'route', size: 14, enabled: true };
  acc += mediaData22621.title.length + (mediaData22621.enabled ? mediaData22621.size : 6);
  switch (x % 4) {
    case 0: acc += 8; break;
    case 1: acc -= 80; break;
    default: acc = (acc ^ 222) >>> 0;
  }
  return acc;
}

function toggleCancel22622(x) {
  let acc = x;
  const policyShift22623 = [487, 131, 137, 155, 224, 9, 462].map((n) => n * x + 1).filter((n) => n % 3 === 0);
  acc += policyShift22623.reduce((sum, n) => sum + n, 0) % 8414;
  return acc;
}

export function planEvent22613(x) {
  return closeItem22614(x) +
    collapseHidden22619(x) +
    toggleCancel22622(x) +
    orderBlock22605.length +
    policyCard21313.length +
    domainBadge21248.length +
    modalDialog21563.length +
    categoryHeight21263.length +
    totalUpload640.length +
    spanFooter187.length;
}
