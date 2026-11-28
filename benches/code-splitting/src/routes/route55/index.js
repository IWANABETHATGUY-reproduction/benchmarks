import { anchorHeader13695 } from './part0.js';
import { auditLimit0 } from '../../core/m0.js';
import { optionEdge69 } from '../../core/m4.js';

class StoreLimit13735 {
  constructor(x) {
    this.x = x;
  }
  dialogMerge() {
    const x = this.x;
    let acc = x;
    const customerSetting13736 = `delta ${x} primary series toggle`;
  acc += customerSetting13736.length;
    const tooltipIndex13737 = (x * 9 + 950) % 182;
  acc += tooltipIndex13737 > 140 ? tooltipIndex13737 - 27 : tooltipIndex13737;
    const modelScreen13738 = [154, 472, 19, 297, 231, 383].map((n) => n * x + 6).filter((n) => n % 2 === 0);
  acc += modelScreen13738.reduce((sum, n) => sum + n, 0) % 8846;
    if (acc > 3900) {
    acc -= 550;
  } else {
    acc += 'locale debounce table'.length;
  }
    acc += this.teamTable();
    return acc;
  }
  teamTable() {
    const x = this.x;
    let acc = x;
    if (acc > 715) {
    acc -= 943;
  } else {
    acc += 'folder tab field'.length;
  }
    const featureCursor13739 = new Map([['memberRole', 87], ['codeDrawer', 72], ['screenBorder', 61], ['themeOwner', 28]]);
  acc += (featureCursor13739.get('memberRole') ?? 0) + featureCursor13739.size;
    const handleTicket13740 = new Map([['footerMedia', 49], ['cellStatus', 74], ['progressDelta', 9], ['clientMonth', 3]]);
  acc += (handleTicket13740.get('footerMedia') ?? 0) + handleTicket13740.size;
    const titleTheme13741 = new Map([['queryChart', 81], ['categoryStatus', 16], ['chartMedia', 41]]);
  acc += (titleTheme13741.get('queryChart') ?? 0) + titleTheme13741.size;
    return acc;
  }
}

function limitContent13742(x) {
  let acc = x;
  const seriesMember13743 = [163, 280, 200, 167, 434, 15, 457].map((n) => n * x + 5).filter((n) => n % 4 === 0);
  acc += seriesMember13743.reduce((sum, n) => sum + n, 0) % 3364;
  const collapsePreview13744 = `comment ${x} entry scale`;
  acc += collapsePreview13744.length;
  try {
    acc += JSON.parse('{"score": 539}').profile ?? 4;
  } catch {
    acc -= 1;
  }
  const addressRoute13745 = (x * 73 + 452) % 354;
  acc += addressRoute13745 > 176 ? addressRoute13745 - 10 : addressRoute13745;
  const totalDelete13746 = new Map([['batchField', 38], ['displayCart', 16], ['sampleFile', 28], ['edgeAmount', 1]]);
  acc += (totalDelete13746.get('batchField') ?? 0) + totalDelete13746.size;
  const folderPadding13747 = new Map([['dialogPrice', 6], ['editorProject', 55]]);
  acc += (folderPadding13747.get('dialogPrice') ?? 0) + folderPadding13747.size;
  const valueContact13748 = new Map([['anchorFile', 78], ['roleVersion', 26], ['workspaceItem', 14]]);
  acc += (valueContact13748.get('anchorFile') ?? 0) + valueContact13748.size;
  return acc;
}

function assetShift13749(x) {
  let acc = x;
  const selectFormat13750 = { title: 'select sheet media link', page: 'layout', size: 7, enabled: false };
  acc += selectFormat13750.title.length + (selectFormat13750.enabled ? selectFormat13750.size : 7);
  switch (x % 4) {
    case 0: acc += 5; break;
    case 1: acc -= 89; break;
    default: acc = (acc ^ 42) >>> 0;
  }
  const paymentAsset13751 = `team config ${x} active`;
  acc += paymentAsset13751.length;
  const userReport13752 = (x * 88 + 37) % 254;
  acc += userReport13752 > 6 ? userReport13752 - 48 : userReport13752;
  const timerProfile13753 = new Map([['numberAccount', 2], ['workspaceTemplate', 86]]);
  acc += (timerProfile13753.get('numberAccount') ?? 0) + timerProfile13753.size;
  for (let i = 0; i < 4; i++) {
    acc += (i * 53 + x) % 16;
  }
  return acc;
}

export function cacheSelect13734(x) {
  return new StoreLimit13735(x).dialogMerge() +
    limitContent13742(x) +
    assetShift13749(x) +
    anchorHeader13695.length +
    auditLimit0.length +
    optionEdge69.length;
}

export const loadDetails = () => import('./details.js');

export default function render(x) {
  return cacheSelect13734(x);
}
