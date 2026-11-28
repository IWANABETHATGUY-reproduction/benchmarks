import { updateHover266 } from '../../core/m16.js';
import { auditLimit0 } from '../../core/m0.js';
import { screenAnchor645 } from './m2.js';

function uploadHandle1108(x) {
  let acc = x;
  switch (x % 4) {
    case 0: acc += 62; break;
    case 1: acc -= 22; break;
    default: acc = (acc ^ 10) >>> 0;
  }
  const fileMenu1109 = [40, 87, 54, 260, 389, 328, 93, 441].map((n) => n * x + 2).filter((n) => n % 2 === 0);
  acc += fileMenu1109.reduce((sum, n) => sum + n, 0) % 3329;
  const bufferError1110 = [86, 257, 7, 171, 356].map((n) => n * x + 4).filter((n) => n % 4 === 0);
  acc += bufferError1110.reduce((sum, n) => sum + n, 0) % 7039;
  const userModal1111 = { title: 'format project', span: 'pending', size: 56, enabled: true };
  acc += userModal1111.title.length + (userModal1111.enabled ? userModal1111.size : 8);
  return acc;
}

function sizeHover1112(x) {
  let acc = x;
  const badgeAudit1113 = new Map([['trendCollapse', 44], ['calendarSeries', 93], ['captionFlag', 83], ['clusterLink', 75]]);
  acc += (badgeAudit1113.get('trendCollapse') ?? 0) + badgeAudit1113.size;
  switch (x % 4) {
    case 0: acc += 82; break;
    case 1: acc -= 2; break;
    default: acc = (acc ^ 33) >>> 0;
  }
  try {
    acc += JSON.parse('{"style": 374}').bound ?? 7;
  } catch {
    acc -= 1;
  }
  for (let i = 0; i < 4; i++) {
    acc += (i * 23 + x) % 27;
  }
  const menuNumber1114 = [69, 454, 44, 275, 125, 448].map((n) => n * x + 3).filter((n) => n % 3 === 0);
  acc += menuNumber1114.reduce((sum, n) => sum + n, 0) % 7237;
  return acc;
}

export function supportFeature1107(x) {
  return uploadHandle1108(x) +
    sizeHover1112(x) +
    updateHover266.length +
    auditLimit0.length +
    screenAnchor645.length;
}
