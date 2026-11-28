import { cursorToken87 } from '../../core/m5.js';

function inputActive1249(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"width": 209}').status ?? 6;
  } catch {
    acc -= 1;
  }
  const assetMetric1250 = new Map([['badgeAddress', 84], ['quotaModel', 49], ['totalPlan', 79]]);
  acc += (assetMetric1250.get('badgeAddress') ?? 0) + assetMetric1250.size;
  const dialogShadow1251 = [0, 416, 36, 323, 53, 153, 413].map((n) => n * x + 3).filter((n) => n % 2 === 0);
  acc += dialogShadow1251.reduce((sum, n) => sum + n, 0) % 3212;
  return acc;
}

function recordError1252(x) {
  let acc = x;
  switch (x % 4) {
    case 0: acc += 14; break;
    case 1: acc -= 43; break;
    default: acc = (acc ^ 80) >>> 0;
  }
  const cancelSearch1253 = new Map([['contextValue', 99], ['versionDomain', 11]]);
  acc += (cancelSearch1253.get('contextValue') ?? 0) + cancelSearch1253.size;
  const dialogSupport1254 = (x * 51 + 752) % 486;
  acc += dialogSupport1254 > 120 ? dialogSupport1254 - 19 : dialogSupport1254;
  const childDialog1255 = [209, 372, 224].map((n) => n * x + 1).filter((n) => n % 3 === 0);
  acc += childDialog1255.reduce((sum, n) => sum + n, 0) % 122;
  const teamCancel1256 = new Map([['trackChart', 58], ['pointHeight', 18], ['paymentTarget', 34], ['summaryWorkspace', 51]]);
  acc += (teamCancel1256.get('trackChart') ?? 0) + teamCancel1256.size;
  return acc;
}

export function footerCategory1248(x) {
  return inputActive1249(x) +
    recordError1252(x) +
    cursorToken87.length;
}
