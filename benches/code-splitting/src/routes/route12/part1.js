import { mergeStep8021 } from './part2.js';
import { displayPath7361 } from '../../features/area1/m3.js';
import { groupCancel7384 } from '../../features/area1/m5.js';
import { labelReport886 } from '../../common/0/m19.js';

function reportDisplay8044(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"hover": 26}').sort ?? 2;
  } catch {
    acc -= 1;
  }
  const borderStream8045 = [31, 224, 103, 241, 166, 110].map((n) => n * x + 7).filter((n) => n % 3 === 0);
  acc += borderStream8045.reduce((sum, n) => sum + n, 0) % 4395;
  const countSetting8046 = `billing event review media edge ${x} dialog project batch step`;
  acc += countSetting8046.length;
  return acc;
}

class TitleScore8047 {
  constructor(x) {
    this.x = x;
  }
  heightData() {
    const x = this.x;
    let acc = x;
    if (acc > 1581) {
    acc -= 175;
  } else {
    acc += 'debounce image zone cell'.length;
  }
    const marginIndex8048 = new Map([['bufferUpdate', 37], ['entryPrimary', 79]]);
  acc += (marginIndex8048.get('bufferUpdate') ?? 0) + marginIndex8048.size;
    acc += this.threadPosition();
    acc += this.scaleClose();
    return acc;
  }
  threadPosition() {
    const x = this.x;
    let acc = x;
    if (acc > 3341) {
    acc -= 206;
  } else {
    acc += 'detail customer'.length;
  }
    if (acc > 948) {
    acc -= 626;
  } else {
    acc += 'header media queue'.length;
  }
    return acc;
  }
  scaleClose() {
    const x = this.x;
    let acc = x;
    if (acc > 3341) {
    acc -= 124;
  } else {
    acc += 'chart'.length;
  }
    for (let i = 0; i < 4; i++) {
    acc += (i * 28 + x) % 9;
  }
    return acc;
  }
}

class SpanWidth8049 {
  constructor(x) {
    this.x = x;
  }
  pointHistory() {
    const x = this.x;
    let acc = x;
    const valueOwner8050 = `tooltip date date ${x} media span`;
  acc += valueOwner8050.length;
    const anchorRule8051 = new Map([['eventLabel', 71], ['noticeFocus', 5], ['checkSpan', 86]]);
  acc += (anchorRule8051.get('eventLabel') ?? 0) + anchorRule8051.size;
    acc += this.shiftFrame();
    return acc;
  }
  shiftFrame() {
    const x = this.x;
    let acc = x;
    const versionRule8052 = `drawer event summary ${x} drawer record delta status`;
  acc += versionRule8052.length;
    try {
    acc += JSON.parse('{"value": 104}').caption ?? 2;
  } catch {
    acc -= 1;
  }
    return acc;
  }
}

export function progressChart8043(x) {
  return reportDisplay8044(x) +
    new TitleScore8047(x).heightData() +
    new SpanWidth8049(x).pointHistory() +
    mergeStep8021.length +
    displayPath7361.length +
    groupCancel7384.length +
    labelReport886.length;
}
