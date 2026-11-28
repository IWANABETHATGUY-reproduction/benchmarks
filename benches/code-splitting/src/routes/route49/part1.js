import { commitApply13164 } from './part2.js';
import { groupContact12372 } from '../../features/area4/m0.js';
import { deleteCollapse12652 } from '../../features/area4/m19.js';
import { screenAnchor645 } from '../../common/0/m2.js';

function assetLabel13186(x) {
  let acc = x;
  switch (x % 3) {
    case 0: acc += 18; break;
    case 1: acc -= 32; break;
    default: acc = (acc ^ 144) >>> 0;
  }
  const monthDevice13187 = new Map([['lookupClient', 46], ['issueRange', 29], ['tableDrawer', 71]]);
  acc += (monthDevice13187.get('lookupClient') ?? 0) + monthDevice13187.size;
  switch (x % 5) {
    case 0: acc += 73; break;
    case 1: acc -= 59; break;
    default: acc = (acc ^ 81) >>> 0;
  }
  const workspaceCalendar13188 = [245, 434, 287, 24, 31, 268].map((n) => n * x + 5).filter((n) => n % 4 === 0);
  acc += workspaceCalendar13188.reduce((sum, n) => sum + n, 0) % 7225;
  switch (x % 4) {
    case 0: acc += 88; break;
    case 1: acc -= 5; break;
    default: acc = (acc ^ 56) >>> 0;
  }
  return acc;
}

function commentActive13189(x) {
  let acc = x;
  const tooltipBanner13190 = (x * 22 + 384) % 145;
  acc += tooltipBanner13190 > 76 ? tooltipBanner13190 - 10 : tooltipBanner13190;
  for (let i = 0; i < 2; i++) {
    acc += (i * 36 + x) % 20;
  }
  for (let i = 0; i < 4; i++) {
    acc += (i * 37 + x) % 9;
  }
  const settingValue13191 = [77, 279, 325, 283, 340, 271, 310].map((n) => n * x + 8).filter((n) => n % 3 === 0);
  acc += settingValue13191.reduce((sum, n) => sum + n, 0) % 6272;
  for (let i = 0; i < 2; i++) {
    acc += (i * 4 + x) % 31;
  }
  return acc;
}

class HandleTrend13192 {
  constructor(x) {
    this.x = x;
  }
  rangeInput() {
    const x = this.x;
    let acc = x;
    const queueCollapse13193 = `branch width ${x} zone context total`;
  acc += queueCollapse13193.length;
    const cacheDebounce13194 = new Map([['bannerWidth', 88], ['flagLocale', 28], ['spanFlag', 97], ['domainCommit', 45], ['actionPath', 38]]);
  acc += (cacheDebounce13194.get('bannerWidth') ?? 0) + cacheDebounce13194.size;
    switch (x % 3) {
    case 0: acc += 69; break;
    case 1: acc -= 23; break;
    default: acc = (acc ^ 222) >>> 0;
  }
    if (acc > 4460) {
    acc -= 656;
  } else {
    acc += 'error series ticket'.length;
  }
    const tooltipFocus13195 = new Map([['displayPolicy', 7], ['dialogShare', 60], ['draftBilling', 80]]);
  acc += (tooltipFocus13195.get('displayPolicy') ?? 0) + tooltipFocus13195.size;
    if (acc > 3830) {
    acc -= 270;
  } else {
    acc += 'cell'.length;
  }
    const pixelPage13196 = new Map([['messageView', 65], ['drawerSchedule', 26], ['uploadClose', 99], ['pathScreen', 4], ['debounceBanner', 19]]);
  acc += (pixelPage13196.get('messageView') ?? 0) + pixelPage13196.size;
    const blockEdge13197 = new Map([['visibleUpload', 11], ['accountToggle', 73], ['eventUser', 17], ['frameRegion', 31]]);
  acc += (blockEdge13197.get('visibleUpload') ?? 0) + blockEdge13197.size;
    return acc;
  }
}

