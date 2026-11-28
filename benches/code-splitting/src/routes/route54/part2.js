import { groupContact12372 } from '../../features/area4/m0.js';
import { taskSearch12851 } from '../../features/area4/m31.js';

function sessionPending13574(x) {
  let acc = x;
  switch (x % 4) {
    case 0: acc += 82; break;
    case 1: acc -= 53; break;
    default: acc = (acc ^ 94) >>> 0;
  }
  const calendarProfile13575 = [355, 62, 164, 179, 288].map((n) => n * x + 8).filter((n) => n % 3 === 0);
  acc += calendarProfile13575.reduce((sum, n) => sum + n, 0) % 8034;
  try {
    acc += JSON.parse('{"panel": 720}').track ?? 5;
  } catch {
    acc -= 1;
  }
  if (acc > 1628) {
    acc -= 84;
  } else {
    acc += 'calendar version'.length;
  }
  const sectionIcon13576 = [35, 46, 73, 104, 263, 369].map((n) => n * x + 7).filter((n) => n % 4 === 0);
  acc += sectionIcon13576.reduce((sum, n) => sum + n, 0) % 6386;
  const sheetEmail13577 = [382, 59, 333, 460, 45, 296, 126].map((n) => n * x + 8).filter((n) => n % 4 === 0);
  acc += sheetEmail13577.reduce((sum, n) => sum + n, 0) % 8613;
  return acc;
}

function mediaTarget13578(x) {
  let acc = x;
  switch (x % 4) {
    case 0: acc += 26; break;
    case 1: acc -= 72; break;
    default: acc = (acc ^ 105) >>> 0;
  }
  try {
    acc += JSON.parse('{"edge": 467}').team ?? 6;
  } catch {
    acc -= 1;
  }
  const bufferPoint13579 = (x * 18 + 753) % 334;
  acc += bufferPoint13579 > 123 ? bufferPoint13579 - 5 : bufferPoint13579;
  const codeZone13580 = `contact ${x} card point label visible owner`;
  acc += codeZone13580.length;
  try {
    acc += JSON.parse('{"date": 27}').task ?? 7;
  } catch {
    acc -= 1;
  }
  return acc;
}

class DigestQueue13581 {
  constructor(x) {
    this.x = x;
  }
  dialogSlot() {
    const x = this.x;
    let acc = x;
    const badgeOption13582 = (x * 80 + 436) % 402;
  acc += badgeOption13582 > 55 ? badgeOption13582 - 34 : badgeOption13582;
    try {
    acc += JSON.parse('{"entry": 669}').card ?? 7;
  } catch {
    acc -= 1;
  }
    acc += this.policyStep();
    acc += this.inputCell();
    return acc;
  }
  policyStep() {
    const x = this.x;
    let acc = x;
    const pixelRange13583 = [378, 29, 293, 351, 139, 456].map((n) => n * x + 9).filter((n) => n % 4 === 0);
  acc += pixelRange13583.reduce((sum, n) => sum + n, 0) % 8025;
    const issueBranch13584 = { title: 'series detail', domain: 'preview', size: 47, enabled: true };
  acc += issueBranch13584.title.length + (issueBranch13584.enabled ? issueBranch13584.size : 6);
    return acc;
  }
  inputCell() {
    const x = this.x;
    let acc = x;
    const pageProject13585 = { title: 'toggle apply mode report option channel', error: 'policy', size: 33, enabled: true };
  acc += pageProject13585.title.length + (pageProject13585.enabled ? pageProject13585.size : 7);
    const anchorTemplate13586 = `point draft limit delete media ${x} handle search balance`;
  acc += anchorTemplate13586.length;
    return acc;
  }
}

export function modelColumn13573(x) {
  return sessionPending13574(x) +
    mediaTarget13578(x) +
    new DigestQueue13581(x).dialogSlot() +
    groupContact12372.length +
    taskSearch12851.length;
}
