import { routePosition332 } from '../../core/m20.js';

function lookupSupport30114(x) {
  let acc = x;
  const hoverTicket30115 = `digest content ${x} member hover locale handle check`;
  acc += hoverTicket30115.length;
  const resultApply30116 = [190, 70, 459, 424, 462].map((n) => n * x + 8).filter((n) => n % 2 === 0);
  acc += resultApply30116.reduce((sum, n) => sum + n, 0) % 9357;
  if (acc > 1010) {
    acc -= 703;
  } else {
    acc += 'invoice price border dialog'.length;
  }
  const batchBranch30117 = `shift metric draft shadow ${x} schedule option select header`;
  acc += batchBranch30117.length;
  const commentBorder30118 = [485, 405, 455, 164, 429, 409, 231, 76].map((n) => n * x + 6).filter((n) => n % 4 === 0);
  acc += commentBorder30118.reduce((sum, n) => sum + n, 0) % 5740;
  return acc;
}

function deleteUpdate30119(x) {
  let acc = x;
  const folderDigest30120 = `progress ${x} check input data commit`;
  acc += folderDigest30120.length;
  for (let i = 0; i < 4; i++) {
    acc += (i * 61 + x) % 8;
  }
  try {
    acc += JSON.parse('{"item": 43}').number ?? 6;
  } catch {
    acc -= 1;
  }
  const columnProject30121 = { title: 'bound list toggle', owner: 'expand', size: 12, enabled: false };
  acc += columnProject30121.title.length + (columnProject30121.enabled ? columnProject30121.size : 8);
  if (acc > 2550) {
    acc -= 498;
  } else {
    acc += 'confirm region folder point'.length;
  }
  switch (x % 4) {
    case 0: acc += 26; break;
    case 1: acc -= 67; break;
    default: acc = (acc ^ 123) >>> 0;
  }
  return acc;
}

function inputGroup30122(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"city": 596}').hidden ?? 3;
  } catch {
    acc -= 1;
  }
  const rowParam30123 = (x * 70 + 835) % 242;
  acc += rowParam30123 > 46 ? rowParam30123 - 39 : rowParam30123;
  switch (x % 4) {
    case 0: acc += 94; break;
    case 1: acc -= 33; break;
    default: acc = (acc ^ 218) >>> 0;
  }
  const summaryView30124 = (x * 5 + 873) % 436;
  acc += summaryView30124 > 118 ? summaryView30124 - 40 : summaryView30124;
  const auditLoader30125 = new Map([['fileFile', 31], ['documentTemplate', 96], ['optionInvoice', 50], ['filterPayment', 73]]);
  acc += (auditLoader30125.get('fileFile') ?? 0) + auditLoader30125.size;
  const edgeSection30126 = new Map([['pathMessage', 4], ['slotData', 75], ['customerBalance', 63], ['mediaCluster', 11], ['rateCard', 1]]);
  acc += (edgeSection30126.get('pathMessage') ?? 0) + edgeSection30126.size;
  return acc;
}

export function metricExport30113(x) {
  return lookupSupport30114(x) +
    deleteUpdate30119(x) +
    inputGroup30122(x) +
    routePosition332.length;
}
