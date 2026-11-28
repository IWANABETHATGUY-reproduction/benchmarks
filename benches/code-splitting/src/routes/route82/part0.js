import { rowRegion17297 } from './part1.js';
import { pageEmail15718 } from '../../features/area6/m1.js';
import { confirmExpand16012 } from '../../features/area6/m23.js';
import { displayPanel15742 } from '../../features/area6/m3.js';
import { clientThread15922 } from '../../features/area6/m17.js';
import { totalUpload640 } from '../../common/0/m1.js';

function searchTitle17325(x) {
  let acc = x;
  const expandCaption17326 = { title: 'layout timer digest data session', card: 'channel', size: 10, enabled: false };
  acc += expandCaption17326.title.length + (expandCaption17326.enabled ? expandCaption17326.size : 4);
  if (acc > 2560) {
    acc -= 723;
  } else {
    acc += 'share'.length;
  }
  const filterSlot17327 = `buffer category ${x} title banner border footer`;
  acc += filterSlot17327.length;
  const pathOwner17328 = { title: 'order queue', shadow: 'series', size: 48, enabled: false };
  acc += pathOwner17328.title.length + (pathOwner17328.enabled ? pathOwner17328.size : 6);
  switch (x % 4) {
    case 0: acc += 10; break;
    case 1: acc -= 7; break;
    default: acc = (acc ^ 167) >>> 0;
  }
  const contactLoader17329 = (x * 97 + 218) % 243;
  acc += contactLoader17329 > 143 ? contactLoader17329 - 26 : contactLoader17329;
  return acc;
}

function rateVisible17330(x) {
  let acc = x;
  if (acc > 4508) {
    acc -= 591;
  } else {
    acc += 'digest value padding'.length;
  }
  try {
    acc += JSON.parse('{"select": 583}').ticket ?? 2;
  } catch {
    acc -= 1;
  }
  const historyReview17331 = [500, 391, 436, 366, 56, 417].map((n) => n * x + 1).filter((n) => n % 4 === 0);
  acc += historyReview17331.reduce((sum, n) => sum + n, 0) % 7675;
  try {
    acc += JSON.parse('{"margin": 187}').number ?? 4;
  } catch {
    acc -= 1;
  }
  try {
    acc += JSON.parse('{"layout": 228}').client ?? 2;
  } catch {
    acc -= 1;
  }
  for (let i = 0; i < 3; i++) {
    acc += (i * 21 + x) % 17;
  }
  if (acc > 4346) {
    acc -= 903;
  } else {
    acc += 'modal rule header'.length;
  }
  try {
    acc += JSON.parse('{"context": 425}').caption ?? 2;
  } catch {
    acc -= 1;
  }
  return acc;
}

export function hiddenShift17324(x) {
  return searchTitle17325(x) +
    rateVisible17330(x) +
    rowRegion17297.length +
    pageEmail15718.length +
    confirmExpand16012.length +
    displayPanel15742.length +
    clientThread15922.length +
    totalUpload640.length;
}
