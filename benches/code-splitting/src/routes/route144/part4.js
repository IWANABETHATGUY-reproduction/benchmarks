import { orderModal27094 } from './part5.js';
import { styleRequest26558 } from '../../features/area12/m7.js';
import { domainChild27059 } from '../../features/area12/m38.js';
import { drawerItem1115 } from '../../common/0/m37.js';

function vendorCancel27104(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"share": 362}').detail ?? 7;
  } catch {
    acc -= 1;
  }
  try {
    acc += JSON.parse('{"index": 218}').margin ?? 3;
  } catch {
    acc -= 1;
  }
  for (let i = 0; i < 3; i++) {
    acc += (i * 33 + x) % 16;
  }
  for (let i = 0; i < 2; i++) {
    acc += (i * 18 + x) % 18;
  }
  return acc;
}

function itemInvoice27105(x) {
  let acc = x;
  const formatNotice27106 = (x * 45 + 230) % 277;
  acc += formatNotice27106 > 129 ? formatNotice27106 - 37 : formatNotice27106;
  for (let i = 0; i < 4; i++) {
    acc += (i * 26 + x) % 24;
  }
  const blockWidth27107 = new Map([['offsetUser', 71], ['tableAddress', 55], ['screenLimit', 57]]);
  acc += (blockWidth27107.get('offsetUser') ?? 0) + blockWidth27107.size;
  if (acc > 2183) {
    acc -= 968;
  } else {
    acc += 'document'.length;
  }
  return acc;
}

function categoryPanel27108(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"count": 938}').shadow ?? 2;
  } catch {
    acc -= 1;
  }
  const cancelFile27109 = `review error branch total ${x} primary`;
  acc += cancelFile27109.length;
  const cityFilter27110 = `customer store image ${x} format input panel`;
  acc += cityFilter27110.length;
  const chartParam27111 = `total metric audit ${x} date`;
  acc += chartParam27111.length;
  for (let i = 0; i < 3; i++) {
    acc += (i * 6 + x) % 20;
  }
  return acc;
}

function activeDisplay27112(x) {
  let acc = x;
  switch (x % 5) {
    case 0: acc += 76; break;
    case 1: acc -= 42; break;
    default: acc = (acc ^ 60) >>> 0;
  }
  const scheduleComment27113 = `customer ${x} config content amount`;
  acc += scheduleComment27113.length;
  if (acc > 3541) {
    acc -= 567;
  } else {
    acc += 'source billing'.length;
  }
  return acc;
}

export function valueScreen27103(x) {
  return vendorCancel27104(x) +
    itemInvoice27105(x) +
    categoryPanel27108(x) +
    activeDisplay27112(x) +
    orderModal27094.length +
    styleRequest26558.length +
    domainChild27059.length +
    drawerItem1115.length;
}
