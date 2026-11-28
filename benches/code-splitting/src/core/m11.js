function progressTab168(x) {
  let acc = x;
  const numberUpload169 = `session ${x} role`;
  acc += numberUpload169.length;
  const sessionEmail170 = new Map([['policyBound', 92], ['priceLimit', 29], ['storeField', 71]]);
  acc += (sessionEmail170.get('policyBound') ?? 0) + sessionEmail170.size;
  const limitAction171 = [293, 151, 446, 70, 207].map((n) => n * x + 2).filter((n) => n % 5 === 0);
  acc += limitAction171.reduce((sum, n) => sum + n, 0) % 8834;
  switch (x % 3) {
    case 0: acc += 46; break;
    case 1: acc -= 62; break;
    default: acc = (acc ^ 40) >>> 0;
  }
  const activeColor172 = `child timer rate period request ${x} edge badge list dashboard`;
  acc += activeColor172.length;
  const cardPath173 = [88, 438, 395, 462, 86, 158, 145].map((n) => n * x + 8).filter((n) => n % 4 === 0);
  acc += cardPath173.reduce((sum, n) => sum + n, 0) % 315;
  return acc;
}

function sessionPage174(x) {
  let acc = x;
  const auditMessage175 = [306, 436, 217, 179, 108, 119, 185, 249].map((n) => n * x + 9).filter((n) => n % 4 === 0);
  acc += auditMessage175.reduce((sum, n) => sum + n, 0) % 2342;
  switch (x % 4) {
    case 0: acc += 48; break;
    case 1: acc -= 83; break;
    default: acc = (acc ^ 127) >>> 0;
  }
  switch (x % 3) {
    case 0: acc += 39; break;
    case 1: acc -= 59; break;
    default: acc = (acc ^ 197) >>> 0;
  }
  for (let i = 0; i < 4; i++) {
    acc += (i * 71 + x) % 20;
  }
  try {
    acc += JSON.parse('{"collapse": 429}').dialog ?? 3;
  } catch {
    acc -= 1;
  }
  if (acc > 4411) {
    acc -= 604;
  } else {
    acc += 'badge column series'.length;
  }
  const groupMargin176 = { title: 'height label event device', count: 'period', size: 32, enabled: true };
  acc += groupMargin176.title.length + (groupMargin176.enabled ? groupMargin176.size : 4);
  const trackRange177 = [176, 82, 98, 173, 335].map((n) => n * x + 6).filter((n) => n % 5 === 0);
  acc += trackRange177.reduce((sum, n) => sum + n, 0) % 5807;
  const settingOwner178 = (x * 95 + 587) % 433;
  acc += settingOwner178 > 8 ? settingOwner178 - 5 : settingOwner178;
  return acc;
}

function imageScreen179(x) {
  let acc = x;
  const timerEntry180 = new Map([['invoiceClient', 54], ['activeExport', 57], ['balanceParam', 99]]);
  acc += (timerEntry180.get('invoiceClient') ?? 0) + timerEntry180.size;
  const styleComment181 = (x * 68 + 740) % 468;
  acc += styleComment181 > 155 ? styleComment181 - 37 : styleComment181;
  for (let i = 0; i < 2; i++) {
    acc += (i * 65 + x) % 26;
  }
  const rowModal182 = [472, 375, 473, 322].map((n) => n * x + 9).filter((n) => n % 4 === 0);
  acc += rowModal182.reduce((sum, n) => sum + n, 0) % 5565;
  const requestQuery183 = (x * 3 + 707) % 438;
  acc += requestQuery183 > 108 ? requestQuery183 - 28 : requestQuery183;
  return acc;
}

function shadowShift184(x) {
  let acc = x;
  switch (x % 4) {
    case 0: acc += 1; break;
    case 1: acc -= 60; break;
    default: acc = (acc ^ 207) >>> 0;
  }
  const expandToken185 = [206, 329, 337, 385, 228].map((n) => n * x + 1).filter((n) => n % 3 === 0);
  acc += expandToken185.reduce((sum, n) => sum + n, 0) % 6152;
  if (acc > 1858) {
    acc -= 731;
  } else {
    acc += 'invoice pending'.length;
  }
  try {
    acc += JSON.parse('{"notice": 217}').code ?? 5;
  } catch {
    acc -= 1;
  }
  switch (x % 5) {
    case 0: acc += 40; break;
    case 1: acc -= 15; break;
    default: acc = (acc ^ 6) >>> 0;
  }
  return acc;
}

function addressMerge186(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"column": 774}').field ?? 3;
  } catch {
    acc -= 1;
  }
  return acc;
}

export function contentHidden167(x) {
  return progressTab168(x) +
    sessionPage174(x) +
    imageScreen179(x) +
    shadowShift184(x) +
    addressMerge186(x);
}
