import { tagStore8868 } from './m0.js';
import { displayBound8902 } from './m1.js';
import { auditLimit0 } from '../../core/m0.js';
import { totalUpload640 } from '../../common/0/m1.js';

function paramColumn8925(x) {
  let acc = x;
  const badgeFolder8926 = [15, 308, 351, 120, 127].map((n) => n * x + 2).filter((n) => n % 2 === 0);
  acc += badgeFolder8926.reduce((sum, n) => sum + n, 0) % 4653;
  const listInvoice8927 = { title: 'dialog border', share: 'cache', size: 23, enabled: true };
  acc += listInvoice8927.title.length + (listInvoice8927.enabled ? listInvoice8927.size : 4);
  const projectFlag8928 = [393, 376, 183, 300, 13, 351, 421].map((n) => n * x + 6).filter((n) => n % 4 === 0);
  acc += projectFlag8928.reduce((sum, n) => sum + n, 0) % 3506;
  return acc;
}

function applyValue8929(x) {
  let acc = x;
  const footerCity8930 = `anchor image button point version ${x} zone drawer amount active`;
  acc += footerCity8930.length;
  const invoicePoint8931 = (x * 31 + 121) % 37;
  acc += invoicePoint8931 > 171 ? invoicePoint8931 - 18 : invoicePoint8931;
  switch (x % 4) {
    case 0: acc += 41; break;
    case 1: acc -= 66; break;
    default: acc = (acc ^ 230) >>> 0;
  }
  return acc;
}

function folderFooter8932(x) {
  let acc = x;
  switch (x % 3) {
    case 0: acc += 48; break;
    case 1: acc -= 55; break;
    default: acc = (acc ^ 228) >>> 0;
  }
  const commitPanel8933 = { title: 'frame editor', draft: 'thread', size: 57, enabled: false };
  acc += commitPanel8933.title.length + (commitPanel8933.enabled ? commitPanel8933.size : 7);
  switch (x % 4) {
    case 0: acc += 69; break;
    case 1: acc -= 73; break;
    default: acc = (acc ^ 176) >>> 0;
  }
  return acc;
}

function cursorToggle8934(x) {
  let acc = x;
  switch (x % 4) {
    case 0: acc += 77; break;
    case 1: acc -= 14; break;
    default: acc = (acc ^ 141) >>> 0;
  }
  if (acc > 4400) {
    acc -= 782;
  } else {
    acc += 'point'.length;
  }
  const invoiceMerge8935 = new Map([['optionShift', 51], ['pickerHidden', 64], ['childWorkspace', 59], ['reviewFlag', 24]]);
  acc += (invoiceMerge8935.get('optionShift') ?? 0) + invoiceMerge8935.size;
  return acc;
}

function localeModel8936(x) {
  let acc = x;
  for (let i = 0; i < 3; i++) {
    acc += (i * 19 + x) % 14;
  }
  switch (x % 3) {
    case 0: acc += 29; break;
    case 1: acc -= 94; break;
    default: acc = (acc ^ 176) >>> 0;
  }
  const reportComment8937 = (x * 38 + 730) % 482;
  acc += reportComment8937 > 86 ? reportComment8937 - 10 : reportComment8937;
  const windowIcon8938 = [282, 134, 481, 428, 179, 124, 494].map((n) => n * x + 7).filter((n) => n % 4 === 0);
  acc += windowIcon8938.reduce((sum, n) => sum + n, 0) % 2693;
  return acc;
}

export function shiftShadow8924(x) {
  return paramColumn8925(x) +
    applyValue8929(x) +
    folderFooter8932(x) +
    cursorToggle8934(x) +
    localeModel8936(x) +
    tagStore8868.length +
    displayBound8902.length +
    auditLimit0.length +
    totalUpload640.length;
}