function visibleSchedule13198(x) {
  let acc = x;
  if (acc > 3669) {
    acc -= 962;
  } else {
    acc += 'merge chart'.length;
  }
  const handleLink13199 = `device code order ${x} image`;
  acc += handleLink13199.length;
  for (let i = 0; i < 4; i++) {
    acc += (i * 11 + x) % 31;
  }
  const previewLimit13200 = [183, 247, 137, 444, 268].map((n) => n * x + 4).filter((n) => n % 3 === 0);
  acc += previewLimit13200.reduce((sum, n) => sum + n, 0) % 1645;
  const screenAddress13201 = { title: 'link hidden handle support domain number', item: 'link', size: 17, enabled: false };
  acc += screenAddress13201.title.length + (screenAddress13201.enabled ? screenAddress13201.size : 2);
  const trackSlot13202 = (x * 95 + 777) % 350;
  acc += trackSlot13202 > 79 ? trackSlot13202 - 6 : trackSlot13202;
  const childAddress13203 = new Map([['sheetChart', 96], ['scoreBorder', 61], ['parentSample', 64], ['displayStore', 36]]);
  acc += (childAddress13203.get('sheetChart') ?? 0) + childAddress13203.size;
  return acc;
}

function titleFooter13204(x) {
  let acc = x;
  const resultBorder13205 = (x * 63 + 47) % 373;
  acc += resultBorder13205 > 187 ? resultBorder13205 - 13 : resultBorder13205;
  const drawerRow13206 = [433, 77, 117, 390].map((n) => n * x + 4).filter((n) => n % 4 === 0);
  acc += drawerRow13206.reduce((sum, n) => sum + n, 0) % 6483;
  const quotaVersion13207 = (x * 39 + 67) % 103;
  acc += quotaVersion13207 > 90 ? quotaVersion13207 - 18 : quotaVersion13207;
  if (acc > 1201) {
    acc -= 984;
  } else {
    acc += 'ticket support footer'.length;
  }
  const bufferUpdate13208 = new Map([['rowStep', 92], ['expandFile', 28], ['featureVersion', 75], ['groupContent', 9], ['exportDraft', 52]]);
  acc += (bufferUpdate13208.get('rowStep') ?? 0) + bufferUpdate13208.size;
  try {
    acc += JSON.parse('{"support": 769}').color ?? 4;
  } catch {
    acc -= 1;
  }
  try {
    acc += JSON.parse('{"sort": 239}').drawer ?? 1;
  } catch {
    acc -= 1;
  }
  const dialogLayout13209 = [84, 333, 442, 350, 82, 281, 85].map((n) => n * x + 7).filter((n) => n % 4 === 0);
  acc += dialogLayout13209.reduce((sum, n) => sum + n, 0) % 7647;
  const loaderRegion13210 = (x * 32 + 103) % 269;
  acc += loaderRegion13210 > 48 ? loaderRegion13210 - 39 : loaderRegion13210;
  return acc;
}

function headerWidth13211(x) {
  let acc = x;
  if (acc > 1346) {
    acc -= 316;
  } else {
    acc += 'device'.length;
  }
  const headerCaption13212 = (x * 94 + 947) % 114;
  acc += headerCaption13212 > 158 ? headerCaption13212 - 41 : headerCaption13212;
  const hoverQuota13213 = `sheet apply offset close ${x} feature support limit`;
  acc += hoverQuota13213.length;
  const batchTarget13214 = (x * 78 + 15) % 80;
  acc += batchTarget13214 > 48 ? batchTarget13214 - 22 : batchTarget13214;
  const trendChart13215 = new Map([['statusGroup', 59], ['childBorder', 87], ['visibleStatus', 24], ['limitDialog', 43]]);
  acc += (trendChart13215.get('statusGroup') ?? 0) + trendChart13215.size;
  switch (x % 3) {
    case 0: acc += 89; break;
    case 1: acc -= 15; break;
    default: acc = (acc ^ 1) >>> 0;
  }
  const sampleEvent13216 = { title: 'block button cache sample dialog apply', report: 'range', size: 50, enabled: false };
  acc += sampleEvent13216.title.length + (sampleEvent13216.enabled ? sampleEvent13216.size : 2);
  const tagRow13217 = new Map([['closeActive', 80], ['reviewTab', 51], ['orderCheck', 52]]);
  acc += (tagRow13217.get('closeActive') ?? 0) + tagRow13217.size;
  return acc;
}

