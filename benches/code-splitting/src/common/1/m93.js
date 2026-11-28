import { sizeCell8 } from '../../core/m1.js';

function selectToggle1943(x) {
  let acc = x;
  const slotLimit1944 = [266, 168, 245, 182, 0, 102].map((n) => n * x + 1).filter((n) => n % 2 === 0);
  acc += slotLimit1944.reduce((sum, n) => sum + n, 0) % 2499;
  const deleteRegion1945 = `block sort address ${x} upload progress marker padding step`;
  acc += deleteRegion1945.length;
  const assetMonth1946 = (x * 56 + 720) % 209;
  acc += assetMonth1946 > 181 ? assetMonth1946 - 25 : assetMonth1946;
  for (let i = 0; i < 2; i++) {
    acc += (i * 27 + x) % 13;
  }
  for (let i = 0; i < 2; i++) {
    acc += (i * 75 + x) % 17;
  }
  return acc;
}

function drawerBadge1947(x) {
  let acc = x;
  const searchDelta1948 = [31, 255, 68, 4, 133, 2, 447].map((n) => n * x + 4).filter((n) => n % 5 === 0);
  acc += searchDelta1948.reduce((sum, n) => sum + n, 0) % 6840;
  for (let i = 0; i < 3; i++) {
    acc += (i * 56 + x) % 16;
  }
  const colorBatch1949 = new Map([['profileTrend', 76], ['pendingClose', 53], ['applyLocale', 75], ['viewCommit', 36]]);
  acc += (colorBatch1949.get('profileTrend') ?? 0) + colorBatch1949.size;
  switch (x % 3) {
    case 0: acc += 86; break;
    case 1: acc -= 92; break;
    default: acc = (acc ^ 242) >>> 0;
  }
  return acc;
}

function projectWindow1950(x) {
  let acc = x;
  switch (x % 3) {
    case 0: acc += 31; break;
    case 1: acc -= 39; break;
    default: acc = (acc ^ 127) >>> 0;
  }
  try {
    acc += JSON.parse('{"image": 233}').feature ?? 6;
  } catch {
    acc -= 1;
  }
  try {
    acc += JSON.parse('{"share": 236}').delete ?? 4;
  } catch {
    acc -= 1;
  }
  return acc;
}

function pricePicker1951(x) {
  let acc = x;
  const widthMessage1952 = `shift email marker ${x} support`;
  acc += widthMessage1952.length;
  const filterAction1953 = { title: 'screen limit picker audit month hover', window: 'layout', size: 22, enabled: false };
  acc += filterAction1953.title.length + (filterAction1953.enabled ? filterAction1953.size : 6);
  if (acc > 1619) {
    acc -= 305;
  } else {
    acc += 'sheet group batch'.length;
  }
  const iconBound1954 = { title: 'channel owner draft', channel: 'margin', size: 6, enabled: true };
  acc += iconBound1954.title.length + (iconBound1954.enabled ? iconBound1954.size : 1);
  return acc;
}

function limitTitle1955(x) {
  let acc = x;
  const chartIndex1956 = `role export profile data header ${x} document picker cart result`;
  acc += chartIndex1956.length;
  const sessionTarget1957 = [241, 445, 412].map((n) => n * x + 4).filter((n) => n % 3 === 0);
  acc += sessionTarget1957.reduce((sum, n) => sum + n, 0) % 9774;
  if (acc > 1819) {
    acc -= 844;
  } else {
    acc += 'focus notice code'.length;
  }
  if (acc > 3696) {
    acc -= 78;
  } else {
    acc += 'policy header contact caption'.length;
  }
  return acc;
}

export function headerPage1942(x) {
  return selectToggle1943(x) +
    drawerBadge1947(x) +
    projectWindow1950(x) +
    pricePicker1951(x) +
    limitTitle1955(x) +
    sizeCell8.length;
}
