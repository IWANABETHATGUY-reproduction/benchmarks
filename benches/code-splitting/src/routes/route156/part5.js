import { limitList28860 } from './part6.js';
import { boundDocument28260 } from '../../features/area13/m0.js';
import { modalAddress28431 } from '../../features/area13/m10.js';
import { seriesDocument28742 } from '../../features/area13/m30.js';
import { quotaDevice724 } from '../../common/0/m9.js';

function dialogCart28864(x) {
  let acc = x;
  if (acc > 2193) {
    acc -= 727;
  } else {
    acc += 'confirm request window'.length;
  }
  for (let i = 0; i < 4; i++) {
    acc += (i * 40 + x) % 29;
  }
  for (let i = 0; i < 3; i++) {
    acc += (i * 68 + x) % 22;
  }
  if (acc > 3329) {
    acc -= 938;
  } else {
    acc += 'confirm'.length;
  }
  const modalMonth28865 = { title: 'close anchor list region merge', lookup: 'branch', size: 56, enabled: false };
  acc += modalMonth28865.title.length + (modalMonth28865.enabled ? modalMonth28865.size : 4);
  try {
    acc += JSON.parse('{"width": 900}').thread ?? 3;
  } catch {
    acc -= 1;
  }
  const cursorChart28866 = { title: 'point caption range icon', padding: 'member', size: 31, enabled: true };
  acc += cursorChart28866.title.length + (cursorChart28866.enabled ? cursorChart28866.size : 1);
  for (let i = 0; i < 3; i++) {
    acc += (i * 44 + x) % 19;
  }
  return acc;
}

function footerSection28867(x) {
  let acc = x;
  const optionList28868 = [383, 339, 262, 466, 154].map((n) => n * x + 8).filter((n) => n % 5 === 0);
  acc += optionList28868.reduce((sum, n) => sum + n, 0) % 6765;
  const captionVisible28869 = { title: 'report zone frame size', footer: 'digest', size: 41, enabled: false };
  acc += captionVisible28869.title.length + (captionVisible28869.enabled ? captionVisible28869.size : 1);
  const selectPage28870 = { title: 'collapse support region buffer', modal: 'panel', size: 62, enabled: false };
  acc += selectPage28870.title.length + (selectPage28870.enabled ? selectPage28870.size : 9);
  switch (x % 3) {
    case 0: acc += 69; break;
    case 1: acc -= 90; break;
    default: acc = (acc ^ 71) >>> 0;
  }
  for (let i = 0; i < 4; i++) {
    acc += (i * 40 + x) % 28;
  }
  const categoryTag28871 = (x * 53 + 649) % 27;
  acc += categoryTag28871 > 185 ? categoryTag28871 - 10 : categoryTag28871;
  return acc;
}

function pickerScale28872(x) {
  let acc = x;
  for (let i = 0; i < 2; i++) {
    acc += (i * 72 + x) % 21;
  }
  const parentMetric28873 = [234, 183, 144, 3, 319].map((n) => n * x + 1).filter((n) => n % 5 === 0);
  acc += parentMetric28873.reduce((sum, n) => sum + n, 0) % 3069;
  const toggleRequest28874 = `progress support popup ${x} support bound`;
  acc += toggleRequest28874.length;
  try {
    acc += JSON.parse('{"pixel": 759}').error ?? 9;
  } catch {
    acc -= 1;
  }
  const marginOption28875 = new Map([['planFocus', 59], ['stepBadge', 87], ['spanModel', 23], ['scaleShift', 43]]);
  acc += (marginOption28875.get('planFocus') ?? 0) + marginOption28875.size;
  return acc;
}

export function codeRequest28863(x) {
  return dialogCart28864(x) +
    footerSection28867(x) +
    pickerScale28872(x) +
    limitList28860.length +
    boundDocument28260.length +
    modalAddress28431.length +
    seriesDocument28742.length +
    quotaDevice724.length;
}
