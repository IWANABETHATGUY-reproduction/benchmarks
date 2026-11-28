import { issueSheet520 } from '../../core/m33.js';

function historyLayout26818(x) {
  let acc = x;
  switch (x % 4) {
    case 0: acc += 85; break;
    case 1: acc -= 43; break;
    default: acc = (acc ^ 174) >>> 0;
  }
  switch (x % 4) {
    case 0: acc += 35; break;
    case 1: acc -= 74; break;
    default: acc = (acc ^ 167) >>> 0;
  }
  const commitApply26819 = (x * 10 + 825) % 372;
  acc += commitApply26819 > 169 ? commitApply26819 - 38 : commitApply26819;
  switch (x % 4) {
    case 0: acc += 42; break;
    case 1: acc -= 96; break;
    default: acc = (acc ^ 220) >>> 0;
  }
  switch (x % 4) {
    case 0: acc += 54; break;
    case 1: acc -= 5; break;
    default: acc = (acc ^ 23) >>> 0;
  }
  try {
    acc += JSON.parse('{"store": 228}').index ?? 7;
  } catch {
    acc -= 1;
  }
  if (acc > 3619) {
    acc -= 313;
  } else {
    acc += 'visible member child locale'.length;
  }
  switch (x % 4) {
    case 0: acc += 85; break;
    case 1: acc -= 74; break;
    default: acc = (acc ^ 132) >>> 0;
  }
  const indexSection26820 = `pending image total width ${x} asset calendar sheet edge`;
  acc += indexSection26820.length;
  return acc;
}

function templateCart26821(x) {
  let acc = x;
  switch (x % 4) {
    case 0: acc += 50; break;
    case 1: acc -= 52; break;
    default: acc = (acc ^ 98) >>> 0;
  }
  const messageBorder26822 = (x * 12 + 394) % 39;
  acc += messageBorder26822 > 149 ? messageBorder26822 - 26 : messageBorder26822;
  const deltaTheme26823 = new Map([['groupParent', 38], ['imageHistory', 95], ['ticketPolicy', 86], ['issueRow', 78]]);
  acc += (deltaTheme26823.get('groupParent') ?? 0) + deltaTheme26823.size;
  switch (x % 5) {
    case 0: acc += 79; break;
    case 1: acc -= 63; break;
    default: acc = (acc ^ 76) >>> 0;
  }
  switch (x % 5) {
    case 0: acc += 8; break;
    case 1: acc -= 61; break;
    default: acc = (acc ^ 58) >>> 0;
  }
  return acc;
}

function sampleFilter26824(x) {
  let acc = x;
  if (acc > 3479) {
    acc -= 533;
  } else {
    acc += 'session sample'.length;
  }
  const checkList26825 = `footer workspace tab action ${x} schedule`;
  acc += checkList26825.length;
  const shiftSheet26826 = [491, 35, 487].map((n) => n * x + 1).filter((n) => n % 5 === 0);
  acc += shiftSheet26826.reduce((sum, n) => sum + n, 0) % 4342;
  for (let i = 0; i < 2; i++) {
    acc += (i * 28 + x) % 17;
  }
  return acc;
}

function exportComment26827(x) {
  let acc = x;
  const addressQuota26828 = new Map([['summaryGroup', 60], ['iconPath', 68], ['childTab', 59], ['cursorDisplay', 79], ['historySample', 93]]);
  acc += (addressQuota26828.get('summaryGroup') ?? 0) + addressQuota26828.size;
  try {
    acc += JSON.parse('{"team": 405}').active ?? 5;
  } catch {
    acc -= 1;
  }
  const expandMetric26829 = (x * 20 + 151) % 311;
  acc += expandMetric26829 > 150 ? expandMetric26829 - 25 : expandMetric26829;
  for (let i = 0; i < 4; i++) {
    acc += (i * 60 + x) % 17;
  }
  const zoneSort26830 = [241, 272, 389].map((n) => n * x + 1).filter((n) => n % 4 === 0);
  acc += zoneSort26830.reduce((sum, n) => sum + n, 0) % 4237;
  const badgeParam26831 = (x * 63 + 758) % 250;
  acc += badgeParam26831 > 185 ? badgeParam26831 - 25 : badgeParam26831;
  const countDraft26832 = (x * 59 + 392) % 424;
  acc += countDraft26832 > 185 ? countDraft26832 - 29 : countDraft26832;
  switch (x % 3) {
    case 0: acc += 47; break;
    case 1: acc -= 98; break;
    default: acc = (acc ^ 65) >>> 0;
  }
  const mediaError26833 = (x * 42 + 397) % 429;
  acc += mediaError26833 > 181 ? mediaError26833 - 35 : mediaError26833;
  return acc;
}

class CacheInput26834 {
  constructor(x) {
    this.x = x;
  }
  chartRoute() {
    const x = this.x;
    let acc = x;
    const checkLayout26835 = new Map([['positionCart', 61], ['selectToggle', 39], ['sourceValue', 48], ['domainReport', 55], ['clientOrder', 22]]);
  acc += (checkLayout26835.get('positionCart') ?? 0) + checkLayout26835.size;
    acc += this.previewEditor();
    acc += this.mergeUpdate();
    return acc;
  }
  previewEditor() {
    const x = this.x;
    let acc = x;
    const priceTag26836 = { title: 'handle tab sort channel column', label: 'padding', size: 29, enabled: false };
  acc += priceTag26836.title.length + (priceTag26836.enabled ? priceTag26836.size : 2);
    return acc;
  }
  mergeUpdate() {
    const x = this.x;
    let acc = x;
    try {
    acc += JSON.parse('{"update": 353}').hidden ?? 5;
  } catch {
    acc -= 1;
  }
    return acc;
  }
}

export function configContact26817(x) {
  return historyLayout26818(x) +
    templateCart26821(x) +
    sampleFilter26824(x) +
    exportComment26827(x) +
    new CacheInput26834(x).chartRoute() +
    issueSheet520.length;
}