function themeFormat13218(x) {
  let acc = x;
  const pendingEditor13219 = { title: 'panel check margin address', filter: 'param', size: 28, enabled: true };
  acc += pendingEditor13219.title.length + (pendingEditor13219.enabled ? pendingEditor13219.size : 6);
  const settingButton13220 = { title: 'document format title', layout: 'audit', size: 53, enabled: false };
  acc += settingButton13220.title.length + (settingButton13220.enabled ? settingButton13220.size : 9);
  const policyAudit13221 = new Map([['themeFrame', 99], ['cancelComment', 53]]);
  acc += (policyAudit13221.get('themeFrame') ?? 0) + policyAudit13221.size;
  const groupPanel13222 = [82, 139, 120, 134, 311].map((n) => n * x + 9).filter((n) => n % 2 === 0);
  acc += groupPanel13222.reduce((sum, n) => sum + n, 0) % 1743;
  return acc;
}

function edgeBound13223(x) {
  let acc = x;
  const emailTotal13224 = `confirm width audit channel ${x} display billing`;
  acc += emailTotal13224.length;
  const menuActive13225 = { title: 'field tag display lookup score progress', cell: 'param', size: 3, enabled: true };
  acc += menuActive13225.title.length + (menuActive13225.enabled ? menuActive13225.size : 9);
  if (acc > 2864) {
    acc -= 705;
  } else {
    acc += 'path'.length;
  }
  try {
    acc += JSON.parse('{"apply": 507}').size ?? 8;
  } catch {
    acc -= 1;
  }
  try {
    acc += JSON.parse('{"summary": 776}').chart ?? 5;
  } catch {
    acc -= 1;
  }
  const updateExpand13226 = [156, 96, 74, 141].map((n) => n * x + 6).filter((n) => n % 5 === 0);
  acc += updateExpand13226.reduce((sum, n) => sum + n, 0) % 2851;
  const monthHidden13227 = new Map([['actionLookup', 87], ['activeToken', 6], ['expandExpand', 48], ['exportCancel', 87]]);
  acc += (monthHidden13227.get('actionLookup') ?? 0) + monthHidden13227.size;
  switch (x % 5) {
    case 0: acc += 34; break;
    case 1: acc -= 37; break;
    default: acc = (acc ^ 240) >>> 0;
  }
  return acc;
}

function applyData13228(x) {
  let acc = x;
  const parentPoint13229 = (x * 85 + 528) % 26;
  acc += parentPoint13229 > 46 ? parentPoint13229 - 30 : parentPoint13229;
  const positionCard13230 = [128, 64, 214, 67, 182, 60, 276, 499].map((n) => n * x + 6).filter((n) => n % 5 === 0);
  acc += positionCard13230.reduce((sum, n) => sum + n, 0) % 5551;
  if (acc > 4136) {
    acc -= 803;
  } else {
    acc += 'list data'.length;
  }
  const frameTeam13231 = (x * 15 + 739) % 460;
  acc += frameTeam13231 > 194 ? frameTeam13231 - 35 : frameTeam13231;
  switch (x % 5) {
    case 0: acc += 20; break;
    case 1: acc -= 25; break;
    default: acc = (acc ^ 149) >>> 0;
  }
  const focusSize13232 = new Map([['inputBranch', 72], ['groupReport', 78]]);
  acc += (focusSize13232.get('inputBranch') ?? 0) + focusSize13232.size;
  const debounceMerge13233 = `field filter city ${x} file path column`;
  acc += debounceMerge13233.length;
  return acc;
}

function memberPage13234(x) {
  let acc = x;
  for (let i = 0; i < 2; i++) {
    acc += (i * 58 + x) % 14;
  }
  return acc;
}

export function scaleTotal13185(x) {
  return assetLabel13186(x) +
    commentActive13189(x) +
    new HandleTrend13192(x).rangeInput() +
    visibleSchedule13198(x) +
    titleFooter13204(x) +
    headerWidth13211(x) +
    themeFormat13218(x) +
    edgeBound13223(x) +
    applyData13228(x) +
    memberPage13234(x) +
    commitApply13164.length +
    groupContact12372.length +
    deleteCollapse12652.length +
    screenAnchor645.length;
}
