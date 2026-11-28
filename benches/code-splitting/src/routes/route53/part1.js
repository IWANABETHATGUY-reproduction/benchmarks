import { badgeSource13518 } from './part2.js';
import { paramBilling12723 } from '../../features/area4/m24.js';
import { groupContact12372 } from '../../features/area4/m0.js';
import { pendingStore12966 } from '../../features/area4/m38.js';
import { ticketPoint12404 } from '../../features/area4/m2.js';
import { heightResult1431 } from '../../common/1/m59.js';
import { layoutMargin119 } from '../../core/m7.js';

class CodeBorder13541 {
  constructor(x) {
    this.x = x;
  }
  periodScope() {
    const x = this.x;
    let acc = x;
    const sizeContact13542 = `session plan email ${x} address`;
  acc += sizeContact13542.length;
    const frameCity13543 = new Map([['memberModel', 4], ['displayIssue', 32]]);
  acc += (frameCity13543.get('memberModel') ?? 0) + frameCity13543.size;
    if (acc > 2250) {
    acc -= 902;
  } else {
    acc += 'collapse'.length;
  }
    const groupMargin13544 = { title: 'handle image client record', member: 'queue', size: 12, enabled: false };
  acc += groupMargin13544.title.length + (groupMargin13544.enabled ? groupMargin13544.size : 4);
    const tagActive13545 = new Map([['sizeVendor', 94], ['shadowCustomer', 28], ['columnContent', 78], ['sortHeader', 13]]);
  acc += (tagActive13545.get('sizeVendor') ?? 0) + tagActive13545.size;
    const taskPoint13546 = `task ${x} batch section`;
  acc += taskPoint13546.length;
    const edgeError13547 = `loader ${x} editor`;
  acc += edgeError13547.length;
    const footerMember13548 = new Map([['rateUpload', 6], ['userAction', 44], ['workspaceApply', 44], ['optionRole', 5]]);
  acc += (footerMember13548.get('rateUpload') ?? 0) + footerMember13548.size;
    const sizeVendor13549 = { title: 'width invoice contact image page', order: 'cursor', size: 28, enabled: true };
  acc += sizeVendor13549.title.length + (sizeVendor13549.enabled ? sizeVendor13549.size : 1);
    return acc;
  }
}

class PositionBanner13550 {
  constructor(x) {
    this.x = x;
  }
  childSlot() {
    const x = this.x;
    let acc = x;
    switch (x % 4) {
    case 0: acc += 40; break;
    case 1: acc -= 87; break;
    default: acc = (acc ^ 226) >>> 0;
  }
    for (let i = 0; i < 4; i++) {
    acc += (i * 43 + x) % 25;
  }
    const localeMember13551 = new Map([['fieldSetting', 32], ['noticeResult', 76], ['orderCard', 60], ['trackSummary', 11]]);
  acc += (localeMember13551.get('fieldSetting') ?? 0) + localeMember13551.size;
    return acc;
  }
}

export function requestUser13540(x) {
  return new CodeBorder13541(x).periodScope() +
    new PositionBanner13550(x).childSlot() +
    badgeSource13518.length +
    paramBilling12723.length +
    groupContact12372.length +
    pendingStore12966.length +
    ticketPoint12404.length +
    heightResult1431.length +
    layoutMargin119.length;
}
