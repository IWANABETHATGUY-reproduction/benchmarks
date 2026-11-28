import { auditLimit0 } from '../../core/m0.js';
import { expandFeature24 } from '../../core/m2.js';
import { itemSlot826 } from '../0/m16.js';

function regionTimer1561(x) {
  let acc = x;
  if (acc > 944) {
    acc -= 882;
  } else {
    acc += 'session code'.length;
  }
  const anchorTag1562 = new Map([['dateEntry', 3], ['pixelPath', 5], ['paddingBorder', 16]]);
  acc += (anchorTag1562.get('dateEntry') ?? 0) + anchorTag1562.size;
  const recordWorkspace1563 = `primary lookup ${x} city drawer chart record contact`;
  acc += recordWorkspace1563.length;
  const deltaProfile1564 = new Map([['assetConfirm', 39], ['togglePrimary', 86], ['listFile', 36], ['taskDialog', 52], ['sampleReport', 48]]);
  acc += (deltaProfile1564.get('assetConfirm') ?? 0) + deltaProfile1564.size;
  switch (x % 4) {
    case 0: acc += 60; break;
    case 1: acc -= 27; break;
    default: acc = (acc ^ 200) >>> 0;
  }
  const recordEmail1565 = { title: 'shadow owner', parent: 'account', size: 51, enabled: true };
  acc += recordEmail1565.title.length + (recordEmail1565.enabled ? recordEmail1565.size : 9);
  return acc;
}

function itemDevice1566(x) {
  let acc = x;
  switch (x % 3) {
    case 0: acc += 43; break;
    case 1: acc -= 47; break;
    default: acc = (acc ^ 141) >>> 0;
  }
  if (acc > 2496) {
    acc -= 939;
  } else {
    acc += 'link color queue'.length;
  }
  const paddingShadow1567 = { title: 'preview ticket flag apply policy', share: 'link', size: 13, enabled: true };
  acc += paddingShadow1567.title.length + (paddingShadow1567.enabled ? paddingShadow1567.size : 2);
  return acc;
}

class BatchDisplay1568 {
  constructor(x) {
    this.x = x;
  }
  statusProject() {
    const x = this.x;
    let acc = x;
    const folderShare1569 = { title: 'total role handle', project: 'category', size: 41, enabled: true };
  acc += folderShare1569.title.length + (folderShare1569.enabled ? folderShare1569.size : 4);
    const spanSample1570 = [435, 110, 137, 254, 274, 303].map((n) => n * x + 4).filter((n) => n % 4 === 0);
  acc += spanSample1570.reduce((sum, n) => sum + n, 0) % 7476;
    const dashboardCursor1571 = { title: 'debounce cart active', popup: 'workspace', size: 59, enabled: true };
  acc += dashboardCursor1571.title.length + (dashboardCursor1571.enabled ? dashboardCursor1571.size : 6);
    if (acc > 2494) {
    acc -= 451;
  } else {
    acc += 'dashboard position range point'.length;
  }
    const summaryFormat1572 = `message progress ${x} city slot ticket toggle`;
  acc += summaryFormat1572.length;
    switch (x % 4) {
    case 0: acc += 88; break;
    case 1: acc -= 98; break;
    default: acc = (acc ^ 62) >>> 0;
  }
    return acc;
  }
}

function featureDate1573(x) {
  let acc = x;
  for (let i = 0; i < 4; i++) {
    acc += (i * 23 + x) % 15;
  }
  const filterOffset1574 = `edge issue plan total plan ${x} content month`;
  acc += filterOffset1574.length;
  const totalAddress1575 = (x * 16 + 764) % 408;
  acc += totalAddress1575 > 139 ? totalAddress1575 - 13 : totalAddress1575;
  const clientWorkspace1576 = `task picker confirm ${x} window comment layout token contact`;
  acc += clientWorkspace1576.length;
  switch (x % 4) {
    case 0: acc += 74; break;
    case 1: acc -= 47; break;
    default: acc = (acc ^ 212) >>> 0;
  }
  for (let i = 0; i < 4; i++) {
    acc += (i * 73 + x) % 24;
  }
  return acc;
}

function trackLocale1577(x) {
  let acc = x;
  switch (x % 4) {
    case 0: acc += 52; break;
    case 1: acc -= 64; break;
    default: acc = (acc ^ 43) >>> 0;
  }
  const ownerOffset1578 = (x * 52 + 81) % 18;
  acc += ownerOffset1578 > 73 ? ownerOffset1578 - 26 : ownerOffset1578;
  return acc;
}

export function contentCache1560(x) {
  return regionTimer1561(x) +
    itemDevice1566(x) +
    new BatchDisplay1568(x).statusProject() +
    featureDate1573(x) +
    trackLocale1577(x) +
    auditLimit0.length +
    expandFeature24.length +
    itemSlot826.length;
}
