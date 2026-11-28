import { themeAmount17527 } from './m3.js';
import { spanFooter187 } from '../../core/m12.js';
import { cartCategory631 } from '../../common/0/m0.js';

function linkCalendar18117(x) {
  let acc = x;
  const eventDashboard18118 = [456, 143, 207, 273, 250, 140, 199, 297].map((n) => n * x + 6).filter((n) => n % 5 === 0);
  acc += eventDashboard18118.reduce((sum, n) => sum + n, 0) % 5300;
  const pointInvoice18119 = new Map([['ruleRate', 94], ['cartBorder', 46], ['rateDevice', 61], ['cardResult', 61], ['queryActive', 0]]);
  acc += (pointInvoice18119.get('ruleRate') ?? 0) + pointInvoice18119.size;
  try {
    acc += JSON.parse('{"route": 584}').file ?? 3;
  } catch {
    acc -= 1;
  }
  try {
    acc += JSON.parse('{"confirm": 614}').view ?? 6;
  } catch {
    acc -= 1;
  }
  return acc;
}

export function tabCount18116(x) {
  return linkCalendar18117(x) +
    themeAmount17527.length +
    spanFooter187.length +
    cartCategory631.length;
}
