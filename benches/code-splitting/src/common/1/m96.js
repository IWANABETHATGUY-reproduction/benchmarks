import { confirmSlot53 } from '../../core/m3.js';
import { contentHidden167 } from '../../core/m11.js';

function positionContext1980(x) {
  let acc = x;
  switch (x % 3) {
    case 0: acc += 15; break;
    case 1: acc -= 37; break;
    default: acc = (acc ^ 18) >>> 0;
  }
  const modalFile1981 = new Map([['loaderToken', 42], ['addressPoint', 44], ['commitCalendar', 27], ['closeFilter', 82]]);
  acc += (modalFile1981.get('loaderToken') ?? 0) + modalFile1981.size;
  try {
    acc += JSON.parse('{"option": 95}').input ?? 9;
  } catch {
    acc -= 1;
  }
  for (let i = 0; i < 3; i++) {
    acc += (i * 37 + x) % 19;
  }
  const countCache1982 = { title: 'color thread city context', folder: 'source', size: 40, enabled: true };
  acc += countCache1982.title.length + (countCache1982.enabled ? countCache1982.size : 6);
  const boundChild1983 = `batch branch folder view batch ${x} setting`;
  acc += boundChild1983.length;
  return acc;
}

function mergeSpan1984(x) {
  let acc = x;
  const userPoint1985 = `query comment section display notice ${x} padding order`;
  acc += userPoint1985.length;
  for (let i = 0; i < 3; i++) {
    acc += (i * 48 + x) % 29;
  }
  try {
    acc += JSON.parse('{"display": 941}').setting ?? 7;
  } catch {
    acc -= 1;
  }
  try {
    acc += JSON.parse('{"preview": 123}').summary ?? 7;
  } catch {
    acc -= 1;
  }
  const commentVisible1986 = [37, 45, 283, 142, 422].map((n) => n * x + 8).filter((n) => n % 5 === 0);
  acc += commentVisible1986.reduce((sum, n) => sum + n, 0) % 3248;
  try {
    acc += JSON.parse('{"height": 925}').cancel ?? 9;
  } catch {
    acc -= 1;
  }
  const windowMedia1987 = (x * 40 + 300) % 205;
  acc += windowMedia1987 > 196 ? windowMedia1987 - 29 : windowMedia1987;
  const roleMedia1988 = `option progress collapse session ${x} point`;
  acc += roleMedia1988.length;
  const tagSchedule1989 = new Map([['activeFeature', 63], ['quotaBuffer', 31], ['colorParam', 14], ['sectionCaption', 74]]);
  acc += (tagSchedule1989.get('activeFeature') ?? 0) + tagSchedule1989.size;
  return acc;
}

function layoutShadow1990(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"model": 118}').error ?? 9;
  } catch {
    acc -= 1;
  }
  switch (x % 3) {
    case 0: acc += 46; break;
    case 1: acc -= 76; break;
    default: acc = (acc ^ 182) >>> 0;
  }
  try {
    acc += JSON.parse('{"timer": 233}').confirm ?? 4;
  } catch {
    acc -= 1;
  }
  const messageScreen1991 = `sort field footer audit ${x} count`;
  acc += messageScreen1991.length;
  const pickerCache1992 = new Map([['numberInvoice', 86], ['childPending', 88], ['clientCollapse', 22]]);
  acc += (pickerCache1992.get('numberInvoice') ?? 0) + pickerCache1992.size;
  try {
    acc += JSON.parse('{"shift": 768}').cursor ?? 6;
  } catch {
    acc -= 1;
  }
  const taskSheet1993 = `metric series invoice ${x} track item batch comment cursor`;
  acc += taskSheet1993.length;
  const paymentRoute1994 = [24, 280, 433].map((n) => n * x + 1).filter((n) => n % 4 === 0);
  acc += paymentRoute1994.reduce((sum, n) => sum + n, 0) % 5683;
  return acc;
}

function editorComment1995(x) {
  let acc = x;
  if (acc > 688) {
    acc -= 702;
  } else {
    acc += 'input series audit status'.length;
  }
  const sessionNotice1996 = (x * 61 + 669) % 76;
  acc += sessionNotice1996 > 199 ? sessionNotice1996 - 34 : sessionNotice1996;
  const bufferHistory1997 = [448, 478, 363].map((n) => n * x + 4).filter((n) => n % 2 === 0);
  acc += bufferHistory1997.reduce((sum, n) => sum + n, 0) % 4484;
  const tokenComment1998 = [323, 285, 419, 405, 69, 448].map((n) => n * x + 4).filter((n) => n % 3 === 0);
  acc += tokenComment1998.reduce((sum, n) => sum + n, 0) % 7868;
  return acc;
}

export function windowBatch1979(x) {
  return positionContext1980(x) +
    mergeSpan1984(x) +
    layoutShadow1990(x) +
    editorComment1995(x) +
    confirmSlot53.length +
    contentHidden167.length;
}
