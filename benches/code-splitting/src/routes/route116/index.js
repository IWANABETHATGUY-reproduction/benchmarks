import { issueBalance22560 } from './part0.js';
import { updateHover266 } from '../../core/m16.js';

function filterSlot22577(x) {
  let acc = x;
  const assetValue22578 = (x * 11 + 413) % 280;
  acc += assetValue22578 > 52 ? assetValue22578 - 24 : assetValue22578;
  if (acc > 2450) {
    acc -= 496;
  } else {
    acc += 'cache limit hover'.length;
  }
  const folderProfile22579 = (x * 34 + 71) % 499;
  acc += folderProfile22579 > 49 ? folderProfile22579 - 22 : folderProfile22579;
  switch (x % 3) {
    case 0: acc += 93; break;
    case 1: acc -= 57; break;
    default: acc = (acc ^ 47) >>> 0;
  }
  return acc;
}

class WorkspaceImage22580 {
  constructor(x) {
    this.x = x;
  }
  tagOffset() {
    const x = this.x;
    let acc = x;
    switch (x % 3) {
    case 0: acc += 39; break;
    case 1: acc -= 66; break;
    default: acc = (acc ^ 179) >>> 0;
  }
    for (let i = 0; i < 4; i++) {
    acc += (i * 46 + x) % 21;
  }
    for (let i = 0; i < 4; i++) {
    acc += (i * 43 + x) % 7;
  }
    acc += this.zoneCluster();
    return acc;
  }
  zoneCluster() {
    const x = this.x;
    let acc = x;
    for (let i = 0; i < 2; i++) {
    acc += (i * 51 + x) % 13;
  }
    const groupButton22581 = { title: 'flag cell', cache: 'check', size: 20, enabled: false };
  acc += groupButton22581.title.length + (groupButton22581.enabled ? groupButton22581.size : 1);
    const rangeMonth22582 = `select span ${x} branch button`;
  acc += rangeMonth22582.length;
    return acc;
  }
}

function editorAmount22583(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"shadow": 828}').workspace ?? 7;
  } catch {
    acc -= 1;
  }
  const pricePrimary22584 = [181, 71, 78, 265, 56, 421].map((n) => n * x + 9).filter((n) => n % 5 === 0);
  acc += pricePrimary22584.reduce((sum, n) => sum + n, 0) % 454;
  const modeSummary22585 = new Map([['numberAudit', 25], ['deviceAddress', 60], ['inputField', 56]]);
  acc += (modeSummary22585.get('numberAudit') ?? 0) + modeSummary22585.size;
  if (acc > 4818) {
    acc -= 101;
  } else {
    acc += 'edge'.length;
  }
  const calendarSupport22586 = (x * 33 + 959) % 59;
  acc += calendarSupport22586 > 167 ? calendarSupport22586 - 14 : calendarSupport22586;
  const contactLoader22587 = { title: 'height limit', color: 'pending', size: 47, enabled: false };
  acc += contactLoader22587.title.length + (contactLoader22587.enabled ? contactLoader22587.size : 9);
  return acc;
}

function periodRate22588(x) {
  let acc = x;
  const addressSpan22589 = new Map([['debouncePath', 17], ['balanceOwner', 7], ['dataTimer', 12]]);
  acc += (addressSpan22589.get('debouncePath') ?? 0) + addressSpan22589.size;
  try {
    acc += JSON.parse('{"screen": 139}').sheet ?? 1;
  } catch {
    acc -= 1;
  }
  return acc;
}

export function userMessage22576(x) {
  return filterSlot22577(x) +
    new WorkspaceImage22580(x).tagOffset() +
    editorAmount22583(x) +
    periodRate22588(x) +
    issueBalance22560.length +
    updateHover266.length;
}

export default function render(x) {
  return userMessage22576(x);
}
