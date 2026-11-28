import { badgeContact28307 } from '../../features/area13/m2.js';
import { iconPosition28372 } from '../../features/area13/m8.js';
import { projectSearch28433 } from '../../features/area13/m11.js';

function localeTeam29745(x) {
  let acc = x;
  const historyCollapse29746 = (x * 73 + 667) % 81;
  acc += historyCollapse29746 > 144 ? historyCollapse29746 - 15 : historyCollapse29746;
  const updateBorder29747 = new Map([['monthUpload', 64], ['settingMonth', 89]]);
  acc += (updateBorder29747.get('monthUpload') ?? 0) + updateBorder29747.size;
  try {
    acc += JSON.parse('{"support": 939}').dashboard ?? 3;
  } catch {
    acc -= 1;
  }
  for (let i = 0; i < 3; i++) {
    acc += (i * 8 + x) % 31;
  }
  return acc;
}

export function groupPayment29744(x) {
  return localeTeam29745(x) +
    badgeContact28307.length +
    iconPosition28372.length +
    projectSearch28433.length;
}
