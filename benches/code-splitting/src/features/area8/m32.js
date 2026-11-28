import { map as rxMap, fromEvent as rxFromEvent } from 'rxjs';
import { auditLimit0 } from '../../core/m0.js';

function captionHover19689(x) {
  let acc = x;
  const trendFormat19690 = `height layout ${x} query dialog`;
  acc += trendFormat19690.length;
  if (acc > 4909) {
    acc -= 398;
  } else {
    acc += 'active device customer share'.length;
  }
  const visibleOrder19691 = [138, 466, 361, 211].map((n) => n * x + 5).filter((n) => n % 3 === 0);
  acc += visibleOrder19691.reduce((sum, n) => sum + n, 0) % 6286;
  const valuePrimary19692 = new Map([['roleTarget', 1], ['totalNotice', 62]]);
  acc += (valuePrimary19692.get('roleTarget') ?? 0) + valuePrimary19692.size;
  const paddingSort19693 = { title: 'notice context file', payment: 'owner', size: 25, enabled: true };
  acc += paddingSort19693.title.length + (paddingSort19693.enabled ? paddingSort19693.size : 5);
  return acc;
}

function colorCaption19694(x) {
  let acc = x;
  const emailCollapse19695 = { title: 'code history message invoice team', detail: 'summary', size: 58, enabled: true };
  acc += emailCollapse19695.title.length + (emailCollapse19695.enabled ? emailCollapse19695.size : 6);
  switch (x % 4) {
    case 0: acc += 13; break;
    case 1: acc -= 93; break;
    default: acc = (acc ^ 184) >>> 0;
  }
  for (let i = 0; i < 4; i++) {
    acc += (i * 21 + x) % 9;
  }
  const searchApply19696 = { title: 'view label expand schedule size store', edge: 'label', size: 2, enabled: false };
  acc += searchApply19696.title.length + (searchApply19696.enabled ? searchApply19696.size : 3);
  return acc;
}

class SettingCount19697 {
  constructor(x) {
    this.x = x;
  }
  anchorBanner() {
    const x = this.x;
    let acc = x;
    if (acc > 1250) {
    acc -= 719;
  } else {
    acc += 'media search'.length;
  }
    acc += this.targetEdge();
    acc += this.sortDetail();
    return acc;
  }
  targetEdge() {
    const x = this.x;
    let acc = x;
    const routeBatch19698 = new Map([['panelBranch', 13], ['queueProgress', 90], ['featureFlag', 85], ['footerAmount', 35], ['reviewTitle', 97]]);
  acc += (routeBatch19698.get('panelBranch') ?? 0) + routeBatch19698.size;
    return acc;
  }
  sortDetail() {
    const x = this.x;
    let acc = x;
    const ownerDisplay19699 = (x * 60 + 519) % 221;
  acc += ownerDisplay19699 > 98 ? ownerDisplay19699 - 10 : ownerDisplay19699;
    return acc;
  }
}

function expandHeader19700(x) {
  let acc = x;
  const rowTask19701 = { title: 'scope digest width', total: 'store', size: 59, enabled: false };
  acc += rowTask19701.title.length + (rowTask19701.enabled ? rowTask19701.size : 5);
  if (acc > 1648) {
    acc -= 271;
  } else {
    acc += 'route domain result quota'.length;
  }
  if (acc > 4970) {
    acc -= 212;
  } else {
    acc += 'version policy index'.length;
  }
  const codeDisplay19702 = (x * 57 + 919) % 397;
  acc += codeDisplay19702 > 137 ? codeDisplay19702 - 24 : codeDisplay19702;
  const taskHover19703 = `digest handle popup confirm ${x} sample range banner position span`;
  acc += taskHover19703.length;
  const assetCheck19704 = (x * 40 + 326) % 66;
  acc += assetCheck19704 > 54 ? assetCheck19704 - 10 : assetCheck19704;
  try {
    acc += JSON.parse('{"primary": 14}').anchor ?? 9;
  } catch {
    acc -= 1;
  }
  return acc;
}

function buttonRule19705(x) {
  let acc = x;
  if (acc > 2597) {
    acc -= 704;
  } else {
    acc += 'locale'.length;
  }
  const visibleProgress19706 = (x * 12 + 999) % 477;
  acc += visibleProgress19706 > 118 ? visibleProgress19706 - 34 : visibleProgress19706;
  return acc;
}

export function shadowLabel19688(x) {
  return captionHover19689(x) +
    colorCaption19694(x) +
    new SettingCount19697(x).anchorBanner() +
    expandHeader19700(x) +
    buttonRule19705(x) +
    rxMap.length +
    rxFromEvent.length +
    auditLimit0.length;
}
