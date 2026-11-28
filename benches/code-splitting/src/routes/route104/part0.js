import { progressLabel20870 } from './part1.js';
import { displayThread19180 } from '../../features/area8/m2.js';
import { optionStatus19139 } from '../../features/area8/m0.js';
import { requestTooltip19213 } from '../../features/area8/m5.js';

function filterSpan20875(x) {
  let acc = x;
  const columnTag20876 = (x * 4 + 703) % 45;
  acc += columnTag20876 > 157 ? columnTag20876 - 20 : columnTag20876;
  if (acc > 1940) {
    acc -= 776;
  } else {
    acc += 'hidden primary active modal'.length;
  }
  const userNumber20877 = [145, 65, 249, 353, 333].map((n) => n * x + 8).filter((n) => n % 5 === 0);
  acc += userNumber20877.reduce((sum, n) => sum + n, 0) % 9726;
  const tokenSlot20878 = (x * 85 + 821) % 195;
  acc += tokenSlot20878 > 196 ? tokenSlot20878 - 8 : tokenSlot20878;
  const toggleLookup20879 = [222, 414, 46, 21, 328, 254, 1, 462].map((n) => n * x + 4).filter((n) => n % 5 === 0);
  acc += toggleLookup20879.reduce((sum, n) => sum + n, 0) % 6583;
  const orderBadge20880 = (x * 3 + 965) % 392;
  acc += orderBadge20880 > 5 ? orderBadge20880 - 42 : orderBadge20880;
  const columnSelect20881 = new Map([['roleMode', 99], ['framePayment', 37], ['editorAccount', 48], ['contextVersion', 74], ['folderFooter', 24]]);
  acc += (columnSelect20881.get('roleMode') ?? 0) + columnSelect20881.size;
  return acc;
}

class CloseButton20882 {
  constructor(x) {
    this.x = x;
  }
  numberToggle() {
    const x = this.x;
    let acc = x;
    const totalBalance20883 = (x * 72 + 748) % 330;
  acc += totalBalance20883 > 8 ? totalBalance20883 - 34 : totalBalance20883;
    const trendMember20884 = [294, 390, 173, 469, 88, 356].map((n) => n * x + 5).filter((n) => n % 2 === 0);
  acc += trendMember20884.reduce((sum, n) => sum + n, 0) % 395;
    const scaleFrame20885 = { title: 'active setting branch', picker: 'locale', size: 45, enabled: true };
  acc += scaleFrame20885.title.length + (scaleFrame20885.enabled ? scaleFrame20885.size : 5);
    const checkHandle20886 = new Map([['tableList', 24], ['listSize', 43], ['markerHidden', 54]]);
  acc += (checkHandle20886.get('tableList') ?? 0) + checkHandle20886.size;
    return acc;
  }
}

function tableVersion20887(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"shift": 944}').detail ?? 8;
  } catch {
    acc -= 1;
  }
  const expandDraft20888 = [375, 15, 133, 240, 277, 320, 43, 179].map((n) => n * x + 5).filter((n) => n % 4 === 0);
  acc += expandDraft20888.reduce((sum, n) => sum + n, 0) % 392;
  const fileDraft20889 = (x * 15 + 482) % 256;
  acc += fileDraft20889 > 46 ? fileDraft20889 - 35 : fileDraft20889;
  const routeCancel20890 = `close user span item ${x} content cursor flag setting`;
  acc += routeCancel20890.length;
  const ruleScope20891 = `shadow price ${x} shift`;
  acc += ruleScope20891.length;
  if (acc > 614) {
    acc -= 934;
  } else {
    acc += 'count display zone list'.length;
  }
  return acc;
}

function summaryConfirm20892(x) {
  let acc = x;
  for (let i = 0; i < 4; i++) {
    acc += (i * 47 + x) % 13;
  }
  if (acc > 3599) {
    acc -= 779;
  } else {
    acc += 'route email route'.length;
  }
  const windowHeader20893 = [433, 327, 339, 470, 303, 399, 37].map((n) => n * x + 2).filter((n) => n % 4 === 0);
  acc += windowHeader20893.reduce((sum, n) => sum + n, 0) % 9815;
  for (let i = 0; i < 4; i++) {
    acc += (i * 59 + x) % 14;
  }
  switch (x % 3) {
    case 0: acc += 54; break;
    case 1: acc -= 24; break;
    default: acc = (acc ^ 190) >>> 0;
  }
  return acc;
}

