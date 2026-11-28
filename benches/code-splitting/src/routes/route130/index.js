import { mergeWidth24566 } from './part0.js';
import { sizeCell8 } from '../../core/m1.js';
import { auditLimit0 } from '../../core/m0.js';

function summarySummary24578(x) {
  let acc = x;
  const dataRecord24579 = [206, 455, 393, 267, 172, 378].map((n) => n * x + 6).filter((n) => n % 4 === 0);
  acc += dataRecord24579.reduce((sum, n) => sum + n, 0) % 8540;
  try {
    acc += JSON.parse('{"badge": 566}').height ?? 3;
  } catch {
    acc -= 1;
  }
  if (acc > 4293) {
    acc -= 466;
  } else {
    acc += 'layout focus'.length;
  }
  if (acc > 1491) {
    acc -= 877;
  } else {
    acc += 'path size ticket record'.length;
  }
  return acc;
}

function expandSession24580(x) {
  let acc = x;
  const teamPlan24581 = [352, 236, 186].map((n) => n * x + 2).filter((n) => n % 4 === 0);
  acc += teamPlan24581.reduce((sum, n) => sum + n, 0) % 2752;
  const targetFooter24582 = `detail active apply theme metric ${x} order context flag layout`;
  acc += targetFooter24582.length;
  for (let i = 0; i < 3; i++) {
    acc += (i * 64 + x) % 7;
  }
  return acc;
}

export function folderSummary24577(x) {
  return summarySummary24578(x) +
    expandSession24580(x) +
    mergeWidth24566.length +
    sizeCell8.length +
    auditLimit0.length;
}

export default function render(x) {
  return folderSummary24577(x);
}
