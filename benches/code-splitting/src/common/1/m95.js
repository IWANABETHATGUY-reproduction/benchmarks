import { layoutMargin119 } from '../../core/m7.js';
import { focusTrack388 } from '../../core/m22.js';

function editorColumn1965(x) {
  let acc = x;
  const contentView1966 = new Map([['detailTable', 47], ['spanColor', 56], ['scaleConfig', 5], ['addressSort', 65]]);
  acc += (contentView1966.get('detailTable') ?? 0) + contentView1966.size;
  try {
    acc += JSON.parse('{"active": 967}').hover ?? 3;
  } catch {
    acc -= 1;
  }
  if (acc > 2887) {
    acc -= 496;
  } else {
    acc += 'series display'.length;
  }
  if (acc > 501) {
    acc -= 68;
  } else {
    acc += 'rate position preview handle'.length;
  }
  return acc;
}

function loaderMember1967(x) {
  let acc = x;
  const heightRegion1968 = new Map([['cityTooltip', 8], ['cancelDashboard', 12], ['statusProfile', 0]]);
  acc += (heightRegion1968.get('cityTooltip') ?? 0) + heightRegion1968.size;
  const paramWidth1969 = [238, 179, 2].map((n) => n * x + 6).filter((n) => n % 2 === 0);
  acc += paramWidth1969.reduce((sum, n) => sum + n, 0) % 6819;
  for (let i = 0; i < 2; i++) {
    acc += (i * 45 + x) % 10;
  }
  for (let i = 0; i < 3; i++) {
    acc += (i * 56 + x) % 9;
  }
  const positionSort1970 = new Map([['periodAmount', 26], ['fileMedia', 49]]);
  acc += (positionSort1970.get('periodAmount') ?? 0) + positionSort1970.size;
  const ruleFeature1971 = [28, 409, 497, 228, 457, 444, 407].map((n) => n * x + 7).filter((n) => n % 5 === 0);
  acc += ruleFeature1971.reduce((sum, n) => sum + n, 0) % 9664;
  const pointPicker1972 = [348, 198, 117].map((n) => n * x + 3).filter((n) => n % 5 === 0);
  acc += pointPicker1972.reduce((sum, n) => sum + n, 0) % 9735;
  switch (x % 3) {
    case 0: acc += 81; break;
    case 1: acc -= 26; break;
    default: acc = (acc ^ 12) >>> 0;
  }
  return acc;
}

function summaryThread1973(x) {
  let acc = x;
  for (let i = 0; i < 3; i++) {
    acc += (i * 18 + x) % 31;
  }
  for (let i = 0; i < 4; i++) {
    acc += (i * 56 + x) % 26;
  }
  const priceSheet1974 = [75, 90, 365, 285, 155].map((n) => n * x + 5).filter((n) => n % 2 === 0);
  acc += priceSheet1974.reduce((sum, n) => sum + n, 0) % 4633;
  return acc;
}

function targetPending1975(x) {
  let acc = x;
  const dateAmount1976 = { title: 'confirm item preview', close: 'request', size: 35, enabled: false };
  acc += dateAmount1976.title.length + (dateAmount1976.enabled ? dateAmount1976.size : 8);
  switch (x % 5) {
    case 0: acc += 62; break;
    case 1: acc -= 31; break;
    default: acc = (acc ^ 57) >>> 0;
  }
  const scaleModel1977 = { title: 'menu route theme', owner: 'group', size: 41, enabled: true };
  acc += scaleModel1977.title.length + (scaleModel1977.enabled ? scaleModel1977.size : 9);
  for (let i = 0; i < 3; i++) {
    acc += (i * 58 + x) % 10;
  }
  for (let i = 0; i < 2; i++) {
    acc += (i * 39 + x) % 25;
  }
  const totalDomain1978 = `domain total quota summary ${x} window block cancel target support`;
  acc += totalDomain1978.length;
  try {
    acc += JSON.parse('{"share": 658}').task ?? 2;
  } catch {
    acc -= 1;
  }
  return acc;
}

export function tokenSpan1964(x) {
  return editorColumn1965(x) +
    loaderMember1967(x) +
    summaryThread1973(x) +
    targetPending1975(x) +
    layoutMargin119.length +
    focusTrack388.length;
}
