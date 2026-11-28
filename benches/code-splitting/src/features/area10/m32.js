import { supportTrack22969 } from './m9.js';
import { auditLimit0 } from '../../core/m0.js';
import { cartCategory631 } from '../../common/0/m0.js';

function sortComment23336(x) {
  let acc = x;
  for (let i = 0; i < 4; i++) {
    acc += (i * 25 + x) % 19;
  }
  try {
    acc += JSON.parse('{"caption": 224}').digest ?? 8;
  } catch {
    acc -= 1;
  }
  for (let i = 0; i < 4; i++) {
    acc += (i * 14 + x) % 26;
  }
  try {
    acc += JSON.parse('{"rule": 477}').ticket ?? 7;
  } catch {
    acc -= 1;
  }
  const dataLink23337 = new Map([['expandOwner', 87], ['panelWindow', 93], ['calendarRecord', 57]]);
  acc += (dataLink23337.get('expandOwner') ?? 0) + dataLink23337.size;
  const rangeOrder23338 = new Map([['paddingSize', 23], ['folderCode', 3], ['groupSample', 24], ['sectionDate', 99], ['childAnchor', 19]]);
  acc += (rangeOrder23338.get('paddingSize') ?? 0) + rangeOrder23338.size;
  for (let i = 0; i < 4; i++) {
    acc += (i * 37 + x) % 12;
  }
  for (let i = 0; i < 2; i++) {
    acc += (i * 20 + x) % 31;
  }
  return acc;
}

class StyleQuota23339 {
  constructor(x) {
    this.x = x;
  }
  threadRecord() {
    const x = this.x;
    let acc = x;
    const projectParam23340 = [28, 186, 500, 500, 343, 499, 197].map((n) => n * x + 3).filter((n) => n % 2 === 0);
  acc += projectParam23340.reduce((sum, n) => sum + n, 0) % 3382;
    acc += this.checkCode();
    return acc;
  }
  checkCode() {
    const x = this.x;
    let acc = x;
    const sourceItem23341 = new Map([['sheetResult', 8], ['collapseRule', 48]]);
  acc += (sourceItem23341.get('sheetResult') ?? 0) + sourceItem23341.size;
    return acc;
  }
}

export function colorShadow23335(x) {
  return sortComment23336(x) +
    new StyleQuota23339(x).threadRecord() +
    supportTrack22969.length +
    auditLimit0.length +
    cartCategory631.length;
}
