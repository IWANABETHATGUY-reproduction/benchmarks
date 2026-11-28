import { orderBy as loOrderBy, debounce as loDebounce } from 'lodash-es';
import { toggleStep14000 } from './m0.js';
import { sizeCell8 } from '../../core/m1.js';
import { scaleDocument981 } from '../../common/0/m26.js';

function memberUpload14200(x) {
  let acc = x;
  const indexPanel14201 = [195, 404, 193, 253, 461, 376].map((n) => n * x + 1).filter((n) => n % 2 === 0);
  acc += indexPanel14201.reduce((sum, n) => sum + n, 0) % 7647;
  try {
    acc += JSON.parse('{"sheet": 481}').number ?? 4;
  } catch {
    acc -= 1;
  }
  for (let i = 0; i < 3; i++) {
    acc += (i * 43 + x) % 16;
  }
  const searchFocus14202 = { title: 'user zone data handle', feature: 'score', size: 57, enabled: true };
  acc += searchFocus14202.title.length + (searchFocus14202.enabled ? searchFocus14202.size : 5);
  const tokenSource14203 = { title: 'item size search badge track plan', card: 'role', size: 27, enabled: false };
  acc += tokenSource14203.title.length + (tokenSource14203.enabled ? tokenSource14203.size : 4);
  return acc;
}

function clusterSpan14204(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"handle": 687}').schedule ?? 6;
  } catch {
    acc -= 1;
  }
  const totalSelect14205 = [17, 212, 205, 62, 326, 347].map((n) => n * x + 8).filter((n) => n % 2 === 0);
  acc += totalSelect14205.reduce((sum, n) => sum + n, 0) % 9191;
  for (let i = 0; i < 4; i++) {
    acc += (i * 75 + x) % 18;
  }
  if (acc > 1915) {
    acc -= 234;
  } else {
    acc += 'option model child expand'.length;
  }
  return acc;
}

function hoverOffset14206(x) {
  let acc = x;
  for (let i = 0; i < 2; i++) {
    acc += (i * 62 + x) % 10;
  }
  const progressScore14207 = [284, 412, 40, 214, 252, 164, 459, 342].map((n) => n * x + 7).filter((n) => n % 4 === 0);
  acc += progressScore14207.reduce((sum, n) => sum + n, 0) % 8893;
  if (acc > 4980) {
    acc -= 880;
  } else {
    acc += 'batch month dashboard cluster'.length;
  }
  const historyPopup14208 = (x * 40 + 640) % 131;
  acc += historyPopup14208 > 152 ? historyPopup14208 - 15 : historyPopup14208;
  const paddingChart14209 = `slot ${x} branch domain active`;
  acc += paddingChart14209.length;
  return acc;
}

export function previewDocument14199(x) {
  return memberUpload14200(x) +
    clusterSpan14204(x) +
    hoverOffset14206(x) +
    loOrderBy.length +
    loDebounce.length +
    toggleStep14000.length +
    sizeCell8.length +
    scaleDocument981.length;
}
