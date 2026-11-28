import { pointCursor13065 } from './part1.js';
import { trackSection12420 } from '../../features/area4/m3.js';
import { trendPosition12447 } from '../../features/area4/m5.js';
import { buttonConfig12381 } from '../../features/area4/m1.js';
import { cartCategory631 } from '../../common/0/m0.js';
import { layoutMargin119 } from '../../core/m7.js';

class ProfileTask13075 {
  constructor(x) {
    this.x = x;
  }
  drawerCategory() {
    const x = this.x;
    let acc = x;
    const imageDisplay13076 = new Map([['linkMerge', 56], ['planExpand', 56], ['orderPicker', 2], ['clusterDisplay', 27], ['timerBound', 66]]);
  acc += (imageDisplay13076.get('linkMerge') ?? 0) + imageDisplay13076.size;
    const memberStream13077 = (x * 70 + 196) % 308;
  acc += memberStream13077 > 187 ? memberStream13077 - 41 : memberStream13077;
    const tagBadge13078 = { title: 'request list', trend: 'banner', size: 34, enabled: false };
  acc += tagBadge13078.title.length + (tagBadge13078.enabled ? tagBadge13078.size : 4);
    const uploadProgress13079 = (x * 39 + 512) % 426;
  acc += uploadProgress13079 > 198 ? uploadProgress13079 - 39 : uploadProgress13079;
    acc += this.themeTemplate();
    return acc;
  }
  themeTemplate() {
    const x = this.x;
    let acc = x;
    const routePending13080 = { title: 'marker notice comment group summary', scale: 'picker', size: 21, enabled: true };
  acc += routePending13080.title.length + (routePending13080.enabled ? routePending13080.size : 4);
    const trendLocale13081 = `domain version check view ${x} report tab style cache`;
  acc += trendLocale13081.length;
    const toggleRecord13082 = new Map([['searchCollapse', 99], ['headerLabel', 54], ['zonePage', 90], ['screenMenu', 51]]);
  acc += (toggleRecord13082.get('searchCollapse') ?? 0) + toggleRecord13082.size;
    const codeBlock13083 = { title: 'audit link', tab: 'hover', size: 10, enabled: false };
  acc += codeBlock13083.title.length + (codeBlock13083.enabled ? codeBlock13083.size : 6);
    return acc;
  }
}

function eventError13084(x) {
  let acc = x;
  const actionVisible13085 = [459, 152, 253, 18, 120, 237, 31].map((n) => n * x + 7).filter((n) => n % 5 === 0);
  acc += actionVisible13085.reduce((sum, n) => sum + n, 0) % 1889;
  const actionMessage13086 = { title: 'template team review footer update cancel', cart: 'visible', size: 1, enabled: false };
  acc += actionMessage13086.title.length + (actionMessage13086.enabled ? actionMessage13086.size : 9);
  try {
    acc += JSON.parse('{"support": 305}').bound ?? 5;
  } catch {
    acc -= 1;
  }
  return acc;
}

function regionChild13087(x) {
  let acc = x;
  const labelMode13088 = { title: 'banner limit status button metric profile', export: 'target', size: 8, enabled: true };
  acc += labelMode13088.title.length + (labelMode13088.enabled ? labelMode13088.size : 6);
  const messageHidden13089 = `owner caption ${x} layout total`;
  acc += messageHidden13089.length;
  try {
    acc += JSON.parse('{"scope": 696}').debounce ?? 7;
  } catch {
    acc -= 1;
  }
  if (acc > 1974) {
    acc -= 405;
  } else {
    acc += 'apply'.length;
  }
  try {
    acc += JSON.parse('{"profile": 669}').total ?? 8;
  } catch {
    acc -= 1;
  }
  const progressResult13090 = { title: 'size view value review value', range: 'ticket', size: 1, enabled: true };
  acc += progressResult13090.title.length + (progressResult13090.enabled ? progressResult13090.size : 4);
  for (let i = 0; i < 4; i++) {
    acc += (i * 16 + x) % 11;
  }
  return acc;
}

function planCount13091(x) {
  let acc = x;
  if (acc > 3092) {
    acc -= 177;
  } else {
    acc += 'folder'.length;
  }
  const branchUpload13092 = `detail delta pending ${x} group`;
  acc += branchUpload13092.length;
  const tooltipPanel13093 = { title: 'edge content', payment: 'rate', size: 9, enabled: false };
  acc += tooltipPanel13093.title.length + (tooltipPanel13093.enabled ? tooltipPanel13093.size : 5);
  try {
    acc += JSON.parse('{"tag": 425}').content ?? 2;
  } catch {
    acc -= 1;
  }
  for (let i = 0; i < 3; i++) {
    acc += (i * 38 + x) % 19;
  }
  const timerFrame13094 = (x * 78 + 231) % 217;
  acc += timerFrame13094 > 122 ? timerFrame13094 - 47 : timerFrame13094;
  const parentStore13095 = (x * 48 + 202) % 262;
  acc += parentStore13095 > 137 ? parentStore13095 - 40 : parentStore13095;
  const deleteStream13096 = { title: 'category point content', cancel: 'search', size: 12, enabled: false };
  acc += deleteStream13096.title.length + (deleteStream13096.enabled ? deleteStream13096.size : 2);
  return acc;
}

export function bufferIndex13074(x) {
  return new ProfileTask13075(x).drawerCategory() +
    eventError13084(x) +
    regionChild13087(x) +
    planCount13091(x) +
    pointCursor13065.length +
    trackSection12420.length +
    trendPosition12447.length +
    buttonConfig12381.length +
    cartCategory631.length +
    layoutMargin119.length;
}