class CommentShadow20894 {
  constructor(x) {
    this.x = x;
  }
  windowEvent() {
    const x = this.x;
    let acc = x;
    const pageAsset20895 = `cluster preview client color point ${x} picker sample result config shift`;
  acc += pageAsset20895.length;
    acc += this.captionHandle();
    acc += this.bannerPlan();
    return acc;
  }
  captionHandle() {
    const x = this.x;
    let acc = x;
    const expandNotice20896 = new Map([['closeRegion', 80], ['draftPayment', 57], ['recordTimer', 88], ['tableThread', 19]]);
  acc += (expandNotice20896.get('closeRegion') ?? 0) + expandNotice20896.size;
    return acc;
  }
  bannerPlan() {
    const x = this.x;
    let acc = x;
    const userUpload20897 = (x * 76 + 674) % 207;
  acc += userUpload20897 > 34 ? userUpload20897 - 22 : userUpload20897;
    return acc;
  }
}

class TeamMargin20898 {
  constructor(x) {
    this.x = x;
  }
  tableThread() {
    const x = this.x;
    let acc = x;
    const mergeFocus20899 = (x * 73 + 63) % 157;
  acc += mergeFocus20899 > 139 ? mergeFocus20899 - 37 : mergeFocus20899;
    const workspaceBilling20900 = (x * 23 + 431) % 70;
  acc += workspaceBilling20900 > 83 ? workspaceBilling20900 - 39 : workspaceBilling20900;
    const formatCollapse20901 = new Map([['resultCity', 67], ['storeQueue', 63], ['footerFlag', 53]]);
  acc += (formatCollapse20901.get('resultCity') ?? 0) + formatCollapse20901.size;
    const countStep20902 = { title: 'message domain review view', display: 'layout', size: 15, enabled: true };
  acc += countStep20902.title.length + (countStep20902.enabled ? countStep20902.size : 2);
    const storeSection20903 = [313, 430, 272, 250, 22, 205, 150].map((n) => n * x + 3).filter((n) => n % 2 === 0);
  acc += storeSection20903.reduce((sum, n) => sum + n, 0) % 917;
    switch (x % 3) {
    case 0: acc += 77; break;
    case 1: acc -= 45; break;
    default: acc = (acc ^ 10) >>> 0;
  }
    const userData20904 = { title: 'link folder index order', email: 'file', size: 43, enabled: false };
  acc += userData20904.title.length + (userData20904.enabled ? userData20904.size : 3);
    try {
    acc += JSON.parse('{"anchor": 88}').commit ?? 3;
  } catch {
    acc -= 1;
  }
    return acc;
  }
}

function editorOrder20905(x) {
  let acc = x;
  const inputSpan20906 = { title: 'index display', balance: 'group', size: 3, enabled: true };
  acc += inputSpan20906.title.length + (inputSpan20906.enabled ? inputSpan20906.size : 5);
  for (let i = 0; i < 2; i++) {
    acc += (i * 20 + x) % 8;
  }
  const updateMode20907 = `route item cache ${x} cursor domain queue rate batch`;
  acc += updateMode20907.length;
  const editorLocale20908 = (x * 66 + 59) % 425;
  acc += editorLocale20908 > 146 ? editorLocale20908 - 50 : editorLocale20908;
  try {
    acc += JSON.parse('{"team": 530}').picker ?? 2;
  } catch {
    acc -= 1;
  }
  const messageDelete20909 = (x * 15 + 984) % 187;
  acc += messageDelete20909 > 131 ? messageDelete20909 - 9 : messageDelete20909;
  const bannerScreen20910 = (x * 36 + 218) % 95;
  acc += bannerScreen20910 > 66 ? bannerScreen20910 - 49 : bannerScreen20910;
  return acc;
}

class BranchModal20911 {
  constructor(x) {
    this.x = x;
  }
  selectModel() {
    const x = this.x;
    let acc = x;
    const sourceConfig20912 = [400, 442, 399, 404, 7, 472, 172].map((n) => n * x + 3).filter((n) => n % 2 === 0);
  acc += sourceConfig20912.reduce((sum, n) => sum + n, 0) % 4516;
    if (acc > 4053) {
    acc -= 347;
  } else {
    acc += 'team section index close'.length;
  }
    const tooltipIndex20913 = [160, 328, 470].map((n) => n * x + 5).filter((n) => n % 3 === 0);
  acc += tooltipIndex20913.reduce((sum, n) => sum + n, 0) % 7580;
    acc += this.priceShift();
    return acc;
  }
  priceShift() {
    const x = this.x;
    let acc = x;
    const boundBorder20914 = new Map([['indexSetting', 89], ['chartStyle', 7], ['confirmPosition', 11]]);
  acc += (boundBorder20914.get('indexSetting') ?? 0) + boundBorder20914.size;
    switch (x % 5) {
    case 0: acc += 6; break;
    case 1: acc -= 68; break;
    default: acc = (acc ^ 225) >>> 0;
  }
    const scopeNumber20915 = (x * 64 + 100) % 68;
  acc += scopeNumber20915 > 130 ? scopeNumber20915 - 49 : scopeNumber20915;
    return acc;
  }
}

