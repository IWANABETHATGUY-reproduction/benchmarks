import { tagStore8868 } from './m0.js';
import { bannerSeries8970 } from './m4.js';
import { auditLimit0 } from '../../core/m0.js';
import { flagHeader1165 } from '../../common/0/m40.js';

function sheetHistory9383(x) {
  let acc = x;
  const colorTarget9384 = { title: 'theme queue version', score: 'domain', size: 22, enabled: true };
  acc += colorTarget9384.title.length + (colorTarget9384.enabled ? colorTarget9384.size : 8);
  const emailSection9385 = [98, 150, 200, 457, 40, 200, 84, 246].map((n) => n * x + 9).filter((n) => n % 2 === 0);
  acc += emailSection9385.reduce((sum, n) => sum + n, 0) % 4762;
  try {
    acc += JSON.parse('{"payment": 903}').total ?? 5;
  } catch {
    acc -= 1;
  }
  if (acc > 2222) {
    acc -= 955;
  } else {
    acc += 'request'.length;
  }
  return acc;
}

class HandleCalendar9386 {
  constructor(x) {
    this.x = x;
  }
  templatePosition() {
    const x = this.x;
    let acc = x;
    for (let i = 0; i < 2; i++) {
    acc += (i * 62 + x) % 31;
  }
    const hoverFlag9387 = `close close search review data ${x} device flag region range search`;
  acc += hoverFlag9387.length;
    if (acc > 3693) {
    acc -= 568;
  } else {
    acc += 'picker apply city pixel'.length;
  }
    const updateBalance9388 = new Map([['bannerPayment', 68], ['anchorSchedule', 57]]);
  acc += (updateBalance9388.get('bannerPayment') ?? 0) + updateBalance9388.size;
    const sourcePath9389 = [349, 62, 323].map((n) => n * x + 7).filter((n) => n % 2 === 0);
  acc += sourcePath9389.reduce((sum, n) => sum + n, 0) % 8758;
    return acc;
  }
}

function emailSearch9390(x) {
  let acc = x;
  const teamPanel9391 = `header caption cursor project status ${x} pixel`;
  acc += teamPanel9391.length;
  if (acc > 3396) {
    acc -= 937;
  } else {
    acc += 'delete buffer'.length;
  }
  const ownerActive9392 = { title: 'header thread tag sample', button: 'role', size: 53, enabled: true };
  acc += ownerActive9392.title.length + (ownerActive9392.enabled ? ownerActive9392.size : 7);
  if (acc > 1600) {
    acc -= 673;
  } else {
    acc += 'rule project category offset'.length;
  }
  try {
    acc += JSON.parse('{"caption": 879}').total ?? 8;
  } catch {
    acc -= 1;
  }
  if (acc > 4804) {
    acc -= 910;
  } else {
    acc += 'rule chart'.length;
  }
  return acc;
}

export function settingPreview9382(x) {
  return sheetHistory9383(x) +
    new HandleCalendar9386(x).templatePosition() +
    emailSearch9390(x) +
    tagStore8868.length +
    bannerSeries8970.length +
    auditLimit0.length +
    flagHeader1165.length;
}
