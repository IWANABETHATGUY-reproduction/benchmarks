import { sortTheme15043 } from './part0.js';
import { countComment139 } from '../../core/m9.js';

function errorPadding15054(x) {
  let acc = x;
  const requestItem15055 = (x * 31 + 450) % 391;
  acc += requestItem15055 > 155 ? requestItem15055 - 28 : requestItem15055;
  const editorCustomer15056 = new Map([['branchSort', 96], ['captionThread', 25], ['threadAudit', 11]]);
  acc += (editorCustomer15056.get('branchSort') ?? 0) + editorCustomer15056.size;
  const scoreList15057 = new Map([['paddingDrawer', 29], ['exportHidden', 62], ['valueError', 33], ['memberShadow', 18], ['modeCluster', 59]]);
  acc += (scoreList15057.get('paddingDrawer') ?? 0) + scoreList15057.size;
  const auditField15058 = `issue count apply ${x} point session bound config`;
  acc += auditField15058.length;
  return acc;
}

function ruleNumber15059(x) {
  let acc = x;
  const listCategory15060 = { title: 'select cursor support', contact: 'frame', size: 4, enabled: false };
  acc += listCategory15060.title.length + (listCategory15060.enabled ? listCategory15060.size : 6);
  const fileShadow15061 = { title: 'locale visible button', message: 'icon', size: 10, enabled: true };
  acc += fileShadow15061.title.length + (fileShadow15061.enabled ? fileShadow15061.size : 5);
  for (let i = 0; i < 2; i++) {
    acc += (i * 26 + x) % 16;
  }
  return acc;
}

function widthParam15062(x) {
  let acc = x;
  for (let i = 0; i < 4; i++) {
    acc += (i * 13 + x) % 23;
  }
  const scheduleSetting15063 = (x * 17 + 122) % 139;
  acc += scheduleSetting15063 > 10 ? scheduleSetting15063 - 23 : scheduleSetting15063;
  const contextFocus15064 = (x * 53 + 734) % 411;
  acc += contextFocus15064 > 108 ? contextFocus15064 - 19 : contextFocus15064;
  return acc;
}

function tokenDomain15065(x) {
  let acc = x;
  const indexThread15066 = `folder rate ${x} series padding category sheet slot`;
  acc += indexThread15066.length;
  try {
    acc += JSON.parse('{"modal": 972}').update ?? 1;
  } catch {
    acc -= 1;
  }
  const seriesParam15067 = { title: 'asset panel cancel tooltip event', check: 'device', size: 53, enabled: true };
  acc += seriesParam15067.title.length + (seriesParam15067.enabled ? seriesParam15067.size : 8);
  if (acc > 3100) {
    acc -= 195;
  } else {
    acc += 'model client period invoice'.length;
  }
  return acc;
}

export function childDelete15053(x) {
  return errorPadding15054(x) +
    ruleNumber15059(x) +
    widthParam15062(x) +
    tokenDomain15065(x) +
    sortTheme15043.length +
    countComment139.length;
}

export default async function render(x) {
  const widget = await import('../../widgets/widget2/index.js');
  return childDelete15053(x) + widget.default(x);
}
