import { layoutMargin119 } from '../../core/m7.js';

function sizeLocale14481(x) {
  let acc = x;
  if (acc > 2619) {
    acc -= 836;
  } else {
    acc += 'message'.length;
  }
  const issueMessage14482 = [421, 164, 345, 203, 27, 292, 442].map((n) => n * x + 6).filter((n) => n % 2 === 0);
  acc += issueMessage14482.reduce((sum, n) => sum + n, 0) % 9377;
  switch (x % 5) {
    case 0: acc += 30; break;
    case 1: acc -= 98; break;
    default: acc = (acc ^ 219) >>> 0;
  }
  for (let i = 0; i < 3; i++) {
    acc += (i * 69 + x) % 20;
  }
  return acc;
}

function rateSample14483(x) {
  let acc = x;
  if (acc > 3272) {
    acc -= 637;
  } else {
    acc += 'ticket format target group'.length;
  }
  switch (x % 4) {
    case 0: acc += 87; break;
    case 1: acc -= 42; break;
    default: acc = (acc ^ 128) >>> 0;
  }
  if (acc > 4507) {
    acc -= 394;
  } else {
    acc += 'sheet feature'.length;
  }
  return acc;
}

function regionBatch14484(x) {
  let acc = x;
  switch (x % 3) {
    case 0: acc += 54; break;
    case 1: acc -= 73; break;
    default: acc = (acc ^ 56) >>> 0;
  }
  const requestRecord14485 = new Map([['groupTrend', 30], ['imageBlock', 34], ['widthCluster', 82], ['captionChart', 19]]);
  acc += (requestRecord14485.get('groupTrend') ?? 0) + requestRecord14485.size;
  const statusLayout14486 = [379, 466, 134, 182, 56, 143].map((n) => n * x + 5).filter((n) => n % 3 === 0);
  acc += statusLayout14486.reduce((sum, n) => sum + n, 0) % 1896;
  const modeRoute14487 = `delete image model ${x} loader window media button field`;
  acc += modeRoute14487.length;
  const displayTag14488 = { title: 'billing primary customer list padding contact', queue: 'commit', size: 57, enabled: true };
  acc += displayTag14488.title.length + (displayTag14488.enabled ? displayTag14488.size : 3);
  if (acc > 1371) {
    acc -= 147;
  } else {
    acc += 'margin param rule action'.length;
  }
  const mergeIssue14489 = { title: 'rate collapse audit client', rule: 'picker', size: 8, enabled: false };
  acc += mergeIssue14489.title.length + (mergeIssue14489.enabled ? mergeIssue14489.size : 1);
  return acc;
}

function amountWindow14490(x) {
  let acc = x;
  switch (x % 5) {
    case 0: acc += 68; break;
    case 1: acc -= 47; break;
    default: acc = (acc ^ 33) >>> 0;
  }
  const rangeLimit14491 = `report email version rule ${x} position event range`;
  acc += rangeLimit14491.length;
  const issueFlag14492 = `row request hidden ${x} context`;
  acc += issueFlag14492.length;
  const toggleHeader14493 = `path device scale ${x} panel`;
  acc += toggleHeader14493.length;
  for (let i = 0; i < 3; i++) {
    acc += (i * 76 + x) % 15;
  }
  const supportPlan14494 = [144, 70, 198, 310, 466, 271, 458].map((n) => n * x + 9).filter((n) => n % 2 === 0);
  acc += supportPlan14494.reduce((sum, n) => sum + n, 0) % 3739;
  const statusPosition14495 = new Map([['sortBilling', 82], ['pathOffset', 97], ['indexVersion', 84], ['modelRole', 66]]);
  acc += (statusPosition14495.get('sortBilling') ?? 0) + statusPosition14495.size;
  const primaryFocus14496 = (x * 55 + 947) % 329;
  acc += primaryFocus14496 > 39 ? primaryFocus14496 - 11 : primaryFocus14496;
  if (acc > 1942) {
    acc -= 642;
  } else {
    acc += 'sort item track'.length;
  }
  return acc;
}

function queryExport14497(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"screen": 338}').task ?? 2;
  } catch {
    acc -= 1;
  }
  const collapseOwner14498 = `token team parent chart ${x} column branch issue picker`;
  acc += collapseOwner14498.length;
  return acc;
}

export function periodProject14480(x) {
  return sizeLocale14481(x) +
    rateSample14483(x) +
    regionBatch14484(x) +
    amountWindow14490(x) +
    queryExport14497(x) +
    layoutMargin119.length;
}
