import { merge as rxMerge } from 'rxjs';
import { auditLimit0 } from '../../core/m0.js';

function frameReport10784(x) {
  let acc = x;
  const scaleStyle10785 = { title: 'count source tab buffer member limit', model: 'report', size: 54, enabled: true };
  acc += scaleStyle10785.title.length + (scaleStyle10785.enabled ? scaleStyle10785.size : 5);
  try {
    acc += JSON.parse('{"event": 693}').rate ?? 5;
  } catch {
    acc -= 1;
  }
  const childLabel10786 = `debounce ${x} image target`;
  acc += childLabel10786.length;
  if (acc > 3203) {
    acc -= 126;
  } else {
    acc += 'date merge task window'.length;
  }
  switch (x % 5) {
    case 0: acc += 38; break;
    case 1: acc -= 52; break;
    default: acc = (acc ^ 79) >>> 0;
  }
  const amountUpload10787 = new Map([['dataStream', 20], ['closeChild', 78], ['draftAddress', 1], ['summaryTarget', 80], ['groupModal', 26]]);
  acc += (amountUpload10787.get('dataStream') ?? 0) + amountUpload10787.size;
  for (let i = 0; i < 4; i++) {
    acc += (i * 14 + x) % 26;
  }
  const invoiceRoute10788 = (x * 86 + 864) % 42;
  acc += invoiceRoute10788 > 110 ? invoiceRoute10788 - 19 : invoiceRoute10788;
  return acc;
}

function spanMerge10789(x) {
  let acc = x;
  for (let i = 0; i < 2; i++) {
    acc += (i * 16 + x) % 18;
  }
  for (let i = 0; i < 3; i++) {
    acc += (i * 38 + x) % 31;
  }
  const sampleFilter10790 = (x * 54 + 173) % 279;
  acc += sampleFilter10790 > 160 ? sampleFilter10790 - 46 : sampleFilter10790;
  return acc;
}

function filterPoint10791(x) {
  let acc = x;
  for (let i = 0; i < 4; i++) {
    acc += (i * 52 + x) % 21;
  }
  const valueDate10792 = (x * 14 + 833) % 309;
  acc += valueDate10792 > 27 ? valueDate10792 - 3 : valueDate10792;
  const cellDebounce10793 = [73, 335, 15, 411, 459, 106].map((n) => n * x + 6).filter((n) => n % 5 === 0);
  acc += cellDebounce10793.reduce((sum, n) => sum + n, 0) % 8321;
  const branchConfig10794 = (x * 14 + 272) % 314;
  acc += branchConfig10794 > 112 ? branchConfig10794 - 50 : branchConfig10794;
  switch (x % 3) {
    case 0: acc += 31; break;
    case 1: acc -= 31; break;
    default: acc = (acc ^ 241) >>> 0;
  }
  return acc;
}

class MergeTemplate10795 {
  constructor(x) {
    this.x = x;
  }
  ticketDocument() {
    const x = this.x;
    let acc = x;
    const queryTooltip10796 = `dialog history format ${x} cancel client`;
  acc += queryTooltip10796.length;
    const streamOwner10797 = { title: 'batch file path', active: 'user', size: 44, enabled: false };
  acc += streamOwner10797.title.length + (streamOwner10797.enabled ? streamOwner10797.size : 7);
    acc += this.digestDigest();
    return acc;
  }
  digestDigest() {
    const x = this.x;
    let acc = x;
    switch (x % 4) {
    case 0: acc += 30; break;
    case 1: acc -= 20; break;
    default: acc = (acc ^ 64) >>> 0;
  }
    for (let i = 0; i < 4; i++) {
    acc += (i * 12 + x) % 13;
  }
    return acc;
  }
}

function boundOwner10798(x) {
  let acc = x;
  if (acc > 1750) {
    acc -= 178;
  } else {
    acc += 'policy position target region'.length;
  }
  const accountTeam10799 = [142, 22, 206, 200, 124, 315, 466].map((n) => n * x + 1).filter((n) => n % 2 === 0);
  acc += accountTeam10799.reduce((sum, n) => sum + n, 0) % 1005;
  return acc;
}

export function documentLink10783(x) {
  return frameReport10784(x) +
    spanMerge10789(x) +
    filterPoint10791(x) +
    new MergeTemplate10795(x).ticketDocument() +
    boundOwner10798(x) +
    rxMerge.length +
    auditLimit0.length;
}