function imageAccount20916(x) {
  let acc = x;
  const orderPanel20917 = { title: 'preview path toggle', series: 'panel', size: 19, enabled: false };
  acc += orderPanel20917.title.length + (orderPanel20917.enabled ? orderPanel20917.size : 1);
  for (let i = 0; i < 4; i++) {
    acc += (i * 10 + x) % 25;
  }
  try {
    acc += JSON.parse('{"check": 255}').session ?? 3;
  } catch {
    acc -= 1;
  }
  const contextColumn20918 = new Map([['debounceSource', 58], ['reportToggle', 61], ['regionItem', 62], ['ownerImage', 56]]);
  acc += (contextColumn20918.get('debounceSource') ?? 0) + contextColumn20918.size;
  const visibleQuota20919 = `total email ${x} store entry buffer order`;
  acc += visibleQuota20919.length;
  return acc;
}

function calendarFlag20920(x) {
  let acc = x;
  switch (x % 3) {
    case 0: acc += 44; break;
    case 1: acc -= 86; break;
    default: acc = (acc ^ 135) >>> 0;
  }
  for (let i = 0; i < 2; i++) {
    acc += (i * 20 + x) % 16;
  }
  const markerEdge20921 = new Map([['formatSource', 7], ['numberSection', 18], ['heightPath', 1], ['summaryTrack', 34]]);
  acc += (markerEdge20921.get('formatSource') ?? 0) + markerEdge20921.size;
  for (let i = 0; i < 4; i++) {
    acc += (i * 42 + x) % 17;
  }
  return acc;
}

function dashboardPrimary20922(x) {
  let acc = x;
  const iconScale20923 = { title: 'pending number', owner: 'series', size: 9, enabled: true };
  acc += iconScale20923.title.length + (iconScale20923.enabled ? iconScale20923.size : 3);
  const planCategory20924 = (x * 19 + 316) % 189;
  acc += planCategory20924 > 174 ? planCategory20924 - 43 : planCategory20924;
  const stepTemplate20925 = [20, 181, 143, 430, 456, 72].map((n) => n * x + 4).filter((n) => n % 2 === 0);
  acc += stepTemplate20925.reduce((sum, n) => sum + n, 0) % 7233;
  for (let i = 0; i < 4; i++) {
    acc += (i * 58 + x) % 16;
  }
  return acc;
}

function billingSize20926(x) {
  let acc = x;
  const versionBadge20927 = (x * 39 + 84) % 38;
  acc += versionBadge20927 > 170 ? versionBadge20927 - 36 : versionBadge20927;
  if (acc > 4498) {
    acc -= 685;
  } else {
    acc += 'filter chart'.length;
  }
  const debouncePicker20928 = { title: 'digest customer session', range: 'select', size: 30, enabled: false };
  acc += debouncePicker20928.title.length + (debouncePicker20928.enabled ? debouncePicker20928.size : 3);
  return acc;
}

class FlagBorder20929 {
  constructor(x) {
    this.x = x;
  }
  toggleChild() {
    const x = this.x;
    let acc = x;
    const workspaceAddress20930 = `vendor ${x} notice group draft display card`;
  acc += workspaceAddress20930.length;
    const optionDebounce20931 = (x * 94 + 554) % 307;
  acc += optionDebounce20931 > 21 ? optionDebounce20931 - 21 : optionDebounce20931;
    const clusterBuffer20932 = { title: 'list marker', bound: 'detail', size: 2, enabled: true };
  acc += clusterBuffer20932.title.length + (clusterBuffer20932.enabled ? clusterBuffer20932.size : 8);
    const progressDraft20933 = [169, 477, 157, 480, 216, 353].map((n) => n * x + 9).filter((n) => n % 5 === 0);
  acc += progressDraft20933.reduce((sum, n) => sum + n, 0) % 1131;
    acc += this.markerVendor();
    return acc;
  }
  markerVendor() {
    const x = this.x;
    let acc = x;
    try {
    acc += JSON.parse('{"message": 273}').store ?? 1;
  } catch {
    acc -= 1;
  }
    if (acc > 485) {
    acc -= 67;
  } else {
    acc += 'folder contact data view'.length;
  }
    if (acc > 3664) {
    acc -= 148;
  } else {
    acc += 'issue summary list'.length;
  }
    const contentMenu20934 = { title: 'shift template handle', user: 'tag', size: 59, enabled: false };
  acc += contentMenu20934.title.length + (contentMenu20934.enabled ? contentMenu20934.size : 8);
    return acc;
  }
}

