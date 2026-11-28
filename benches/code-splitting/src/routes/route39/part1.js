import { columnTrend11494 } from './part2.js';
import { balanceRole10835 } from '../../features/area3/m16.js';
import { channelCache10590 } from '../../features/area3/m2.js';

function batchCancel11513(x) {
  let acc = x;
  const dataBalance11514 = new Map([['configChannel', 22], ['badgeDomain', 23], ['vendorColumn', 76], ['cacheTab', 87], ['roleCheck', 70]]);
  acc += (dataBalance11514.get('configChannel') ?? 0) + dataBalance11514.size;
  const themeShare11515 = [371, 275, 286, 285, 408, 293, 106].map((n) => n * x + 6).filter((n) => n % 4 === 0);
  acc += themeShare11515.reduce((sum, n) => sum + n, 0) % 4343;
  const badgeRequest11516 = [65, 387, 337, 32].map((n) => n * x + 6).filter((n) => n % 2 === 0);
  acc += badgeRequest11516.reduce((sum, n) => sum + n, 0) % 3771;
  const hiddenClient11517 = (x * 62 + 527) % 468;
  acc += hiddenClient11517 > 191 ? hiddenClient11517 - 3 : hiddenClient11517;
  const folderRate11518 = new Map([['deleteCache', 72], ['sheetLoader', 56], ['pathInvoice', 66]]);
  acc += (folderRate11518.get('deleteCache') ?? 0) + folderRate11518.size;
  switch (x % 3) {
    case 0: acc += 62; break;
    case 1: acc -= 17; break;
    default: acc = (acc ^ 77) >>> 0;
  }
  return acc;
}

class RoleParam11519 {
  constructor(x) {
    this.x = x;
  }
  mergeSlot() {
    const x = this.x;
    let acc = x;
    const primaryRow11520 = { title: 'point hover data sort', score: 'input', size: 15, enabled: true };
  acc += primaryRow11520.title.length + (primaryRow11520.enabled ? primaryRow11520.size : 5);
    const labelPanel11521 = `zone ${x} feature tag path schedule`;
  acc += labelPanel11521.length;
    for (let i = 0; i < 3; i++) {
    acc += (i * 62 + x) % 15;
  }
    const branchView11522 = (x * 74 + 960) % 489;
  acc += branchView11522 > 78 ? branchView11522 - 2 : branchView11522;
    acc += this.cacheHeight();
    return acc;
  }
  cacheHeight() {
    const x = this.x;
    let acc = x;
    const emailData11523 = new Map([['contactButton', 72], ['labelThread', 93], ['channelHeight', 78], ['framePicker', 8]]);
  acc += (emailData11523.get('contactButton') ?? 0) + emailData11523.size;
    const timerToggle11524 = `batch ${x} data detail shadow`;
  acc += timerToggle11524.length;
    const issueSelect11525 = [498, 336, 294, 222].map((n) => n * x + 5).filter((n) => n % 3 === 0);
  acc += issueSelect11525.reduce((sum, n) => sum + n, 0) % 7954;
    const commitRate11526 = `hidden badge ${x} channel client style padding`;
  acc += commitRate11526.length;
    return acc;
  }
}

function customerTab11527(x) {
  let acc = x;
  if (acc > 3075) {
    acc -= 458;
  } else {
    acc += 'event rule'.length;
  }
  const digestMode11528 = { title: 'context value loader data', focus: 'action', size: 3, enabled: false };
  acc += digestMode11528.title.length + (digestMode11528.enabled ? digestMode11528.size : 9);
  const commentCustomer11529 = (x * 95 + 32) % 87;
  acc += commentCustomer11529 > 102 ? commentCustomer11529 - 32 : commentCustomer11529;
  const pointList11530 = new Map([['drawerDocument', 39], ['pathDialog', 14]]);
  acc += (pointList11530.get('drawerDocument') ?? 0) + pointList11530.size;
  const pointPopup11531 = { title: 'export metric link modal padding parent', upload: 'error', size: 47, enabled: false };
  acc += pointPopup11531.title.length + (pointPopup11531.enabled ? pointPopup11531.size : 8);
  return acc;
}

function widthClient11532(x) {
  let acc = x;
  for (let i = 0; i < 2; i++) {
    acc += (i * 49 + x) % 9;
  }
  return acc;
}

export function primarySupport11512(x) {
  return batchCancel11513(x) +
    new RoleParam11519(x).mergeSlot() +
    customerTab11527(x) +
    widthClient11532(x) +
    columnTrend11494.length +
    balanceRole10835.length +
    channelCache10590.length;
}
