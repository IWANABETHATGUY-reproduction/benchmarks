import { historyDisplay21593 } from '../../features/area9/m23.js';
import { paramStep21355 } from '../../features/area9/m8.js';
import { settingPrimary728 } from '../../common/0/m10.js';

function pixelSection22142(x) {
  let acc = x;
  if (acc > 2597) {
    acc -= 695;
  } else {
    acc += 'frame version'.length;
  }
  try {
    acc += JSON.parse('{"trend": 955}').folder ?? 6;
  } catch {
    acc -= 1;
  }
  const commitPrice22143 = [473, 445, 90, 362, 252, 222].map((n) => n * x + 1).filter((n) => n % 2 === 0);
  acc += commitPrice22143.reduce((sum, n) => sum + n, 0) % 9975;
  const emailPadding22144 = { title: 'calendar query branch cancel', shadow: 'file', size: 8, enabled: false };
  acc += emailPadding22144.title.length + (emailPadding22144.enabled ? emailPadding22144.size : 8);
  const boundProgress22145 = (x * 84 + 94) % 291;
  acc += boundProgress22145 > 21 ? boundProgress22145 - 31 : boundProgress22145;
  return acc;
}

function memberFilter22146(x) {
  let acc = x;
  for (let i = 0; i < 4; i++) {
    acc += (i * 19 + x) % 12;
  }
  const noticeDebounce22147 = new Map([['editorHandle', 77], ['detailTooltip', 4], ['cartExport', 70]]);
  acc += (noticeDebounce22147.get('editorHandle') ?? 0) + noticeDebounce22147.size;
  const bannerPopup22148 = new Map([['queryHeight', 32], ['expandWorkspace', 38]]);
  acc += (bannerPopup22148.get('queryHeight') ?? 0) + bannerPopup22148.size;
  const deleteAudit22149 = new Map([['fieldRecord', 24], ['pathGroup', 85]]);
  acc += (deleteAudit22149.get('fieldRecord') ?? 0) + deleteAudit22149.size;
  return acc;
}

function trendWorkspace22150(x) {
  let acc = x;
  const markerItem22151 = [344, 322, 146, 369, 167, 276, 491, 251].map((n) => n * x + 6).filter((n) => n % 4 === 0);
  acc += markerItem22151.reduce((sum, n) => sum + n, 0) % 6514;
  const zoneDelta22152 = [312, 289, 407].map((n) => n * x + 6).filter((n) => n % 4 === 0);
  acc += zoneDelta22152.reduce((sum, n) => sum + n, 0) % 5242;
  const reviewPosition22153 = [444, 166, 364, 495, 235].map((n) => n * x + 2).filter((n) => n % 4 === 0);
  acc += reviewPosition22153.reduce((sum, n) => sum + n, 0) % 8659;
  const numberCheck22154 = [173, 361, 498, 255].map((n) => n * x + 6).filter((n) => n % 4 === 0);
  acc += numberCheck22154.reduce((sum, n) => sum + n, 0) % 4527;
  const focusAmount22155 = (x * 83 + 350) % 438;
  acc += focusAmount22155 > 8 ? focusAmount22155 - 8 : focusAmount22155;
  const hoverDocument22156 = { title: 'option scale', feature: 'bound', size: 33, enabled: false };
  acc += hoverDocument22156.title.length + (hoverDocument22156.enabled ? hoverDocument22156.size : 8);
  return acc;
}

export function memberModel22141(x) {
  return pixelSection22142(x) +
    memberFilter22146(x) +
    trendWorkspace22150(x) +
    historyDisplay21593.length +
    paramStep21355.length +
    settingPrimary728.length;
}
