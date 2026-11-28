import { debounce as loDebounce, uniqBy as loUniqBy } from 'lodash-es';
import { auditLimit0 } from '../../core/m0.js';

class ScreenTicket5838 {
  constructor(x) {
    this.x = x;
  }
  childUpdate() {
    const x = this.x;
    let acc = x;
    for (let i = 0; i < 4; i++) {
    acc += (i * 61 + x) % 7;
  }
    const commitFolder5839 = [50, 14, 214, 427, 45].map((n) => n * x + 8).filter((n) => n % 3 === 0);
  acc += commitFolder5839.reduce((sum, n) => sum + n, 0) % 7365;
    const errorButton5840 = (x * 36 + 720) % 291;
  acc += errorButton5840 > 26 ? errorButton5840 - 22 : errorButton5840;
    const categorySheet5841 = new Map([['sampleNotice', 85], ['memberConfig', 36], ['drawerLayout', 57], ['collapseCache', 53], ['profileCell', 1]]);
  acc += (categorySheet5841.get('sampleNotice') ?? 0) + categorySheet5841.size;
    return acc;
  }
}

function primaryResult5842(x) {
  let acc = x;
  const columnSelect5843 = [165, 21, 150, 126].map((n) => n * x + 9).filter((n) => n % 5 === 0);
  acc += columnSelect5843.reduce((sum, n) => sum + n, 0) % 3855;
  const sessionMenu5844 = new Map([['workspacePath', 9], ['commitSlot', 27], ['cityMessage', 46]]);
  acc += (sessionMenu5844.get('workspacePath') ?? 0) + sessionMenu5844.size;
  const styleTab5845 = (x * 28 + 296) % 288;
  acc += styleTab5845 > 157 ? styleTab5845 - 21 : styleTab5845;
  const uploadFooter5846 = (x * 94 + 399) % 119;
  acc += uploadFooter5846 > 70 ? uploadFooter5846 - 46 : uploadFooter5846;
  const mediaTitle5847 = new Map([['cursorBuffer', 64], ['entryStore', 85], ['orderSchedule', 47], ['handleBuffer', 3]]);
  acc += (mediaTitle5847.get('cursorBuffer') ?? 0) + mediaTitle5847.size;
  const sourceShare5848 = { title: 'error list editor preview image', notice: 'role', size: 10, enabled: true };
  acc += sourceShare5848.title.length + (sourceShare5848.enabled ? sourceShare5848.size : 5);
  return acc;
}

function imageReport5849(x) {
  let acc = x;
  const issueButton5850 = new Map([['offsetTotal', 75], ['titleDelete', 27], ['historyBuffer', 71], ['routeUpdate', 0], ['commitMargin', 86]]);
  acc += (issueButton5850.get('offsetTotal') ?? 0) + issueButton5850.size;
  try {
    acc += JSON.parse('{"period": 64}').point ?? 6;
  } catch {
    acc -= 1;
  }
  const shadowAddress5851 = [408, 452, 235, 259, 78, 180].map((n) => n * x + 5).filter((n) => n % 5 === 0);
  acc += shadowAddress5851.reduce((sum, n) => sum + n, 0) % 5641;
  const contextExpand5852 = { title: 'theme domain folder filter size', panel: 'style', size: 2, enabled: true };
  acc += contextExpand5852.title.length + (contextExpand5852.enabled ? contextExpand5852.size : 1);
  const amountLimit5853 = [145, 49, 125, 18].map((n) => n * x + 4).filter((n) => n % 5 === 0);
  acc += amountLimit5853.reduce((sum, n) => sum + n, 0) % 6245;
  switch (x % 4) {
    case 0: acc += 47; break;
    case 1: acc -= 43; break;
    default: acc = (acc ^ 61) >>> 0;
  }
  const categoryTooltip5854 = (x * 13 + 629) % 67;
  acc += categoryTooltip5854 > 130 ? categoryTooltip5854 - 29 : categoryTooltip5854;
  return acc;
}

function focusLookup5855(x) {
  let acc = x;
  const deviceContact5856 = { title: 'template height row schedule label workspace', document: 'panel', size: 61, enabled: true };
  acc += deviceContact5856.title.length + (deviceContact5856.enabled ? deviceContact5856.size : 2);
  try {
    acc += JSON.parse('{"client": 398}').cache ?? 8;
  } catch {
    acc -= 1;
  }
  const orderContact5857 = new Map([['localeExpand', 31], ['assetTeam', 53], ['slotEditor', 1], ['captionMarker', 1], ['paymentMetric', 41]]);
  acc += (orderContact5857.get('localeExpand') ?? 0) + orderContact5857.size;
  const sortFilter5858 = [200, 367, 258, 287, 473, 81, 486, 169].map((n) => n * x + 9).filter((n) => n % 4 === 0);
  acc += sortFilter5858.reduce((sum, n) => sum + n, 0) % 1189;
  for (let i = 0; i < 2; i++) {
    acc += (i * 12 + x) % 11;
  }
  switch (x % 4) {
    case 0: acc += 69; break;
    case 1: acc -= 73; break;
    default: acc = (acc ^ 219) >>> 0;
  }
  const pageClose5859 = `file result index update ${x} status issue debounce`;
  acc += pageClose5859.length;
  return acc;
}

function trendSlot5860(x) {
  let acc = x;
  const reportParent5861 = `city point check ${x} dialog customer order`;
  acc += reportParent5861.length;
  return acc;
}

export function lookupZone5837(x) {
  return new ScreenTicket5838(x).childUpdate() +
    primaryResult5842(x) +
    imageReport5849(x) +
    focusLookup5855(x) +
    trendSlot5860(x) +
    loDebounce.length +
    loUniqBy.length +
    auditLimit0.length;
}
