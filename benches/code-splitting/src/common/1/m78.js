import { fileTheme320 } from '../../core/m19.js';
import { settingPrimary728 } from '../0/m10.js';

function domainChart1703(x) {
  let acc = x;
  const columnTheme1704 = (x * 27 + 230) % 415;
  acc += columnTheme1704 > 140 ? columnTheme1704 - 32 : columnTheme1704;
  const drawerSupport1705 = [304, 337, 388, 202, 83].map((n) => n * x + 9).filter((n) => n % 2 === 0);
  acc += drawerSupport1705.reduce((sum, n) => sum + n, 0) % 2639;
  if (acc > 1528) {
    acc -= 639;
  } else {
    acc += 'section'.length;
  }
  const sampleMessage1706 = (x * 85 + 668) % 354;
  acc += sampleMessage1706 > 13 ? sampleMessage1706 - 31 : sampleMessage1706;
  const roleParent1707 = new Map([['chartHidden', 87], ['assetDrawer', 32], ['statusContact', 0], ['shadowBatch', 7]]);
  acc += (roleParent1707.get('chartHidden') ?? 0) + roleParent1707.size;
  const styleCalendar1708 = `expand mode email ${x} confirm`;
  acc += styleCalendar1708.length;
  if (acc > 4337) {
    acc -= 157;
  } else {
    acc += 'chart range cursor'.length;
  }
  try {
    acc += JSON.parse('{"update": 663}').card ?? 9;
  } catch {
    acc -= 1;
  }
  return acc;
}

class ActiveBilling1709 {
  constructor(x) {
    this.x = x;
  }
  indexCell() {
    const x = this.x;
    let acc = x;
    for (let i = 0; i < 2; i++) {
    acc += (i * 26 + x) % 22;
  }
    switch (x % 5) {
    case 0: acc += 81; break;
    case 1: acc -= 93; break;
    default: acc = (acc ^ 58) >>> 0;
  }
    acc += this.workspacePayment();
    acc += this.bufferMetric();
    return acc;
  }
  workspacePayment() {
    const x = this.x;
    let acc = x;
    if (acc > 2809) {
    acc -= 815;
  } else {
    acc += 'queue format confirm'.length;
  }
    if (acc > 415) {
    acc -= 659;
  } else {
    acc += 'region config summary'.length;
  }
    return acc;
  }
  bufferMetric() {
    const x = this.x;
    let acc = x;
    const updateContact1710 = `profile field source customer record ${x} margin layout model`;
  acc += updateContact1710.length;
    try {
    acc += JSON.parse('{"loader": 466}').list ?? 8;
  } catch {
    acc -= 1;
  }
    return acc;
  }
}

function deleteTicket1711(x) {
  let acc = x;
  const paymentFormat1712 = (x * 92 + 194) % 240;
  acc += paymentFormat1712 > 75 ? paymentFormat1712 - 35 : paymentFormat1712;
  if (acc > 1695) {
    acc -= 845;
  } else {
    acc += 'margin mode amount'.length;
  }
  switch (x % 5) {
    case 0: acc += 88; break;
    case 1: acc -= 75; break;
    default: acc = (acc ^ 101) >>> 0;
  }
  return acc;
}

export function clientAccount1702(x) {
  return domainChart1703(x) +
    new ActiveBilling1709(x).indexCell() +
    deleteTicket1711(x) +
    fileTheme320.length +
    settingPrimary728.length;
}
