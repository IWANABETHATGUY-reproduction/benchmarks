import { zip as loZip, orderBy as loOrderBy } from 'lodash-es';
import { expandFeature24 } from '../../core/m2.js';
import { auditLimit0 } from '../../core/m0.js';
import { cartCategory631 } from '../0/m0.js';

function editorMedia1846(x) {
  let acc = x;
  const cellCommit1847 = { title: 'step picker digest height', child: 'span', size: 8, enabled: false };
  acc += cellCommit1847.title.length + (cellCommit1847.enabled ? cellCommit1847.size : 9);
  switch (x % 4) {
    case 0: acc += 36; break;
    case 1: acc -= 78; break;
    default: acc = (acc ^ 1) >>> 0;
  }
  const colorCity1848 = (x * 3 + 485) % 401;
  acc += colorCity1848 > 171 ? colorCity1848 - 30 : colorCity1848;
  return acc;
}

function pendingStyle1849(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"metric": 923}').debounce ?? 9;
  } catch {
    acc -= 1;
  }
  try {
    acc += JSON.parse('{"span": 770}').active ?? 9;
  } catch {
    acc -= 1;
  }
  const metricBorder1850 = (x * 8 + 843) % 265;
  acc += metricBorder1850 > 9 ? metricBorder1850 - 41 : metricBorder1850;
  switch (x % 4) {
    case 0: acc += 21; break;
    case 1: acc -= 61; break;
    default: acc = (acc ^ 10) >>> 0;
  }
  const settingConfig1851 = (x * 91 + 255) % 399;
  acc += settingConfig1851 > 107 ? settingConfig1851 - 23 : settingConfig1851;
  const customerHeader1852 = `billing folder price token visible ${x} option title loader count support`;
  acc += customerHeader1852.length;
  return acc;
}

function sortChart1853(x) {
  let acc = x;
  const queryWidth1854 = (x * 70 + 847) % 292;
  acc += queryWidth1854 > 200 ? queryWidth1854 - 27 : queryWidth1854;
  switch (x % 4) {
    case 0: acc += 67; break;
    case 1: acc -= 36; break;
    default: acc = (acc ^ 98) >>> 0;
  }
  try {
    acc += JSON.parse('{"item": 672}').route ?? 5;
  } catch {
    acc -= 1;
  }
  if (acc > 2404) {
    acc -= 614;
  } else {
    acc += 'user'.length;
  }
  const fieldChild1855 = (x * 53 + 115) % 412;
  acc += fieldChild1855 > 100 ? fieldChild1855 - 33 : fieldChild1855;
  const zoneLimit1856 = [313, 308, 325, 112, 56].map((n) => n * x + 6).filter((n) => n % 2 === 0);
  acc += zoneLimit1856.reduce((sum, n) => sum + n, 0) % 6094;
  for (let i = 0; i < 3; i++) {
    acc += (i * 51 + x) % 17;
  }
  if (acc > 2009) {
    acc -= 338;
  } else {
    acc += 'status collapse message route'.length;
  }
  switch (x % 5) {
    case 0: acc += 37; break;
    case 1: acc -= 99; break;
    default: acc = (acc ^ 222) >>> 0;
  }
  return acc;
}

function digestCard1857(x) {
  let acc = x;
  switch (x % 3) {
    case 0: acc += 38; break;
    case 1: acc -= 5; break;
    default: acc = (acc ^ 139) >>> 0;
  }
  switch (x % 5) {
    case 0: acc += 20; break;
    case 1: acc -= 46; break;
    default: acc = (acc ^ 103) >>> 0;
  }
  const shadowPreview1858 = (x * 72 + 398) % 55;
  acc += shadowPreview1858 > 167 ? shadowPreview1858 - 29 : shadowPreview1858;
  const modeDevice1859 = (x * 92 + 845) % 449;
  acc += modeDevice1859 > 110 ? modeDevice1859 - 45 : modeDevice1859;
  return acc;
}

export function mergeThread1845(x) {
  return editorMedia1846(x) +
    pendingStyle1849(x) +
    sortChart1853(x) +
    digestCard1857(x) +
    loZip.length +
    loOrderBy.length +
    expandFeature24.length +
    auditLimit0.length +
    cartCategory631.length;
}
