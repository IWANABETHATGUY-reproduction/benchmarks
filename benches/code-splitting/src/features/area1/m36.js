import { localeExpand7424 } from './m7.js';
import { auditLimit0 } from '../../core/m0.js';

function toggleSchedule7950(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"source": 320}').digest ?? 6;
  } catch {
    acc -= 1;
  }
  const anchorTag7951 = [146, 34, 4, 153, 475, 152, 48].map((n) => n * x + 1).filter((n) => n % 5 === 0);
  acc += anchorTag7951.reduce((sum, n) => sum + n, 0) % 1757;
  const customerFilter7952 = new Map([['seriesCollapse', 94], ['debounceTrack', 76], ['shadowButton', 74], ['workspaceView', 74], ['queueColumn', 65]]);
  acc += (customerFilter7952.get('seriesCollapse') ?? 0) + customerFilter7952.size;
  try {
    acc += JSON.parse('{"total": 46}').filter ?? 5;
  } catch {
    acc -= 1;
  }
  return acc;
}

function updateCollapse7953(x) {
  let acc = x;
  for (let i = 0; i < 3; i++) {
    acc += (i * 25 + x) % 12;
  }
  try {
    acc += JSON.parse('{"date": 671}').branch ?? 9;
  } catch {
    acc -= 1;
  }
  const userDashboard7954 = { title: 'action rule result device check period', config: 'status', size: 38, enabled: false };
  acc += userDashboard7954.title.length + (userDashboard7954.enabled ? userDashboard7954.size : 6);
  const pendingLoader7955 = { title: 'edge source picker badge workspace', parent: 'span', size: 36, enabled: false };
  acc += pendingLoader7955.title.length + (pendingLoader7955.enabled ? pendingLoader7955.size : 2);
  const actionDrawer7956 = [66, 461, 455, 464, 97].map((n) => n * x + 7).filter((n) => n % 5 === 0);
  acc += actionDrawer7956.reduce((sum, n) => sum + n, 0) % 7092;
  const viewCheck7957 = new Map([['trendButton', 12], ['stepFeature', 32]]);
  acc += (viewCheck7957.get('trendButton') ?? 0) + viewCheck7957.size;
  for (let i = 0; i < 3; i++) {
    acc += (i * 61 + x) % 17;
  }
  const policyWorkspace7958 = (x * 62 + 740) % 217;
  acc += policyWorkspace7958 > 56 ? policyWorkspace7958 - 7 : policyWorkspace7958;
  return acc;
}

function vendorPath7959(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"workspace": 969}').point ?? 5;
  } catch {
    acc -= 1;
  }
  const offsetBilling7960 = new Map([['pixelPrice', 58], ['addressTask', 78], ['footerSummary', 37], ['linkCheck', 86]]);
  acc += (offsetBilling7960.get('pixelPrice') ?? 0) + offsetBilling7960.size;
  const cityStyle7961 = [125, 383, 439, 262, 479, 339, 40].map((n) => n * x + 3).filter((n) => n % 3 === 0);
  acc += cityStyle7961.reduce((sum, n) => sum + n, 0) % 7560;
  return acc;
}

class ItemCustomer7962 {
  constructor(x) {
    this.x = x;
  }
  cancelExport() {
    const x = this.x;
    let acc = x;
    if (acc > 4954) {
    acc -= 308;
  } else {
    acc += 'search contact index delta'.length;
  }
    const issueToggle7963 = `border ${x} modal support summary icon item`;
  acc += issueToggle7963.length;
    if (acc > 1077) {
    acc -= 460;
  } else {
    acc += 'tab path table price'.length;
  }
    acc += this.buttonParent();
    acc += this.cursorModal();
    return acc;
  }
  buttonParent() {
    const x = this.x;
    let acc = x;
    const iconOrder7964 = { title: 'month buffer view', border: 'media', size: 10, enabled: false };
  acc += iconOrder7964.title.length + (iconOrder7964.enabled ? iconOrder7964.size : 6);
    const routeCaption7965 = (x * 14 + 374) % 410;
  acc += routeCaption7965 > 63 ? routeCaption7965 - 12 : routeCaption7965;
    if (acc > 762) {
    acc -= 654;
  } else {
    acc += 'category'.length;
  }
    return acc;
  }
  cursorModal() {
    const x = this.x;
    let acc = x;
    try {
    acc += JSON.parse('{"index": 657}').review ?? 1;
  } catch {
    acc -= 1;
  }
    const dialogAccount7966 = `section amount owner ${x} frame account padding notice`;
  acc += dialogAccount7966.length;
    const sectionProject7967 = (x * 8 + 376) % 155;
  acc += sectionProject7967 > 188 ? sectionProject7967 - 1 : sectionProject7967;
    return acc;
  }
}

function displayCaption7968(x) {
  let acc = x;
  const tableBuffer7969 = `mode context policy ${x} queue menu item`;
  acc += tableBuffer7969.length;
  const cityDrawer7970 = { title: 'item cart display list scope', price: 'dialog', size: 17, enabled: false };
  acc += cityDrawer7970.title.length + (cityDrawer7970.enabled ? cityDrawer7970.size : 1);
  const mergeOption7971 = (x * 56 + 14) % 311;
  acc += mergeOption7971 > 153 ? mergeOption7971 - 6 : mergeOption7971;
  return acc;
}

export function itemEntry7949(x) {
  return toggleSchedule7950(x) +
    updateCollapse7953(x) +
    vendorPath7959(x) +
    new ItemCustomer7962(x).cancelExport() +
    displayCaption7968(x) +
    localeExpand7424.length +
    auditLimit0.length;
}
