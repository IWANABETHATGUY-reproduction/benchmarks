import { reviewWidth26444 } from './m2.js';
import { indexSize26431 } from './m1.js';
import { auditLimit0 } from '../../core/m0.js';
import { contentUser926 } from '../../common/0/m22.js';

function imageContact26681(x) {
  let acc = x;
  const lookupVisible26682 = new Map([['scheduleHistory', 57], ['hiddenGroup', 80], ['handleComment', 70], ['cityDrawer', 47], ['pricePrice', 68]]);
  acc += (lookupVisible26682.get('scheduleHistory') ?? 0) + lookupVisible26682.size;
  const ruleZone26683 = (x * 8 + 194) % 245;
  acc += ruleZone26683 > 46 ? ruleZone26683 - 36 : ruleZone26683;
  for (let i = 0; i < 3; i++) {
    acc += (i * 27 + x) % 10;
  }
  const noticePrice26684 = new Map([['targetColumn', 13], ['queueSection', 91], ['policyMember', 72], ['trendTitle', 29]]);
  acc += (noticePrice26684.get('targetColumn') ?? 0) + noticePrice26684.size;
  return acc;
}

export function linkDisplay26680(x) {
  return imageContact26681(x) +
    reviewWidth26444.length +
    indexSize26431.length +
    auditLimit0.length +
    contentUser926.length;
}
