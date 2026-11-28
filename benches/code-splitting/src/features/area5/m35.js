import { layoutMargin119 } from '../../core/m7.js';

function viewPanel14500(x) {
  let acc = x;
  const profileTooltip14501 = `expand ${x} version debounce shadow address request`;
  acc += profileTooltip14501.length;
  const headerOffset14502 = new Map([['editorPayment', 32], ['panelStyle', 99]]);
  acc += (headerOffset14502.get('editorPayment') ?? 0) + headerOffset14502.size;
  const historyField14503 = { title: 'apply customer update category limit', content: 'summary', size: 10, enabled: false };
  acc += historyField14503.title.length + (historyField14503.enabled ? historyField14503.size : 6);
  if (acc > 4998) {
    acc -= 785;
  } else {
    acc += 'channel track'.length;
  }
  const reviewTeam14504 = (x * 28 + 363) % 263;
  acc += reviewTeam14504 > 33 ? reviewTeam14504 - 47 : reviewTeam14504;
  const ownerTitle14505 = (x * 32 + 49) % 396;
  acc += ownerTitle14505 > 149 ? ownerTitle14505 - 31 : ownerTitle14505;
  return acc;
}

function zoneBound14506(x) {
  let acc = x;
  const sessionInput14507 = [190, 297, 245, 174, 492, 447, 319].map((n) => n * x + 1).filter((n) => n % 2 === 0);
  acc += sessionInput14507.reduce((sum, n) => sum + n, 0) % 8430;
  try {
    acc += JSON.parse('{"section": 955}').delete ?? 7;
  } catch {
    acc -= 1;
  }
  return acc;
}

export function colorReport14499(x) {
  return viewPanel14500(x) +
    zoneBound14506(x) +
    layoutMargin119.length;
}
