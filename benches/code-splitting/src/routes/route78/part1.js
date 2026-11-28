import { pageEmail15718 } from '../../features/area6/m1.js';
import { displayPanel15742 } from '../../features/area6/m3.js';
import { calendarPolicy15759 } from '../../features/area6/m4.js';
import { settingEntry2483 } from '../../common/2/m125.js';

function marginSection16932(x) {
  let acc = x;
  const monthChannel16933 = (x * 92 + 852) % 401;
  acc += monthChannel16933 > 198 ? monthChannel16933 - 40 : monthChannel16933;
  const cardPixel16934 = `cluster column upload role ${x} screen member format`;
  acc += cardPixel16934.length;
  if (acc > 1005) {
    acc -= 133;
  } else {
    acc += 'schedule'.length;
  }
  const stepVisible16935 = `target item item action ${x} slot merge`;
  acc += stepVisible16935.length;
  const roleChart16936 = `category code page rate ${x} window policy anchor`;
  acc += roleChart16936.length;
  const assetVersion16937 = `sheet config editor mode preview ${x} screen region action filter request`;
  acc += assetVersion16937.length;
  for (let i = 0; i < 4; i++) {
    acc += (i * 16 + x) % 11;
  }
  for (let i = 0; i < 3; i++) {
    acc += (i * 34 + x) % 9;
  }
  return acc;
}

function stepCard16938(x) {
  let acc = x;
  const pendingPayment16939 = [60, 416, 72, 413, 330, 487, 320].map((n) => n * x + 9).filter((n) => n % 5 === 0);
  acc += pendingPayment16939.reduce((sum, n) => sum + n, 0) % 1690;
  const cellMargin16940 = new Map([['versionBranch', 78], ['spanAddress', 37], ['blockUpload', 85], ['rateData', 58], ['seriesQuery', 20]]);
  acc += (cellMargin16940.get('versionBranch') ?? 0) + cellMargin16940.size;
  const tokenPage16941 = [453, 195, 204, 476].map((n) => n * x + 7).filter((n) => n % 2 === 0);
  acc += tokenPage16941.reduce((sum, n) => sum + n, 0) % 2716;
  for (let i = 0; i < 2; i++) {
    acc += (i * 76 + x) % 18;
  }
  if (acc > 1547) {
    acc -= 470;
  } else {
    acc += 'shadow entry mode'.length;
  }
  const tabSection16942 = [316, 400, 483, 352, 245, 408, 246, 357].map((n) => n * x + 6).filter((n) => n % 3 === 0);
  acc += tabSection16942.reduce((sum, n) => sum + n, 0) % 8575;
  try {
    acc += JSON.parse('{"payment": 233}').screen ?? 4;
  } catch {
    acc -= 1;
  }
  return acc;
}

export function drawerCollapse16931(x) {
  return marginSection16932(x) +
    stepCard16938(x) +
    pageEmail15718.length +
    displayPanel15742.length +
    calendarPolicy15759.length +
    settingEntry2483.length;
}
