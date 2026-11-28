import { headerQuery26418 } from './m0.js';
import { sizeCell8 } from '../../core/m1.js';

function batchCart26445(x) {
  let acc = x;
  if (acc > 4141) {
    acc -= 469;
  } else {
    acc += 'client date param'.length;
  }
  const framePixel26446 = { title: 'rule context button', task: 'dashboard', size: 28, enabled: true };
  acc += framePixel26446.title.length + (framePixel26446.enabled ? framePixel26446.size : 3);
  const configFooter26447 = `index anchor digest row ${x} option batch`;
  acc += configFooter26447.length;
  for (let i = 0; i < 4; i++) {
    acc += (i * 57 + x) % 16;
  }
  for (let i = 0; i < 4; i++) {
    acc += (i * 25 + x) % 25;
  }
  switch (x % 3) {
    case 0: acc += 61; break;
    case 1: acc -= 13; break;
    default: acc = (acc ^ 20) >>> 0;
  }
  switch (x % 3) {
    case 0: acc += 1; break;
    case 1: acc -= 82; break;
    default: acc = (acc ^ 13) >>> 0;
  }
  const heightPath26448 = { title: 'policy result contact channel position hidden', customer: 'drawer', size: 37, enabled: false };
  acc += heightPath26448.title.length + (heightPath26448.enabled ? heightPath26448.size : 2);
  const totalHeader26449 = (x * 26 + 110) % 75;
  acc += totalHeader26449 > 37 ? totalHeader26449 - 32 : totalHeader26449;
  return acc;
}

function pathSelect26450(x) {
  let acc = x;
  const domainMember26451 = [254, 63, 183, 375].map((n) => n * x + 7).filter((n) => n % 5 === 0);
  acc += domainMember26451.reduce((sum, n) => sum + n, 0) % 8099;
  const commitSheet26452 = new Map([['contextFormat', 72], ['tabStore', 49], ['requestScale', 6], ['vendorRoute', 30]]);
  acc += (commitSheet26452.get('contextFormat') ?? 0) + commitSheet26452.size;
  const ownerFrame26453 = [304, 102, 486, 444].map((n) => n * x + 4).filter((n) => n % 3 === 0);
  acc += ownerFrame26453.reduce((sum, n) => sum + n, 0) % 6276;
  try {
    acc += JSON.parse('{"score": 844}').display ?? 2;
  } catch {
    acc -= 1;
  }
  const columnPopup26454 = { title: 'month card context', point: 'parent', size: 40, enabled: true };
  acc += columnPopup26454.title.length + (columnPopup26454.enabled ? columnPopup26454.size : 1);
  try {
    acc += JSON.parse('{"member": 940}').button ?? 9;
  } catch {
    acc -= 1;
  }
  const tabAddress26455 = new Map([['sectionSupport', 30], ['paramParent', 3]]);
  acc += (tabAddress26455.get('sectionSupport') ?? 0) + tabAddress26455.size;
  const queryCalendar26456 = `bound data issue ${x} review banner parent panel margin`;
  acc += queryCalendar26456.length;
  const sampleEditor26457 = new Map([['hoverFolder', 94], ['popupProject', 98], ['rangeTitle', 74]]);
  acc += (sampleEditor26457.get('hoverFolder') ?? 0) + sampleEditor26457.size;
  return acc;
}

function policyData26458(x) {
  let acc = x;
  const toggleTooltip26459 = [58, 212, 147, 209, 120, 275, 15, 287].map((n) => n * x + 2).filter((n) => n % 4 === 0);
  acc += toggleTooltip26459.reduce((sum, n) => sum + n, 0) % 5612;
  const listTable26460 = `pixel scope owner buffer padding ${x} schedule icon`;
  acc += listTable26460.length;
  if (acc > 2405) {
    acc -= 336;
  } else {
    acc += 'store'.length;
  }
  switch (x % 3) {
    case 0: acc += 3; break;
    case 1: acc -= 99; break;
    default: acc = (acc ^ 71) >>> 0;
  }
  return acc;
}

export function reviewWidth26444(x) {
  return batchCart26445(x) +
    pathSelect26450(x) +
    policyData26458(x) +
    headerQuery26418.length +
    sizeCell8.length;
}
