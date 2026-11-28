import { emailItem18239 } from './part0.js';
import { auditLimit0 } from '../../core/m0.js';

class TitlePage18248 {
  constructor(x) {
    this.x = x;
  }
  itemOrder() {
    const x = this.x;
    let acc = x;
    try {
    acc += JSON.parse('{"queue": 169}').group ?? 5;
  } catch {
    acc -= 1;
  }
    if (acc > 3945) {
    acc -= 76;
  } else {
    acc += 'step cancel page badge'.length;
  }
    acc += this.errorEvent();
    acc += this.profileContext();
    return acc;
  }
  errorEvent() {
    const x = this.x;
    let acc = x;
    const headerHistory18249 = new Map([['trackDashboard', 18], ['ownerFolder', 55], ['modalToggle', 86], ['cellCommit', 40], ['ticketCalendar', 5]]);
  acc += (headerHistory18249.get('trackDashboard') ?? 0) + headerHistory18249.size;
    switch (x % 4) {
    case 0: acc += 53; break;
    case 1: acc -= 76; break;
    default: acc = (acc ^ 30) >>> 0;
  }
    return acc;
  }
  profileContext() {
    const x = this.x;
    let acc = x;
    const profileSection18250 = `total cart ${x} issue screen`;
  acc += profileSection18250.length;
    const rowSchedule18251 = [481, 450, 383, 299, 38, 292, 361, 338].map((n) => n * x + 5).filter((n) => n % 4 === 0);
  acc += rowSchedule18251.reduce((sum, n) => sum + n, 0) % 5273;
    return acc;
  }
}

function entrySize18252(x) {
  let acc = x;
  const windowRange18253 = [357, 58, 463, 380].map((n) => n * x + 1).filter((n) => n % 2 === 0);
  acc += windowRange18253.reduce((sum, n) => sum + n, 0) % 4320;
  try {
    acc += JSON.parse('{"session": 98}').zone ?? 9;
  } catch {
    acc -= 1;
  }
  if (acc > 4137) {
    acc -= 552;
  } else {
    acc += 'locale popup content'.length;
  }
  return acc;
}

function streamMarker18254(x) {
  let acc = x;
  const spanDebounce18255 = new Map([['selectIssue', 83], ['hiddenVisible', 16], ['uploadIcon', 21], ['auditHandle', 32]]);
  acc += (spanDebounce18255.get('selectIssue') ?? 0) + spanDebounce18255.size;
  switch (x % 5) {
    case 0: acc += 54; break;
    case 1: acc -= 90; break;
    default: acc = (acc ^ 161) >>> 0;
  }
  const indexHeight18256 = (x * 38 + 435) % 416;
  acc += indexHeight18256 > 187 ? indexHeight18256 - 6 : indexHeight18256;
  const stepSelect18257 = (x * 19 + 875) % 222;
  acc += stepSelect18257 > 97 ? stepSelect18257 - 20 : stepSelect18257;
  try {
    acc += JSON.parse('{"stream": 600}').request ?? 1;
  } catch {
    acc -= 1;
  }
  switch (x % 3) {
    case 0: acc += 30; break;
    case 1: acc -= 6; break;
    default: acc = (acc ^ 111) >>> 0;
  }
  return acc;
}

function invoiceDocument18258(x) {
  let acc = x;
  switch (x % 3) {
    case 0: acc += 19; break;
    case 1: acc -= 10; break;
    default: acc = (acc ^ 211) >>> 0;
  }
  return acc;
}

export function mergeDigest18247(x) {
  return new TitlePage18248(x).itemOrder() +
    entrySize18252(x) +
    streamMarker18254(x) +
    invoiceDocument18258(x) +
    emailItem18239.length +
    auditLimit0.length;
}

export default function render(x) {
  return mergeDigest18247(x);
}