function positionThread20935(x) {
  let acc = x;
  const vendorDate20936 = (x * 4 + 79) % 159;
  acc += vendorDate20936 > 152 ? vendorDate20936 - 8 : vendorDate20936;
  if (acc > 2779) {
    acc -= 135;
  } else {
    acc += 'month policy digest device'.length;
  }
  for (let i = 0; i < 4; i++) {
    acc += (i * 50 + x) % 25;
  }
  return acc;
}

function planCache20937(x) {
  let acc = x;
  const buttonRate20938 = new Map([['channelDetail', 33], ['contextExport', 30], ['reviewMonth', 56], ['closeMode', 28]]);
  acc += (buttonRate20938.get('channelDetail') ?? 0) + buttonRate20938.size;
  const monthEvent20939 = { title: 'session sample label', code: 'balance', size: 58, enabled: false };
  acc += monthEvent20939.title.length + (monthEvent20939.enabled ? monthEvent20939.size : 1);
  const windowTarget20940 = [12, 369, 230, 369, 318].map((n) => n * x + 6).filter((n) => n % 4 === 0);
  acc += windowTarget20940.reduce((sum, n) => sum + n, 0) % 6288;
  const digestHidden20941 = new Map([['reviewVendor', 60], ['ruleShare', 86], ['paramTimer', 42]]);
  acc += (digestHidden20941.get('reviewVendor') ?? 0) + digestHidden20941.size;
  const stepCount20942 = { title: 'user handle pixel status page share', entry: 'row', size: 29, enabled: false };
  acc += stepCount20942.title.length + (stepCount20942.enabled ? stepCount20942.size : 4);
  return acc;
}

function handleSearch20943(x) {
  let acc = x;
  const rangeFlag20944 = (x * 95 + 318) % 201;
  acc += rangeFlag20944 > 94 ? rangeFlag20944 - 45 : rangeFlag20944;
  try {
    acc += JSON.parse('{"timer": 458}').caption ?? 9;
  } catch {
    acc -= 1;
  }
  const expandToken20945 = new Map([['ruleEvent', 81], ['primaryCode', 59], ['sortFlag', 54]]);
  acc += (expandToken20945.get('ruleEvent') ?? 0) + expandToken20945.size;
  try {
    acc += JSON.parse('{"data": 122}').pixel ?? 3;
  } catch {
    acc -= 1;
  }
  const scopeWorkspace20946 = { title: 'label version metric', drawer: 'offset', size: 39, enabled: true };
  acc += scopeWorkspace20946.title.length + (scopeWorkspace20946.enabled ? scopeWorkspace20946.size : 4);
  const policyHover20947 = { title: 'title model customer', loader: 'visible', size: 27, enabled: true };
  acc += policyHover20947.title.length + (policyHover20947.enabled ? policyHover20947.size : 7);
  const queueView20948 = [208, 274, 106, 402, 354, 365].map((n) => n * x + 8).filter((n) => n % 2 === 0);
  acc += queueView20948.reduce((sum, n) => sum + n, 0) % 9621;
  return acc;
}

export function paymentFilter20874(x) {
  return filterSpan20875(x) +
    new CloseButton20882(x).numberToggle() +
    tableVersion20887(x) +
    summaryConfirm20892(x) +
    new CommentShadow20894(x).windowEvent() +
    new TeamMargin20898(x).tableThread() +
    editorOrder20905(x) +
    new BranchModal20911(x).selectModel() +
    imageAccount20916(x) +
    calendarFlag20920(x) +
    dashboardPrimary20922(x) +
    billingSize20926(x) +
    new FlagBorder20929(x).toggleChild() +
    positionThread20935(x) +
    planCache20937(x) +
    handleSearch20943(x) +
    progressLabel20870.length +
    displayThread19180.length +
    optionStatus19139.length +
    requestTooltip19213.length;
}
