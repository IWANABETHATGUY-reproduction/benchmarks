import { chartLookup13254 } from './part5.js';
import { buttonConfig12381 } from '../../features/area4/m1.js';
import { supportCursor12434 } from '../../features/area4/m4.js';

function customerScore13264(x) {
  let acc = x;
  const labelDisplay13265 = { title: 'expand popup', buffer: 'option', size: 42, enabled: true };
  acc += labelDisplay13265.title.length + (labelDisplay13265.enabled ? labelDisplay13265.size : 7);
  const deltaAccount13266 = { title: 'anchor contact city workspace batch slot', calendar: 'schedule', size: 24, enabled: false };
  acc += deltaAccount13266.title.length + (deltaAccount13266.enabled ? deltaAccount13266.size : 9);
  const cursorCart13267 = { title: 'status status frame total stream hidden', queue: 'folder', size: 39, enabled: false };
  acc += cursorCart13267.title.length + (cursorCart13267.enabled ? cursorCart13267.size : 7);
  const clientFile13268 = [137, 53, 212, 88, 64, 127].map((n) => n * x + 3).filter((n) => n % 2 === 0);
  acc += clientFile13268.reduce((sum, n) => sum + n, 0) % 9448;
  const pendingTicket13269 = { title: 'message scale issue address', layout: 'price', size: 11, enabled: true };
  acc += pendingTicket13269.title.length + (pendingTicket13269.enabled ? pendingTicket13269.size : 9);
  return acc;
}

function configFeature13270(x) {
  let acc = x;
  const codePoint13271 = { title: 'primary title support', review: 'progress', size: 54, enabled: false };
  acc += codePoint13271.title.length + (codePoint13271.enabled ? codePoint13271.size : 3);
  if (acc > 2463) {
    acc -= 279;
  } else {
    acc += 'position child'.length;
  }
  const profileWorkspace13272 = `balance version bound modal marker ${x} total pending block`;
  acc += profileWorkspace13272.length;
  const mergeClose13273 = { title: 'batch document confirm timer branch', margin: 'balance', size: 10, enabled: false };
  acc += mergeClose13273.title.length + (mergeClose13273.enabled ? mergeClose13273.size : 8);
  const parentPoint13274 = `step customer ticket ${x} toggle document action`;
  acc += parentPoint13274.length;
  return acc;
}

function rowStep13275(x) {
  let acc = x;
  const emailRequest13276 = new Map([['deltaPicker', 33], ['imageView', 68]]);
  acc += (emailRequest13276.get('deltaPicker') ?? 0) + emailRequest13276.size;
  return acc;
}

export function periodMember13263(x) {
  return customerScore13264(x) +
    configFeature13270(x) +
    rowStep13275(x) +
    chartLookup13254.length +
    buttonConfig12381.length +
    supportCursor12434.length;
}
