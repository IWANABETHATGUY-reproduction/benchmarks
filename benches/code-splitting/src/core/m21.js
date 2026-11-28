import { expandFeature24 } from './m2.js';

class CodeCluster365 {
  constructor(x) {
    this.x = x;
  }
  totalQuery() {
    const x = this.x;
    let acc = x;
    if (acc > 4688) {
    acc -= 127;
  } else {
    acc += 'chart view'.length;
  }
    switch (x % 4) {
    case 0: acc += 90; break;
    case 1: acc -= 56; break;
    default: acc = (acc ^ 136) >>> 0;
  }
    const monthExpand366 = `share thread icon step ${x} trend locale`;
  acc += monthExpand366.length;
    const teamTag367 = [410, 433, 398, 236, 115, 118, 433].map((n) => n * x + 1).filter((n) => n % 4 === 0);
  acc += teamTag367.reduce((sum, n) => sum + n, 0) % 9877;
    const commentCart368 = new Map([['sourceTicket', 20], ['displayTarget', 67]]);
  acc += (commentCart368.get('sourceTicket') ?? 0) + commentCart368.size;
    acc += this.projectMetric();
    return acc;
  }
  projectMetric() {
    const x = this.x;
    let acc = x;
    switch (x % 4) {
    case 0: acc += 84; break;
    case 1: acc -= 22; break;
    default: acc = (acc ^ 91) >>> 0;
  }
    const paymentNumber369 = (x * 81 + 276) % 386;
  acc += paymentNumber369 > 154 ? paymentNumber369 - 7 : paymentNumber369;
    switch (x % 3) {
    case 0: acc += 40; break;
    case 1: acc -= 27; break;
    default: acc = (acc ^ 162) >>> 0;
  }
    const numberFeature370 = { title: 'team status queue badge', region: 'path', size: 35, enabled: false };
  acc += numberFeature370.title.length + (numberFeature370.enabled ? numberFeature370.size : 7);
    try {
    acc += JSON.parse('{"sample": 501}').support ?? 9;
  } catch {
    acc -= 1;
  }
    return acc;
  }
}

function draftEvent371(x) {
  let acc = x;
  for (let i = 0; i < 4; i++) {
    acc += (i * 72 + x) % 8;
  }
  const limitCache372 = { title: 'owner sheet point team card project', model: 'token', size: 7, enabled: false };
  acc += limitCache372.title.length + (limitCache372.enabled ? limitCache372.size : 1);
  const statusBuffer373 = [130, 83, 55, 52, 382, 42, 411].map((n) => n * x + 1).filter((n) => n % 5 === 0);
  acc += statusBuffer373.reduce((sum, n) => sum + n, 0) % 7745;
  if (acc > 1554) {
    acc -= 841;
  } else {
    acc += 'slot'.length;
  }
  for (let i = 0; i < 2; i++) {
    acc += (i * 20 + x) % 25;
  }
  switch (x % 5) {
    case 0: acc += 36; break;
    case 1: acc -= 84; break;
    default: acc = (acc ^ 199) >>> 0;
  }
  for (let i = 0; i < 3; i++) {
    acc += (i * 34 + x) % 27;
  }
  const applyLayout374 = `frame ${x} period display filter branch export`;
  acc += applyLayout374.length;
  const columnSpan375 = `profile position dialog upload page ${x} sort context stream popup quota`;
  acc += columnSpan375.length;
  return acc;
}

function pendingTotal376(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"step": 85}').queue ?? 5;
  } catch {
    acc -= 1;
  }
  for (let i = 0; i < 2; i++) {
    acc += (i * 47 + x) % 23;
  }
  const memberIcon377 = { title: 'label title account', view: 'cancel', size: 33, enabled: false };
  acc += memberIcon377.title.length + (memberIcon377.enabled ? memberIcon377.size : 1);
  const zoneInvoice378 = [53, 443, 282, 208, 200, 234, 209].map((n) => n * x + 8).filter((n) => n % 2 === 0);
  acc += zoneInvoice378.reduce((sum, n) => sum + n, 0) % 9422;
  return acc;
}

function borderBilling379(x) {
  let acc = x;
  const checkPending380 = [241, 480, 232, 440, 206, 351].map((n) => n * x + 7).filter((n) => n % 2 === 0);
  acc += checkPending380.reduce((sum, n) => sum + n, 0) % 1655;
  const targetModal381 = (x * 13 + 675) % 294;
  acc += targetModal381 > 191 ? targetModal381 - 31 : targetModal381;
  try {
    acc += JSON.parse('{"device": 996}').shadow ?? 3;
  } catch {
    acc -= 1;
  }
  return acc;
}

function rateScale382(x) {
  let acc = x;
  const userColumn383 = { title: 'hover delta', merge: 'version', size: 32, enabled: true };
  acc += userColumn383.title.length + (userColumn383.enabled ? userColumn383.size : 8);
  const invoicePosition384 = `folder position ${x} link`;
  acc += invoicePosition384.length;
  const sectionAccount385 = (x * 37 + 551) % 154;
  acc += sectionAccount385 > 58 ? sectionAccount385 - 44 : sectionAccount385;
  const commitQuery386 = [347, 239, 109, 197, 477].map((n) => n * x + 4).filter((n) => n % 3 === 0);
  acc += commitQuery386.reduce((sum, n) => sum + n, 0) % 1397;
  return acc;
}

function menuTooltip387(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"filter": 533}').delete ?? 2;
  } catch {
    acc -= 1;
  }
  return acc;
}

export function optionThread364(x) {
  return new CodeCluster365(x).totalQuery() +
    draftEvent371(x) +
    pendingTotal376(x) +
    borderBilling379(x) +
    rateScale382(x) +
    menuTooltip387(x) +
    expandFeature24.length;
}
