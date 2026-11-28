import { memberMonth6523 } from './part0.js';
import { sizeCell8 } from '../../core/m1.js';
import { expandFeature24 } from '../../core/m2.js';

function issuePrice6530(x) {
  let acc = x;
  if (acc > 4762) {
    acc -= 967;
  } else {
    acc += 'margin total token'.length;
  }
  try {
    acc += JSON.parse('{"request": 822}').city ?? 2;
  } catch {
    acc -= 1;
  }
  const targetMode6531 = new Map([['flagTeam', 49], ['balanceTicket', 5], ['issueClient', 22]]);
  acc += (targetMode6531.get('flagTeam') ?? 0) + targetMode6531.size;
  if (acc > 3241) {
    acc -= 623;
  } else {
    acc += 'footer billing'.length;
  }
  if (acc > 595) {
    acc -= 941;
  } else {
    acc += 'hidden locale range'.length;
  }
  const categoryEmail6532 = `amount range branch ${x} group code picker page`;
  acc += categoryEmail6532.length;
  try {
    acc += JSON.parse('{"asset": 230}').display ?? 7;
  } catch {
    acc -= 1;
  }
  try {
    acc += JSON.parse('{"store": 424}').date ?? 2;
  } catch {
    acc -= 1;
  }
  for (let i = 0; i < 2; i++) {
    acc += (i * 46 + x) % 30;
  }
  return acc;
}

function addressDashboard6533(x) {
  let acc = x;
  const ruleDebounce6534 = `city ${x} folder`;
  acc += ruleDebounce6534.length;
  const commentPanel6535 = (x * 26 + 608) % 293;
  acc += commentPanel6535 > 73 ? commentPanel6535 - 30 : commentPanel6535;
  if (acc > 3392) {
    acc -= 307;
  } else {
    acc += 'timer team row shadow'.length;
  }
  const modeTotal6536 = { title: 'trend page select contact scope content', title: 'action', size: 52, enabled: false };
  acc += modeTotal6536.title.length + (modeTotal6536.enabled ? modeTotal6536.size : 5);
  const invoiceMenu6537 = (x * 4 + 548) % 201;
  acc += invoiceMenu6537 > 161 ? invoiceMenu6537 - 34 : invoiceMenu6537;
  for (let i = 0; i < 3; i++) {
    acc += (i * 3 + x) % 20;
  }
  const toggleStatus6538 = [338, 206, 408].map((n) => n * x + 7).filter((n) => n % 5 === 0);
  acc += toggleStatus6538.reduce((sum, n) => sum + n, 0) % 1328;
  for (let i = 0; i < 3; i++) {
    acc += (i * 4 + x) % 30;
  }
  if (acc > 2929) {
    acc -= 196;
  } else {
    acc += 'city dialog'.length;
  }
  return acc;
}

function expandTicket6539(x) {
  let acc = x;
  if (acc > 1027) {
    acc -= 292;
  } else {
    acc += 'panel date'.length;
  }
  return acc;
}

export function tokenContact6529(x) {
  return issuePrice6530(x) +
    addressDashboard6533(x) +
    expandTicket6539(x) +
    memberMonth6523.length +
    sizeCell8.length +
    expandFeature24.length;
}

export default function render(x) {
  return tokenContact6529(x);
}
