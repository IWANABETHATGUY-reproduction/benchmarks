import { teamMode21853 } from './part3.js';
import { statusLabel21277 } from '../../features/area9/m2.js';
import { domainBadge21248 } from '../../features/area9/m0.js';
import { categoryHeight21263 } from '../../features/area9/m1.js';
import { settingPrimary728 } from '../../common/0/m10.js';
import { confirmSlot53 } from '../../core/m3.js';

class TableChild21860 {
  constructor(x) {
    this.x = x;
  }
  pathDrawer() {
    const x = this.x;
    let acc = x;
    const viewTab21861 = [164, 220, 405].map((n) => n * x + 3).filter((n) => n % 3 === 0);
  acc += viewTab21861.reduce((sum, n) => sum + n, 0) % 3365;
    if (acc > 1484) {
    acc -= 55;
  } else {
    acc += 'audit block search channel'.length;
  }
    const edgeTotal21862 = `ticket upload page export batch ${x} queue`;
  acc += edgeTotal21862.length;
    return acc;
  }
}

function noticeField21863(x) {
  let acc = x;
  const uploadShadow21864 = [65, 244, 74, 343, 159, 16].map((n) => n * x + 5).filter((n) => n % 5 === 0);
  acc += uploadShadow21864.reduce((sum, n) => sum + n, 0) % 6936;
  const edgeCell21865 = `slot sheet ${x} action status folder`;
  acc += edgeCell21865.length;
  const menuImage21866 = (x * 60 + 782) % 259;
  acc += menuImage21866 > 163 ? menuImage21866 - 26 : menuImage21866;
  try {
    acc += JSON.parse('{"param": 880}').city ?? 1;
  } catch {
    acc -= 1;
  }
  return acc;
}

export function slotFormat21859(x) {
  return new TableChild21860(x).pathDrawer() +
    noticeField21863(x) +
    teamMode21853.length +
    statusLabel21277.length +
    domainBadge21248.length +
    categoryHeight21263.length +
    settingPrimary728.length +
    confirmSlot53.length;
}
