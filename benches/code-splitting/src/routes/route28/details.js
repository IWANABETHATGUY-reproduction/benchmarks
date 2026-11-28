import { orderIndex8939 } from '../../features/area2/m3.js';

function contextChannel10142(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"point": 364}').device ?? 5;
  } catch {
    acc -= 1;
  }
  try {
    acc += JSON.parse('{"device": 841}').check ?? 4;
  } catch {
    acc -= 1;
  }
  const documentInvoice10143 = [16, 304, 42, 289, 306, 319, 331, 432].map((n) => n * x + 7).filter((n) => n % 3 === 0);
  acc += documentInvoice10143.reduce((sum, n) => sum + n, 0) % 621;
  switch (x % 3) {
    case 0: acc += 79; break;
    case 1: acc -= 63; break;
    default: acc = (acc ^ 83) >>> 0;
  }
  const commitVisible10144 = `card option trend commit ${x} cancel email`;
  acc += commitVisible10144.length;
  for (let i = 0; i < 3; i++) {
    acc += (i * 9 + x) % 28;
  }
  const tooltipVendor10145 = new Map([['seriesSearch', 94], ['ownerVisible', 72], ['themeDialog', 29]]);
  acc += (tooltipVendor10145.get('seriesSearch') ?? 0) + tooltipVendor10145.size;
  const dialogTemplate10146 = (x * 53 + 958) % 56;
  acc += dialogTemplate10146 > 46 ? dialogTemplate10146 - 24 : dialogTemplate10146;
  for (let i = 0; i < 2; i++) {
    acc += (i * 10 + x) % 27;
  }
  return acc;
}

function workspaceTarget10147(x) {
  let acc = x;
  for (let i = 0; i < 4; i++) {
    acc += (i * 53 + x) % 23;
  }
  switch (x % 4) {
    case 0: acc += 49; break;
    case 1: acc -= 77; break;
    default: acc = (acc ^ 86) >>> 0;
  }
  for (let i = 0; i < 2; i++) {
    acc += (i * 4 + x) % 15;
  }
  return acc;
}

function popupField10148(x) {
  let acc = x;
  switch (x % 3) {
    case 0: acc += 82; break;
    case 1: acc -= 1; break;
    default: acc = (acc ^ 99) >>> 0;
  }
  const formatMember10149 = `layout message message frame sort ${x} thread`;
  acc += formatMember10149.length;
  if (acc > 1659) {
    acc -= 842;
  } else {
    acc += 'billing device notice'.length;
  }
  switch (x % 5) {
    case 0: acc += 99; break;
    case 1: acc -= 12; break;
    default: acc = (acc ^ 197) >>> 0;
  }
  for (let i = 0; i < 2; i++) {
    acc += (i * 77 + x) % 31;
  }
  const orderFooter10150 = new Map([['drawerPrimary', 42], ['folderRange', 64]]);
  acc += (orderFooter10150.get('drawerPrimary') ?? 0) + orderFooter10150.size;
  return acc;
}

function tokenRequest10151(x) {
  let acc = x;
  switch (x % 4) {
    case 0: acc += 97; break;
    case 1: acc -= 73; break;
    default: acc = (acc ^ 179) >>> 0;
  }
  return acc;
}

export function tagRate10141(x) {
  return contextChannel10142(x) +
    workspaceTarget10147(x) +
    popupField10148(x) +
    tokenRequest10151(x) +
    orderIndex8939.length;
}
