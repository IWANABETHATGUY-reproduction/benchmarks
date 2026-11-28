import { styleClose17514 } from './m2.js';
import { timerTab17506 } from './m1.js';
import { tagFlag130 } from '../../core/m8.js';
import { buttonUpdate653 } from '../../common/0/m3.js';

function footerPadding17632(x) {
  let acc = x;
  for (let i = 0; i < 3; i++) {
    acc += (i * 24 + x) % 21;
  }
  const ticketChild17633 = new Map([['localeToken', 96], ['customerQuery', 66], ['eventContent', 23], ['sheetTimer', 15]]);
  acc += (ticketChild17633.get('localeToken') ?? 0) + ticketChild17633.size;
  const pointAudit17634 = new Map([['detailCustomer', 55], ['tokenPrimary', 13]]);
  acc += (pointAudit17634.get('detailCustomer') ?? 0) + pointAudit17634.size;
  const fileCancel17635 = (x * 39 + 552) % 159;
  acc += fileCancel17635 > 198 ? fileCancel17635 - 8 : fileCancel17635;
  const footerDialog17636 = new Map([['mediaBadge', 56], ['balanceUpload', 28]]);
  acc += (footerDialog17636.get('mediaBadge') ?? 0) + footerDialog17636.size;
  const batchIcon17637 = { title: 'folder target dashboard height', export: 'member', size: 44, enabled: true };
  acc += batchIcon17637.title.length + (batchIcon17637.enabled ? batchIcon17637.size : 6);
  const periodPoint17638 = new Map([['visibleVisible', 39], ['cellLookup', 52], ['quotaNumber', 16]]);
  acc += (periodPoint17638.get('visibleVisible') ?? 0) + periodPoint17638.size;
  const rowProfile17639 = new Map([['sourceDialog', 2], ['filterModal', 81]]);
  acc += (rowProfile17639.get('sourceDialog') ?? 0) + rowProfile17639.size;
  const offsetHandle17640 = [335, 0, 289, 158, 435, 307, 7].map((n) => n * x + 7).filter((n) => n % 3 === 0);
  acc += offsetHandle17640.reduce((sum, n) => sum + n, 0) % 5414;
  return acc;
}

function menuComment17641(x) {
  let acc = x;
  const tableFlag17642 = `preview collapse ${x} folder result icon setting`;
  acc += tableFlag17642.length;
  if (acc > 228) {
    acc -= 234;
  } else {
    acc += 'score'.length;
  }
  const styleEmail17643 = [473, 82, 125, 101].map((n) => n * x + 3).filter((n) => n % 5 === 0);
  acc += styleEmail17643.reduce((sum, n) => sum + n, 0) % 6485;
  const focusChild17644 = new Map([['cityLoader', 22], ['sheetLookup', 9]]);
  acc += (focusChild17644.get('cityLoader') ?? 0) + focusChild17644.size;
  return acc;
}

class IssueDialog17645 {
  constructor(x) {
    this.x = x;
  }
  itemToggle() {
    const x = this.x;
    let acc = x;
    const modelTicket17646 = `section lookup metric email hover ${x} target report modal field badge`;
  acc += modelTicket17646.length;
    return acc;
  }
}

export function shiftSize17631(x) {
  return footerPadding17632(x) +
    menuComment17641(x) +
    new IssueDialog17645(x).itemToggle() +
    styleClose17514.length +
    timerTab17506.length +
    tagFlag130.length +
    buttonUpdate653.length;
}
