import { customerFilter27552 } from './part0.js';
import { eventLookup291 } from '../../core/m17.js';
import { clientSize405 } from '../../core/m24.js';

function dateInvoice27563(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"session": 152}').folder ?? 3;
  } catch {
    acc -= 1;
  }
  for (let i = 0; i < 3; i++) {
    acc += (i * 26 + x) % 30;
  }
  const menuChild27564 = new Map([['tooltipDrawer', 76], ['monthCalendar', 2], ['domainParam', 89], ['cursorMedia', 28], ['pickerOffset', 16]]);
  acc += (menuChild27564.get('tooltipDrawer') ?? 0) + menuChild27564.size;
  return acc;
}

function deltaCluster27565(x) {
  let acc = x;
  const pageParent27566 = [222, 260, 442, 287, 320, 412].map((n) => n * x + 4).filter((n) => n % 4 === 0);
  acc += pageParent27566.reduce((sum, n) => sum + n, 0) % 3787;
  try {
    acc += JSON.parse('{"window": 816}').period ?? 8;
  } catch {
    acc -= 1;
  }
  try {
    acc += JSON.parse('{"editor": 337}').region ?? 1;
  } catch {
    acc -= 1;
  }
  try {
    acc += JSON.parse('{"comment": 110}').client ?? 4;
  } catch {
    acc -= 1;
  }
  return acc;
}

export function fieldContent27562(x) {
  return dateInvoice27563(x) +
    deltaCluster27565(x) +
    customerFilter27552.length +
    eventLookup291.length +
    clientSize405.length;
}

export default async function render(x) {
  const widget = await import('../../widgets/widget2/index.js');
  return fieldContent27562(x) + widget.default(x);
}
