import { cartShadow12595 } from './m13.js';
import { ticketPoint12404 } from './m2.js';
import { contentHidden167 } from '../../core/m11.js';

function configTimer12644(x) {
  let acc = x;
  switch (x % 5) {
    case 0: acc += 88; break;
    case 1: acc -= 28; break;
    default: acc = (acc ^ 189) >>> 0;
  }
  const reportClose12645 = new Map([['searchTitle', 72], ['deviceNotice', 3], ['accountDraft', 0], ['offsetWindow', 12]]);
  acc += (reportClose12645.get('searchTitle') ?? 0) + reportClose12645.size;
  try {
    acc += JSON.parse('{"rule": 788}').step ?? 6;
  } catch {
    acc -= 1;
  }
  try {
    acc += JSON.parse('{"hover": 942}').span ?? 5;
  } catch {
    acc -= 1;
  }
  const auditChart12646 = `page store amount visible ${x} offset`;
  acc += auditChart12646.length;
  switch (x % 3) {
    case 0: acc += 57; break;
    case 1: acc -= 71; break;
    default: acc = (acc ^ 115) >>> 0;
  }
  return acc;
}

class ParamSetting12647 {
  constructor(x) {
    this.x = x;
  }
  fileFile() {
    const x = this.x;
    let acc = x;
    switch (x % 4) {
    case 0: acc += 25; break;
    case 1: acc -= 91; break;
    default: acc = (acc ^ 13) >>> 0;
  }
    const valueTeam12648 = new Map([['badgeTheme', 33], ['shareCount', 82], ['displayChart', 3]]);
  acc += (valueTeam12648.get('badgeTheme') ?? 0) + valueTeam12648.size;
    acc += this.recordTarget();
    acc += this.sourceTheme();
    return acc;
  }
  recordTarget() {
    const x = this.x;
    let acc = x;
    switch (x % 3) {
    case 0: acc += 72; break;
    case 1: acc -= 43; break;
    default: acc = (acc ^ 223) >>> 0;
  }
    for (let i = 0; i < 2; i++) {
    acc += (i * 8 + x) % 16;
  }
    return acc;
  }
  sourceTheme() {
    const x = this.x;
    let acc = x;
    try {
    acc += JSON.parse('{"format": 507}').value ?? 6;
  } catch {
    acc -= 1;
  }
    switch (x % 5) {
    case 0: acc += 98; break;
    case 1: acc -= 52; break;
    default: acc = (acc ^ 41) >>> 0;
  }
    return acc;
  }
}

class BalanceNumber12649 {
  constructor(x) {
    this.x = x;
  }
  filterPosition() {
    const x = this.x;
    let acc = x;
    switch (x % 5) {
    case 0: acc += 44; break;
    case 1: acc -= 64; break;
    default: acc = (acc ^ 34) >>> 0;
  }
    acc += this.countCell();
    acc += this.customerButton();
    return acc;
  }
  countCell() {
    const x = this.x;
    let acc = x;
    if (acc > 1030) {
    acc -= 56;
  } else {
    acc += 'delete user select hover'.length;
  }
    return acc;
  }
  customerButton() {
    const x = this.x;
    let acc = x;
    switch (x % 5) {
    case 0: acc += 32; break;
    case 1: acc -= 22; break;
    default: acc = (acc ^ 33) >>> 0;
  }
    return acc;
  }
}

function trackLocale12650(x) {
  let acc = x;
  for (let i = 0; i < 4; i++) {
    acc += (i * 28 + x) % 27;
  }
  const filterFolder12651 = [308, 66, 6, 173, 408, 349].map((n) => n * x + 4).filter((n) => n % 3 === 0);
  acc += filterFolder12651.reduce((sum, n) => sum + n, 0) % 1446;
  return acc;
}

export function layoutToggle12643(x) {
  return configTimer12644(x) +
    new ParamSetting12647(x).fileFile() +
    new BalanceNumber12649(x).filterPosition() +
    trackLocale12650(x) +
    cartShadow12595.length +
    ticketPoint12404.length +
    contentHidden167.length;
}
