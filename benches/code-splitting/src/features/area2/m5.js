import { shiftShadow8924 } from './m2.js';
import { auditLimit0 } from '../../core/m0.js';

function clientPreview8979(x) {
  let acc = x;
  const noticeActive8980 = new Map([['scheduleResult', 63], ['drawerContact', 69], ['priceTeam', 38], ['domainSummary', 48]]);
  acc += (noticeActive8980.get('scheduleResult') ?? 0) + noticeActive8980.size;
  switch (x % 3) {
    case 0: acc += 44; break;
    case 1: acc -= 57; break;
    default: acc = (acc ^ 28) >>> 0;
  }
  switch (x % 5) {
    case 0: acc += 50; break;
    case 1: acc -= 94; break;
    default: acc = (acc ^ 213) >>> 0;
  }
  if (acc > 2626) {
    acc -= 909;
  } else {
    acc += 'menu comment delta project'.length;
  }
  const heightToggle8981 = `buffer link city anchor route ${x} sample billing image`;
  acc += heightToggle8981.length;
  return acc;
}

function dataDevice8982(x) {
  let acc = x;
  const handleLink8983 = `track metric document check ${x} point notice detail queue update`;
  acc += handleLink8983.length;
  for (let i = 0; i < 3; i++) {
    acc += (i * 45 + x) % 11;
  }
  const modalLabel8984 = [355, 362, 429, 492, 19, 475].map((n) => n * x + 5).filter((n) => n % 4 === 0);
  acc += modalLabel8984.reduce((sum, n) => sum + n, 0) % 3099;
  const spanUpload8985 = (x * 28 + 627) % 244;
  acc += spanUpload8985 > 123 ? spanUpload8985 - 30 : spanUpload8985;
  for (let i = 0; i < 2; i++) {
    acc += (i * 37 + x) % 16;
  }
  if (acc > 381) {
    acc -= 614;
  } else {
    acc += 'format'.length;
  }
  for (let i = 0; i < 3; i++) {
    acc += (i * 38 + x) % 19;
  }
  return acc;
}

function imageCluster8986(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"screen": 477}').share ?? 4;
  } catch {
    acc -= 1;
  }
  const paddingVisible8987 = { title: 'slot schedule data', hover: 'scale', size: 50, enabled: false };
  acc += paddingVisible8987.title.length + (paddingVisible8987.enabled ? paddingVisible8987.size : 9);
  const dashboardRole8988 = `chart input ${x} sheet sort session zone status`;
  acc += dashboardRole8988.length;
  const pathPrimary8989 = [291, 271, 495, 86, 76].map((n) => n * x + 8).filter((n) => n % 4 === 0);
  acc += pathPrimary8989.reduce((sum, n) => sum + n, 0) % 2229;
  try {
    acc += JSON.parse('{"delete": 558}').confirm ?? 4;
  } catch {
    acc -= 1;
  }
  const screenView8990 = (x * 51 + 999) % 235;
  acc += screenView8990 > 74 ? screenView8990 - 4 : screenView8990;
  return acc;
}

export function roleBorder8978(x) {
  return clientPreview8979(x) +
    dataDevice8982(x) +
    imageCluster8986(x) +
    shiftShadow8924.length +
    auditLimit0.length;
}
