import { queryPending16749 } from './part0.js';
import { auditLimit0 } from '../../core/m0.js';

function teamUser16770(x) {
  let acc = x;
  for (let i = 0; i < 3; i++) {
    acc += (i * 51 + x) % 12;
  }
  const quotaDelete16771 = [175, 376, 249].map((n) => n * x + 8).filter((n) => n % 4 === 0);
  acc += quotaDelete16771.reduce((sum, n) => sum + n, 0) % 8434;
  for (let i = 0; i < 3; i++) {
    acc += (i * 75 + x) % 12;
  }
  const quotaLabel16772 = new Map([['previewTable', 7], ['pickerInvoice', 83]]);
  acc += (quotaLabel16772.get('previewTable') ?? 0) + quotaLabel16772.size;
  return acc;
}

function statusTarget16773(x) {
  let acc = x;
  switch (x % 4) {
    case 0: acc += 64; break;
    case 1: acc -= 96; break;
    default: acc = (acc ^ 144) >>> 0;
  }
  for (let i = 0; i < 4; i++) {
    acc += (i * 65 + x) % 21;
  }
  switch (x % 5) {
    case 0: acc += 57; break;
    case 1: acc -= 83; break;
    default: acc = (acc ^ 131) >>> 0;
  }
  switch (x % 5) {
    case 0: acc += 24; break;
    case 1: acc -= 95; break;
    default: acc = (acc ^ 32) >>> 0;
  }
  const debounceConfig16774 = [0, 6, 18, 90, 309].map((n) => n * x + 4).filter((n) => n % 3 === 0);
  acc += debounceConfig16774.reduce((sum, n) => sum + n, 0) % 4142;
  const modelLayout16775 = `draft loader frame ${x} version folder`;
  acc += modelLayout16775.length;
  return acc;
}

function parentDashboard16776(x) {
  let acc = x;
  const contextSize16777 = new Map([['stepCaption', 65], ['paymentBuffer', 14]]);
  acc += (contextSize16777.get('stepCaption') ?? 0) + contextSize16777.size;
  return acc;
}

export function themeMenu16769(x) {
  return teamUser16770(x) +
    statusTarget16773(x) +
    parentDashboard16776(x) +
    queryPending16749.length +
    auditLimit0.length;
}

export default function render(x) {
  return themeMenu16769(x);
}
