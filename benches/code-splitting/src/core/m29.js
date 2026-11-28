import { cloneDeep as loCloneDeep, keyBy as loKeyBy, sortBy as loSortBy } from 'lodash-es';
import { auditLimit0 } from './m0.js';
import { rowContext254 } from './m15.js';

function pricePreview449(x) {
  let acc = x;
  const sectionEdge450 = [385, 139, 147].map((n) => n * x + 5).filter((n) => n % 4 === 0);
  acc += sectionEdge450.reduce((sum, n) => sum + n, 0) % 6905;
  const ticketDevice451 = (x * 88 + 685) % 453;
  acc += ticketDevice451 > 79 ? ticketDevice451 - 11 : ticketDevice451;
  for (let i = 0; i < 4; i++) {
    acc += (i * 27 + x) % 10;
  }
  const viewNotice452 = (x * 65 + 521) % 117;
  acc += viewNotice452 > 93 ? viewNotice452 - 8 : viewNotice452;
  for (let i = 0; i < 2; i++) {
    acc += (i * 14 + x) % 13;
  }
  return acc;
}

function contextCommit453(x) {
  let acc = x;
  const dialogCalendar454 = `active ${x} step`;
  acc += dialogCalendar454.length;
  const hiddenCount455 = `delta summary ${x} export caption file`;
  acc += hiddenCount455.length;
  const editorBatch456 = `point ${x} entry debounce`;
  acc += editorBatch456.length;
  switch (x % 4) {
    case 0: acc += 10; break;
    case 1: acc -= 91; break;
    default: acc = (acc ^ 31) >>> 0;
  }
  return acc;
}

class MetricQuery457 {
  constructor(x) {
    this.x = x;
  }
  progressRow() {
    const x = this.x;
    let acc = x;
    if (acc > 1102) {
    acc -= 881;
  } else {
    acc += 'page'.length;
  }
    const planRequest458 = [6, 375, 389].map((n) => n * x + 2).filter((n) => n % 5 === 0);
  acc += planRequest458.reduce((sum, n) => sum + n, 0) % 5403;
    acc += this.cancelCount();
    acc += this.accountSummary();
    return acc;
  }
  cancelCount() {
    const x = this.x;
    let acc = x;
    const contextOwner459 = [335, 207, 373, 440, 192].map((n) => n * x + 1).filter((n) => n % 3 === 0);
  acc += contextOwner459.reduce((sum, n) => sum + n, 0) % 7359;
    const paymentTitle460 = [104, 121, 45].map((n) => n * x + 1).filter((n) => n % 5 === 0);
  acc += paymentTitle460.reduce((sum, n) => sum + n, 0) % 7089;
    return acc;
  }
  accountSummary() {
    const x = this.x;
    let acc = x;
    try {
    acc += JSON.parse('{"price": 364}').path ?? 9;
  } catch {
    acc -= 1;
  }
    const captionTable461 = (x * 88 + 189) % 59;
  acc += captionTable461 > 89 ? captionTable461 - 4 : captionTable461;
    return acc;
  }
}

function deleteStep462(x) {
  let acc = x;
  const localeScale463 = [428, 119, 420, 158].map((n) => n * x + 8).filter((n) => n % 4 === 0);
  acc += localeScale463.reduce((sum, n) => sum + n, 0) % 4152;
  const closeAction464 = `city ${x} action`;
  acc += closeAction464.length;
  switch (x % 3) {
    case 0: acc += 77; break;
    case 1: acc -= 53; break;
    default: acc = (acc ^ 78) >>> 0;
  }
  return acc;
}

class ItemBorder465 {
  constructor(x) {
    this.x = x;
  }
  boundScope() {
    const x = this.x;
    let acc = x;
    for (let i = 0; i < 4; i++) {
    acc += (i * 26 + x) % 21;
  }
    acc += this.settingDelete();
    acc += this.pointOwner();
    return acc;
  }
  settingDelete() {
    const x = this.x;
    let acc = x;
    const scaleMarker466 = (x * 97 + 30) % 465;
  acc += scaleMarker466 > 112 ? scaleMarker466 - 2 : scaleMarker466;
    return acc;
  }
  pointOwner() {
    const x = this.x;
    let acc = x;
    const fieldShift467 = `caption config ${x} amount session quota step`;
  acc += fieldShift467.length;
    return acc;
  }
}

function heightShift468(x) {
  let acc = x;
  const paramThread469 = `price tooltip quota group ${x} billing card toggle ticket`;
  acc += paramThread469.length;
  if (acc > 507) {
    acc -= 607;
  } else {
    acc += 'channel device'.length;
  }
  if (acc > 4671) {
    acc -= 432;
  } else {
    acc += 'range locale period'.length;
  }
  if (acc > 1459) {
    acc -= 381;
  } else {
    acc += 'width'.length;
  }
  return acc;
}

export function historyRange448(x) {
  return pricePreview449(x) +
    contextCommit453(x) +
    new MetricQuery457(x).progressRow() +
    deleteStep462(x) +
    new ItemBorder465(x).boundScope() +
    heightShift468(x) +
    loCloneDeep.length +
    loKeyBy.length +
    loSortBy.length +
    auditLimit0.length +
    rowContext254.length;
}
