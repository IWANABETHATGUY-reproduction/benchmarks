import { partition as loPartition } from 'lodash-es';
import { countComment139 } from '../../core/m9.js';
import { auditLimit0 } from '../../core/m0.js';
import { buttonUpdate653 } from './m3.js';

function mediaSource1026(x) {
  let acc = x;
  const activeTitle1027 = [437, 48, 481].map((n) => n * x + 4).filter((n) => n % 2 === 0);
  acc += activeTitle1027.reduce((sum, n) => sum + n, 0) % 2332;
  const draftTeam1028 = `timer store city batch ${x} range rate`;
  acc += draftTeam1028.length;
  if (acc > 4691) {
    acc -= 698;
  } else {
    acc += 'margin theme'.length;
  }
  const formatCaption1029 = [319, 240, 444, 206, 417, 162, 419].map((n) => n * x + 1).filter((n) => n % 3 === 0);
  acc += formatCaption1029.reduce((sum, n) => sum + n, 0) % 7043;
  return acc;
}

class PeriodLocale1030 {
  constructor(x) {
    this.x = x;
  }
  spanRow() {
    const x = this.x;
    let acc = x;
    const displayInvoice1031 = [68, 242, 166, 94, 449].map((n) => n * x + 2).filter((n) => n % 2 === 0);
  acc += displayInvoice1031.reduce((sum, n) => sum + n, 0) % 1704;
    acc += this.parentTheme();
    acc += this.clusterIndex();
    return acc;
  }
  parentTheme() {
    const x = this.x;
    let acc = x;
    const recordBanner1032 = `loader drawer context ${x} ticket limit`;
  acc += recordBanner1032.length;
    return acc;
  }
  clusterIndex() {
    const x = this.x;
    let acc = x;
    const historySheet1033 = `index pending client ${x} step target event flag`;
  acc += historySheet1033.length;
    return acc;
  }
}

function layoutMargin1034(x) {
  let acc = x;
  const hoverTooltip1035 = new Map([['itemIcon', 0], ['tooltipUser', 37], ['scheduleUser', 18], ['cartResult', 99], ['numberShare', 91]]);
  acc += (hoverTooltip1035.get('itemIcon') ?? 0) + hoverTooltip1035.size;
  return acc;
}

export function dateLocale1025(x) {
  return mediaSource1026(x) +
    new PeriodLocale1030(x).spanRow() +
    layoutMargin1034(x) +
    loPartition.length +
    countComment139.length +
    auditLimit0.length +
    buttonUpdate653.length;
}
