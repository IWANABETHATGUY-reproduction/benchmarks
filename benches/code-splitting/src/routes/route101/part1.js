import { ticketIndex20414 } from './part2.js';
import { codeCalendar19768 } from '../../features/area8/m38.js';
import { optionStatus19139 } from '../../features/area8/m0.js';

function documentTrend20422(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"setting": 713}').zone ?? 9;
  } catch {
    acc -= 1;
  }
  const billingNumber20423 = [454, 463, 300].map((n) => n * x + 6).filter((n) => n % 5 === 0);
  acc += billingNumber20423.reduce((sum, n) => sum + n, 0) % 6498;
  for (let i = 0; i < 4; i++) {
    acc += (i * 60 + x) % 24;
  }
  return acc;
}

function paramCount20424(x) {
  let acc = x;
  for (let i = 0; i < 4; i++) {
    acc += (i * 39 + x) % 15;
  }
  if (acc > 2603) {
    acc -= 996;
  } else {
    acc += 'slot'.length;
  }
  const hoverOwner20425 = { title: 'list span balance link asset shadow', link: 'project', size: 9, enabled: true };
  acc += hoverOwner20425.title.length + (hoverOwner20425.enabled ? hoverOwner20425.size : 4);
  return acc;
}

export function paymentError20421(x) {
  return documentTrend20422(x) +
    paramCount20424(x) +
    ticketIndex20414.length +
    codeCalendar19768.length +
    optionStatus19139.length;
}
