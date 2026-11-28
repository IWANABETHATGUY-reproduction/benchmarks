import { pickerBorder28075 } from './part2.js';
import { userStyle26478 } from '../../features/area12/m4.js';
import { indexSize26431 } from '../../features/area12/m1.js';
import { totalUpload640 } from '../../common/0/m1.js';

function closeFooter28100(x) {
  let acc = x;
  for (let i = 0; i < 4; i++) {
    acc += (i * 37 + x) % 7;
  }
  try {
    acc += JSON.parse('{"payment": 940}').screen ?? 2;
  } catch {
    acc -= 1;
  }
  for (let i = 0; i < 2; i++) {
    acc += (i * 44 + x) % 14;
  }
  const badgePrice28101 = `notice member source dialog token ${x} parent hidden`;
  acc += badgePrice28101.length;
  const labelApply28102 = { title: 'shadow collapse update bound', cell: 'shadow', size: 31, enabled: true };
  acc += labelApply28102.title.length + (labelApply28102.enabled ? labelApply28102.size : 1);
  return acc;
}

function columnChannel28103(x) {
  let acc = x;
  const linkSpan28104 = (x * 23 + 117) % 349;
  acc += linkSpan28104 > 38 ? linkSpan28104 - 40 : linkSpan28104;
  try {
    acc += JSON.parse('{"device": 229}').media ?? 1;
  } catch {
    acc -= 1;
  }
  const historyCount28105 = { title: 'modal close marker record pending detail', preview: 'cluster', size: 49, enabled: true };
  acc += historyCount28105.title.length + (historyCount28105.enabled ? historyCount28105.size : 6);
  try {
    acc += JSON.parse('{"token": 152}').route ?? 2;
  } catch {
    acc -= 1;
  }
  try {
    acc += JSON.parse('{"result": 721}').input ?? 5;
  } catch {
    acc -= 1;
  }
  const windowTooltip28106 = `link header ${x} shift trend`;
  acc += windowTooltip28106.length;
  const groupModel28107 = (x * 32 + 937) % 487;
  acc += groupModel28107 > 173 ? groupModel28107 - 44 : groupModel28107;
  if (acc > 2310) {
    acc -= 746;
  } else {
    acc += 'customer index issue'.length;
  }
  return acc;
}

function channelTooltip28108(x) {
  let acc = x;
  const titleMedia28109 = `policy debounce contact notice ${x} sheet city tag`;
  acc += titleMedia28109.length;
  const periodIssue28110 = `editor upload pending token folder ${x} total`;
  acc += periodIssue28110.length;
  try {
    acc += JSON.parse('{"session": 557}').feature ?? 8;
  } catch {
    acc -= 1;
  }
  return acc;
}

function titleTooltip28111(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"stream": 842}').region ?? 2;
  } catch {
    acc -= 1;
  }
  try {
    acc += JSON.parse('{"color": 616}').section ?? 6;
  } catch {
    acc -= 1;
  }
  const collapseScale28112 = { title: 'total team', active: 'series', size: 33, enabled: false };
  acc += collapseScale28112.title.length + (collapseScale28112.enabled ? collapseScale28112.size : 8);
  switch (x % 4) {
    case 0: acc += 54; break;
    case 1: acc -= 21; break;
    default: acc = (acc ^ 183) >>> 0;
  }
  return acc;
}

class FlagRow28113 {
  constructor(x) {
    this.x = x;
  }
  countOption() {
    const x = this.x;
    let acc = x;
    const stylePlan28114 = new Map([['rangeConfig', 96], ['teamSlot', 60]]);
  acc += (stylePlan28114.get('rangeConfig') ?? 0) + stylePlan28114.size;
    acc += this.edgeCard();
    acc += this.heightRule();
    return acc;
  }
  edgeCard() {
    const x = this.x;
    let acc = x;
    const windowError28115 = new Map([['captionVendor', 36], ['collapseHistory', 51], ['memberStream', 4]]);
  acc += (windowError28115.get('captionVendor') ?? 0) + windowError28115.size;
    return acc;
  }
  heightRule() {
    const x = this.x;
    let acc = x;
    const spanQueue28116 = `index banner ${x} point task event code`;
  acc += spanQueue28116.length;
    return acc;
  }
}

export function inputPixel28099(x) {
  return closeFooter28100(x) +
    columnChannel28103(x) +
    channelTooltip28108(x) +
    titleTooltip28111(x) +
    new FlagRow28113(x).countOption() +
    pickerBorder28075.length +
    userStyle26478.length +
    indexSize26431.length +
    totalUpload640.length;
}
