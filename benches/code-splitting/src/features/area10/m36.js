import { auditAccount22811 } from './m0.js';
import { expandFeature24 } from '../../core/m2.js';
import { cartCategory631 } from '../../common/0/m0.js';

function calendarDashboard23404(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"route": 855}').owner ?? 7;
  } catch {
    acc -= 1;
  }
  const pixelInvoice23405 = `event tab task editor ${x} focus hover footer`;
  acc += pixelInvoice23405.length;
  const calendarDevice23406 = { title: 'zone draft notice content padding step', field: 'domain', size: 62, enabled: true };
  acc += calendarDevice23406.title.length + (calendarDevice23406.enabled ? calendarDevice23406.size : 2);
  const themeContact23407 = [135, 122, 458, 467, 430, 487].map((n) => n * x + 1).filter((n) => n % 4 === 0);
  acc += themeContact23407.reduce((sum, n) => sum + n, 0) % 7840;
  return acc;
}

function childCursor23408(x) {
  let acc = x;
  const summaryVersion23409 = [39, 23, 467].map((n) => n * x + 1).filter((n) => n % 3 === 0);
  acc += summaryVersion23409.reduce((sum, n) => sum + n, 0) % 370;
  const indexEditor23410 = { title: 'amount data focus payment entry pixel', user: 'view', size: 8, enabled: false };
  acc += indexEditor23410.title.length + (indexEditor23410.enabled ? indexEditor23410.size : 4);
  const draftStyle23411 = `handle address branch param focus ${x} display invoice color project number`;
  acc += draftStyle23411.length;
  return acc;
}

export function userStep23403(x) {
  return calendarDashboard23404(x) +
    childCursor23408(x) +
    auditAccount22811.length +
    expandFeature24.length +
    cartCategory631.length;
}
