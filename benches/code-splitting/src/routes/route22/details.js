import { paymentIcon7330 } from '../../features/area1/m0.js';

function tabAudit8789(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"role": 298}').edge ?? 3;
  } catch {
    acc -= 1;
  }
  const sizeLayout8790 = `month workspace ${x} input`;
  acc += sizeLayout8790.length;
  if (acc > 1151) {
    acc -= 703;
  } else {
    acc += 'client'.length;
  }
  try {
    acc += JSON.parse('{"update": 12}').source ?? 3;
  } catch {
    acc -= 1;
  }
  try {
    acc += JSON.parse('{"cart": 537}').data ?? 7;
  } catch {
    acc -= 1;
  }
  const modelLocale8791 = new Map([['dashboardDrawer', 32], ['cursorError', 19], ['paddingSource', 88], ['borderExpand', 4]]);
  acc += (modelLocale8791.get('dashboardDrawer') ?? 0) + modelLocale8791.size;
  return acc;
}

function inputMerge8792(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"zone": 407}').icon ?? 3;
  } catch {
    acc -= 1;
  }
  switch (x % 3) {
    case 0: acc += 27; break;
    case 1: acc -= 56; break;
    default: acc = (acc ^ 142) >>> 0;
  }
  if (acc > 4190) {
    acc -= 215;
  } else {
    acc += 'cursor'.length;
  }
  return acc;
}

function positionModel8793(x) {
  let acc = x;
  const issueContext8794 = [278, 337, 458, 85, 496, 30, 467, 492].map((n) => n * x + 2).filter((n) => n % 5 === 0);
  acc += issueContext8794.reduce((sum, n) => sum + n, 0) % 790;
  const tabContext8795 = [135, 109, 90, 74, 136].map((n) => n * x + 8).filter((n) => n % 4 === 0);
  acc += tabContext8795.reduce((sum, n) => sum + n, 0) % 176;
  const storeOrder8796 = [53, 418, 461, 191, 240, 336].map((n) => n * x + 2).filter((n) => n % 3 === 0);
  acc += storeOrder8796.reduce((sum, n) => sum + n, 0) % 3971;
  for (let i = 0; i < 4; i++) {
    acc += (i * 8 + x) % 27;
  }
  return acc;
}

function listView8797(x) {
  let acc = x;
  const edgeTab8798 = `file margin account domain mode ${x} debounce delete mode screen`;
  acc += edgeTab8798.length;
  const exportPayment8799 = `policy error ${x} summary size`;
  acc += exportPayment8799.length;
  try {
    acc += JSON.parse('{"mode": 160}').input ?? 8;
  } catch {
    acc -= 1;
  }
  const stepDrawer8800 = [456, 87, 191].map((n) => n * x + 3).filter((n) => n % 4 === 0);
  acc += stepDrawer8800.reduce((sum, n) => sum + n, 0) % 8068;
  return acc;
}

function sortDigest8801(x) {
  let acc = x;
  if (acc > 2429) {
    acc -= 749;
  } else {
    acc += 'layout footer'.length;
  }
  const commitComment8802 = `collapse debounce locale region ${x} entry param`;
  acc += commitComment8802.length;
  const dashboardCard8803 = `template step rate target marker ${x} code modal path`;
  acc += dashboardCard8803.length;
  const trendTooltip8804 = { title: 'share folder query trend account', locale: 'position', size: 24, enabled: false };
  acc += trendTooltip8804.title.length + (trendTooltip8804.enabled ? trendTooltip8804.size : 8);
  return acc;
}

class ActiveCart8805 {
  constructor(x) {
    this.x = x;
  }
  shareClose() {
    const x = this.x;
    let acc = x;
    const collapseLocale8806 = new Map([['closeRange', 70], ['childHeight', 36]]);
  acc += (collapseLocale8806.get('closeRange') ?? 0) + collapseLocale8806.size;
    if (acc > 710) {
    acc -= 574;
  } else {
    acc += 'value city'.length;
  }
    switch (x % 3) {
    case 0: acc += 83; break;
    case 1: acc -= 40; break;
    default: acc = (acc ^ 132) >>> 0;
  }
    for (let i = 0; i < 2; i++) {
    acc += (i * 54 + x) % 29;
  }
    if (acc > 3184) {
    acc -= 555;
  } else {
    acc += 'debounce'.length;
  }
    return acc;
  }
}

function exportConfig8807(x) {
  let acc = x;
  const issueData8808 = (x * 66 + 585) % 490;
  acc += issueData8808 > 5 ? issueData8808 - 14 : issueData8808;
  return acc;
}

export function dialogFilter8788(x) {
  return tabAudit8789(x) +
    inputMerge8792(x) +
    positionModel8793(x) +
    listView8797(x) +
    sortDigest8801(x) +
    new ActiveCart8805(x).shareClose() +
    exportConfig8807(x) +
    paymentIcon7330.length;
}
