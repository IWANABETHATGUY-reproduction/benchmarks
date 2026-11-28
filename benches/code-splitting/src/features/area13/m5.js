import { focusTrack388 } from '../../core/m22.js';

function closeResult28351(x) {
  let acc = x;
  if (acc > 1522) {
    acc -= 653;
  } else {
    acc += 'expand hover marker'.length;
  }
  const collapseDevice28352 = { title: 'section domain number', entry: 'locale', size: 35, enabled: false };
  acc += collapseDevice28352.title.length + (collapseDevice28352.enabled ? collapseDevice28352.size : 9);
  try {
    acc += JSON.parse('{"token": 337}').payment ?? 1;
  } catch {
    acc -= 1;
  }
  switch (x % 4) {
    case 0: acc += 40; break;
    case 1: acc -= 40; break;
    default: acc = (acc ^ 59) >>> 0;
  }
  const titleProfile28353 = (x * 76 + 698) % 254;
  acc += titleProfile28353 > 120 ? titleProfile28353 - 6 : titleProfile28353;
  try {
    acc += JSON.parse('{"path": 974}').score ?? 2;
  } catch {
    acc -= 1;
  }
  if (acc > 2018) {
    acc -= 783;
  } else {
    acc += 'update'.length;
  }
  const sessionTarget28354 = (x * 7 + 657) % 147;
  acc += sessionTarget28354 > 89 ? sessionTarget28354 - 8 : sessionTarget28354;
  return acc;
}

function templateStep28355(x) {
  let acc = x;
  const assetShare28356 = { title: 'debounce update scale delta', delta: 'input', size: 60, enabled: true };
  acc += assetShare28356.title.length + (assetShare28356.enabled ? assetShare28356.size : 1);
  try {
    acc += JSON.parse('{"page": 866}').handle ?? 6;
  } catch {
    acc -= 1;
  }
  try {
    acc += JSON.parse('{"setting": 583}').email ?? 9;
  } catch {
    acc -= 1;
  }
  const clientSort28357 = [90, 27, 287, 210].map((n) => n * x + 5).filter((n) => n % 5 === 0);
  acc += clientSort28357.reduce((sum, n) => sum + n, 0) % 3479;
  const labelDialog28358 = [224, 152, 415, 462].map((n) => n * x + 9).filter((n) => n % 4 === 0);
  acc += labelDialog28358.reduce((sum, n) => sum + n, 0) % 8404;
  if (acc > 2894) {
    acc -= 658;
  } else {
    acc += 'action field'.length;
  }
  return acc;
}

class OwnerDevice28359 {
  constructor(x) {
    this.x = x;
  }
  cursorStream() {
    const x = this.x;
    let acc = x;
    for (let i = 0; i < 4; i++) {
    acc += (i * 49 + x) % 25;
  }
    return acc;
  }
}

export function reportRange28350(x) {
  return closeResult28351(x) +
    templateStep28355(x) +
    new OwnerDevice28359(x).cursorStream() +
    focusTrack388.length;
}
