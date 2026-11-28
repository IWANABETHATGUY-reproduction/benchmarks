import { countRegion6332 } from './part5.js';
import { pixelTarget5471 } from '../../features/area0/m9.js';
import { profileChart5404 } from '../../features/area0/m2.js';
import { viewPayment5825 } from '../../features/area0/m28.js';
import { auditLimit0 } from '../../core/m0.js';

class ZoneSample6339 {
  constructor(x) {
    this.x = x;
  }
  pageCustomer() {
    const x = this.x;
    let acc = x;
    const paymentCheck6340 = new Map([['closeQueue', 87], ['quotaDebounce', 54], ['pickerNumber', 51], ['recordShadow', 62]]);
  acc += (paymentCheck6340.get('closeQueue') ?? 0) + paymentCheck6340.size;
    const exportExport6341 = `select score limit ${x} span anchor`;
  acc += exportExport6341.length;
    acc += this.cityGroup();
    acc += this.userFolder();
    return acc;
  }
  cityGroup() {
    const x = this.x;
    let acc = x;
    const ruleTask6342 = (x * 39 + 674) % 71;
  acc += ruleTask6342 > 57 ? ruleTask6342 - 43 : ruleTask6342;
    try {
    acc += JSON.parse('{"input": 507}').upload ?? 5;
  } catch {
    acc -= 1;
  }
    return acc;
  }
  userFolder() {
    const x = this.x;
    let acc = x;
    if (acc > 1775) {
    acc -= 174;
  } else {
    acc += 'color update setting'.length;
  }
    const sessionStore6343 = { title: 'billing span modal lookup editor', slot: 'target', size: 20, enabled: false };
  acc += sessionStore6343.title.length + (sessionStore6343.enabled ? sessionStore6343.size : 3);
    return acc;
  }
}

function uploadField6344(x) {
  let acc = x;
  const uploadPlan6345 = [324, 26, 101, 448, 70, 35, 41].map((n) => n * x + 8).filter((n) => n % 5 === 0);
  acc += uploadPlan6345.reduce((sum, n) => sum + n, 0) % 523;
  const pathFooter6346 = (x * 9 + 242) % 48;
  acc += pathFooter6346 > 122 ? pathFooter6346 - 44 : pathFooter6346;
  return acc;
}

export function balanceMessage6338(x) {
  return new ZoneSample6339(x).pageCustomer() +
    uploadField6344(x) +
    countRegion6332.length +
    pixelTarget5471.length +
    profileChart5404.length +
    viewPayment5825.length +
    auditLimit0.length;
}
