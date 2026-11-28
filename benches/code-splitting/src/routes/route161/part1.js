import { cityStore29262 } from './part2.js';
import { projectSearch28433 } from '../../features/area13/m11.js';
import { cityRegion28360 } from '../../features/area13/m6.js';
import { layoutMargin119 } from '../../core/m7.js';

function focusCaption29283(x) {
  let acc = x;
  const boundLabel29284 = `border ${x} visible content`;
  acc += boundLabel29284.length;
  const listHandle29285 = `session period progress rate progress ${x} banner review month path member`;
  acc += listHandle29285.length;
  if (acc > 1718) {
    acc -= 513;
  } else {
    acc += 'result thread image edge'.length;
  }
  return acc;
}

function frameOwner29286(x) {
  let acc = x;
  const groupDomain29287 = `offset device scale cluster ${x} check child cancel support`;
  acc += groupDomain29287.length;
  const supportRule29288 = (x * 73 + 614) % 76;
  acc += supportRule29288 > 33 ? supportRule29288 - 37 : supportRule29288;
  for (let i = 0; i < 4; i++) {
    acc += (i * 52 + x) % 21;
  }
  const positionRecord29289 = { title: 'quota calendar card plan', editor: 'export', size: 45, enabled: false };
  acc += positionRecord29289.title.length + (positionRecord29289.enabled ? positionRecord29289.size : 6);
  if (acc > 2716) {
    acc -= 300;
  } else {
    acc += 'active'.length;
  }
  switch (x % 4) {
    case 0: acc += 79; break;
    case 1: acc -= 67; break;
    default: acc = (acc ^ 31) >>> 0;
  }
  return acc;
}

function previewBanner29290(x) {
  let acc = x;
  const billingPolicy29291 = new Map([['requestDrawer', 17], ['pathThread', 18], ['filterClose', 11], ['hoverShift', 59], ['shiftAccount', 0]]);
  acc += (billingPolicy29291.get('requestDrawer') ?? 0) + billingPolicy29291.size;
  for (let i = 0; i < 2; i++) {
    acc += (i * 55 + x) % 8;
  }
  for (let i = 0; i < 3; i++) {
    acc += (i * 35 + x) % 26;
  }
  const reviewHandle29292 = (x * 65 + 245) % 457;
  acc += reviewHandle29292 > 172 ? reviewHandle29292 - 12 : reviewHandle29292;
  const slotPosition29293 = new Map([['loaderSection', 46], ['featureSpan', 76], ['settingCancel', 0], ['columnLabel', 35]]);
  acc += (slotPosition29293.get('loaderSection') ?? 0) + slotPosition29293.size;
  for (let i = 0; i < 3; i++) {
    acc += (i * 48 + x) % 8;
  }
  const sourceBound29294 = new Map([['progressFocus', 63], ['hiddenBatch', 80], ['activeParent', 33], ['handleSheet', 91], ['sourceSize', 51]]);
  acc += (sourceBound29294.get('progressFocus') ?? 0) + sourceBound29294.size;
  if (acc > 4633) {
    acc -= 863;
  } else {
    acc += 'price request'.length;
  }
  const bufferTable29295 = `caption share quota ${x} height buffer`;
  acc += bufferTable29295.length;
  return acc;
}

function popupQuery29296(x) {
  let acc = x;
  const eventData29297 = [188, 74, 261, 353, 414, 359, 340, 468].map((n) => n * x + 7).filter((n) => n % 2 === 0);
  acc += eventData29297.reduce((sum, n) => sum + n, 0) % 5106;
  const optionRecord29298 = [61, 181, 12, 294, 135, 3].map((n) => n * x + 6).filter((n) => n % 5 === 0);
  acc += optionRecord29298.reduce((sum, n) => sum + n, 0) % 1601;
  for (let i = 0; i < 2; i++) {
    acc += (i * 19 + x) % 9;
  }
  const windowCode29299 = new Map([['dataPadding', 0], ['ownerGroup', 88], ['filterMetric', 92], ['documentImage', 79], ['reportDashboard', 33]]);
  acc += (windowCode29299.get('dataPadding') ?? 0) + windowCode29299.size;
  for (let i = 0; i < 2; i++) {
    acc += (i * 45 + x) % 19;
  }
  return acc;
}

function branchCell29300(x) {
  let acc = x;
  for (let i = 0; i < 3; i++) {
    acc += (i * 65 + x) % 27;
  }
  try {
    acc += JSON.parse('{"label": 751}').window ?? 9;
  } catch {
    acc -= 1;
  }
  const configSchedule29301 = { title: 'scale label path action comment parent', input: 'flag', size: 20, enabled: false };
  acc += configSchedule29301.title.length + (configSchedule29301.enabled ? configSchedule29301.size : 6);
  const errorButton29302 = new Map([['messageWorkspace', 9], ['messageProgress', 28], ['windowTab', 54], ['popupContext', 98]]);
  acc += (errorButton29302.get('messageWorkspace') ?? 0) + errorButton29302.size;
  return acc;
}

export function queueFocus29282(x) {
  return focusCaption29283(x) +
    frameOwner29286(x) +
    previewBanner29290(x) +
    popupQuery29296(x) +
    branchCell29300(x) +
    cityStore29262.length +
    projectSearch28433.length +
    cityRegion28360.length +
    layoutMargin119.length;
}
