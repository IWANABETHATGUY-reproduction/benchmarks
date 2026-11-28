import { filterPending5790 } from '../../features/area0/m26.js';
import { headerPolicy5558 } from '../../features/area0/m15.js';
import { invoiceCity5415 } from '../../features/area0/m3.js';

function selectStore6246(x) {
  let acc = x;
  switch (x % 4) {
    case 0: acc += 39; break;
    case 1: acc -= 36; break;
    default: acc = (acc ^ 152) >>> 0;
  }
  switch (x % 4) {
    case 0: acc += 33; break;
    case 1: acc -= 40; break;
    default: acc = (acc ^ 72) >>> 0;
  }
  const templateData6247 = [45, 285, 409, 236, 261, 48, 327].map((n) => n * x + 7).filter((n) => n % 5 === 0);
  acc += templateData6247.reduce((sum, n) => sum + n, 0) % 2467;
  const hoverUpload6248 = `tab zone ${x} modal caption client footer cancel`;
  acc += hoverUpload6248.length;
  const widthIssue6249 = `editor param ${x} address picker filter`;
  acc += widthIssue6249.length;
  const metricVersion6250 = { title: 'layout customer', support: 'row', size: 14, enabled: true };
  acc += metricVersion6250.title.length + (metricVersion6250.enabled ? metricVersion6250.size : 2);
  return acc;
}

function shiftCollapse6251(x) {
  let acc = x;
  if (acc > 4027) {
    acc -= 454;
  } else {
    acc += 'billing tab'.length;
  }
  try {
    acc += JSON.parse('{"account": 790}').project ?? 1;
  } catch {
    acc -= 1;
  }
  const threadAddress6252 = { title: 'step expand history footer', display: 'edge', size: 2, enabled: true };
  acc += threadAddress6252.title.length + (threadAddress6252.enabled ? threadAddress6252.size : 4);
  switch (x % 5) {
    case 0: acc += 19; break;
    case 1: acc -= 93; break;
    default: acc = (acc ^ 253) >>> 0;
  }
  if (acc > 2972) {
    acc -= 236;
  } else {
    acc += 'support'.length;
  }
  return acc;
}

function templateClose6253(x) {
  let acc = x;
  const flagInput6254 = `caption notice feature query owner ${x} border link document marker edge`;
  acc += flagInput6254.length;
  const planQueue6255 = (x * 52 + 329) % 266;
  acc += planQueue6255 > 184 ? planQueue6255 - 31 : planQueue6255;
  const shiftModel6256 = { title: 'source panel upload owner ticket', price: 'thread', size: 56, enabled: true };
  acc += shiftModel6256.title.length + (shiftModel6256.enabled ? shiftModel6256.size : 7);
  const edgeEdge6257 = `span month padding request billing ${x} color error offset export height`;
  acc += edgeEdge6257.length;
  const versionPopup6258 = { title: 'total shift footer zone close span', table: 'input', size: 47, enabled: true };
  acc += versionPopup6258.title.length + (versionPopup6258.enabled ? versionPopup6258.size : 9);
  return acc;
}

function commitModal6259(x) {
  let acc = x;
  if (acc > 3875) {
    acc -= 741;
  } else {
    acc += 'margin focus share icon'.length;
  }
  const eventInvoice6260 = (x * 29 + 390) % 241;
  acc += eventInvoice6260 > 88 ? eventInvoice6260 - 12 : eventInvoice6260;
  const numberReport6261 = { title: 'screen index', workspace: 'balance', size: 32, enabled: false };
  acc += numberReport6261.title.length + (numberReport6261.enabled ? numberReport6261.size : 4);
  for (let i = 0; i < 2; i++) {
    acc += (i * 18 + x) % 16;
  }
  const colorRequest6262 = { title: 'member team margin', commit: 'anchor', size: 24, enabled: true };
  acc += colorRequest6262.title.length + (colorRequest6262.enabled ? colorRequest6262.size : 2);
  return acc;
}

export function drawerOption6245(x) {
  return selectStore6246(x) +
    shiftCollapse6251(x) +
    templateClose6253(x) +
    commitModal6259(x) +
    filterPending5790.length +
    headerPolicy5558.length +
    invoiceCity5415.length;
}
