import { auditLimit0 } from '../../core/m0.js';

function fieldCheck1070(x) {
  let acc = x;
  const paramTheme1071 = `folder slot ${x} range active owner queue error`;
  acc += paramTheme1071.length;
  const periodGroup1072 = [49, 422, 463, 228].map((n) => n * x + 7).filter((n) => n % 2 === 0);
  acc += periodGroup1072.reduce((sum, n) => sum + n, 0) % 9213;
  try {
    acc += JSON.parse('{"email": 836}').panel ?? 9;
  } catch {
    acc -= 1;
  }
  switch (x % 3) {
    case 0: acc += 79; break;
    case 1: acc -= 29; break;
    default: acc = (acc ^ 137) >>> 0;
  }
  if (acc > 2015) {
    acc -= 778;
  } else {
    acc += 'export'.length;
  }
  const categoryChild1073 = (x * 93 + 390) % 385;
  acc += categoryChild1073 > 182 ? categoryChild1073 - 42 : categoryChild1073;
  for (let i = 0; i < 4; i++) {
    acc += (i * 70 + x) % 10;
  }
  switch (x % 4) {
    case 0: acc += 65; break;
    case 1: acc -= 78; break;
    default: acc = (acc ^ 59) >>> 0;
  }
  const batchActive1074 = new Map([['limitLoader', 47], ['iconButton', 54], ['scheduleCart', 28], ['modeHover', 71]]);
  acc += (batchActive1074.get('limitLoader') ?? 0) + batchActive1074.size;
  return acc;
}

function cancelValue1075(x) {
  let acc = x;
  for (let i = 0; i < 2; i++) {
    acc += (i * 31 + x) % 24;
  }
  const localeEntry1076 = `bound image theme primary ${x} message banner`;
  acc += localeEntry1076.length;
  try {
    acc += JSON.parse('{"category": 498}').commit ?? 5;
  } catch {
    acc -= 1;
  }
  const childCommit1077 = (x * 63 + 591) % 42;
  acc += childCommit1077 > 166 ? childCommit1077 - 41 : childCommit1077;
  if (acc > 4941) {
    acc -= 773;
  } else {
    acc += 'ticket cache detail'.length;
  }
  const invoiceSelect1078 = [156, 447, 289, 30, 277, 335, 367, 98].map((n) => n * x + 8).filter((n) => n % 3 === 0);
  acc += invoiceSelect1078.reduce((sum, n) => sum + n, 0) % 6264;
  switch (x % 5) {
    case 0: acc += 41; break;
    case 1: acc -= 82; break;
    default: acc = (acc ^ 132) >>> 0;
  }
  try {
    acc += JSON.parse('{"anchor": 600}').export ?? 8;
  } catch {
    acc -= 1;
  }
  const tableToken1079 = (x * 94 + 639) % 156;
  acc += tableToken1079 > 74 ? tableToken1079 - 32 : tableToken1079;
  return acc;
}

function groupExport1080(x) {
  let acc = x;
  const rateHeader1081 = [300, 295, 420, 87, 308, 144, 116].map((n) => n * x + 4).filter((n) => n % 3 === 0);
  acc += rateHeader1081.reduce((sum, n) => sum + n, 0) % 1834;
  const detailApply1082 = `menu item offset loader collapse ${x} primary`;
  acc += detailApply1082.length;
  return acc;
}

export function labelDocument1069(x) {
  return fieldCheck1070(x) +
    cancelValue1075(x) +
    groupExport1080(x) +
    auditLimit0.length;
}
