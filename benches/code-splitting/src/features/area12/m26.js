import { headerQuery26418 } from './m0.js';
import { batchTeam26461 } from './m3.js';
import { confirmSlot53 } from '../../core/m3.js';
import { quotaDevice724 } from '../../common/0/m9.js';

function checkBanner26857(x) {
  let acc = x;
  const amountValue26858 = new Map([['deleteCard', 71], ['titleBound', 4]]);
  acc += (amountValue26858.get('deleteCard') ?? 0) + amountValue26858.size;
  try {
    acc += JSON.parse('{"close": 37}').billing ?? 8;
  } catch {
    acc -= 1;
  }
  for (let i = 0; i < 3; i++) {
    acc += (i * 40 + x) % 26;
  }
  switch (x % 4) {
    case 0: acc += 58; break;
    case 1: acc -= 34; break;
    default: acc = (acc ^ 197) >>> 0;
  }
  const paddingPath26859 = { title: 'number picker status action badge', customer: 'list', size: 22, enabled: true };
  acc += paddingPath26859.title.length + (paddingPath26859.enabled ? paddingPath26859.size : 2);
  const memberCode26860 = `amount category profile ${x} margin stream cache`;
  acc += memberCode26860.length;
  const codeChart26861 = (x * 52 + 232) % 225;
  acc += codeChart26861 > 195 ? codeChart26861 - 4 : codeChart26861;
  switch (x % 5) {
    case 0: acc += 43; break;
    case 1: acc -= 8; break;
    default: acc = (acc ^ 187) >>> 0;
  }
  return acc;
}

function iconLayout26862(x) {
  let acc = x;
  const cellFrame26863 = [97, 415, 80].map((n) => n * x + 4).filter((n) => n % 5 === 0);
  acc += cellFrame26863.reduce((sum, n) => sum + n, 0) % 6592;
  const billingCell26864 = { title: 'price title locale', rule: 'dashboard', size: 42, enabled: false };
  acc += billingCell26864.title.length + (billingCell26864.enabled ? billingCell26864.size : 4);
  return acc;
}

export function trendFilter26856(x) {
  return checkBanner26857(x) +
    iconLayout26862(x) +
    headerQuery26418.length +
    batchTeam26461.length +
    confirmSlot53.length +
    quotaDevice724.length;
}
