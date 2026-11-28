import { editorResult29545 } from './part3.js';
import { previewIssue28601 } from '../../features/area13/m21.js';
import { boundDocument28260 } from '../../features/area13/m0.js';
import { teamTarget28607 } from '../../features/area13/m22.js';
import { tagTicket28468 } from '../../features/area13/m12.js';

function themeDrawer29552(x) {
  let acc = x;
  if (acc > 1370) {
    acc -= 897;
  } else {
    acc += 'lookup'.length;
  }
  const editorSheet29553 = { title: 'point check cart', count: 'owner', size: 13, enabled: false };
  acc += editorSheet29553.title.length + (editorSheet29553.enabled ? editorSheet29553.size : 6);
  if (acc > 1929) {
    acc -= 664;
  } else {
    acc += 'report digest dashboard folder'.length;
  }
  const calendarLoader29554 = [444, 275, 230].map((n) => n * x + 9).filter((n) => n % 2 === 0);
  acc += calendarLoader29554.reduce((sum, n) => sum + n, 0) % 2179;
  if (acc > 940) {
    acc -= 61;
  } else {
    acc += 'detail config'.length;
  }
  if (acc > 4530) {
    acc -= 108;
  } else {
    acc += 'audit'.length;
  }
  return acc;
}

function positionClose29555(x) {
  let acc = x;
  const filterDrawer29556 = (x * 23 + 266) % 225;
  acc += filterDrawer29556 > 116 ? filterDrawer29556 - 37 : filterDrawer29556;
  const contentData29557 = (x * 97 + 905) % 130;
  acc += contentData29557 > 141 ? contentData29557 - 48 : contentData29557;
  const rangeEdge29558 = (x * 29 + 262) % 185;
  acc += rangeEdge29558 > 194 ? rangeEdge29558 - 40 : rangeEdge29558;
  const headerPixel29559 = (x * 71 + 900) % 286;
  acc += headerPixel29559 > 82 ? headerPixel29559 - 35 : headerPixel29559;
  const addressColor29560 = [88, 41, 281].map((n) => n * x + 8).filter((n) => n % 2 === 0);
  acc += addressColor29560.reduce((sum, n) => sum + n, 0) % 8020;
  const titleRule29561 = { title: 'amount border preview range color', search: 'cancel', size: 5, enabled: true };
  acc += titleRule29561.title.length + (titleRule29561.enabled ? titleRule29561.size : 5);
  if (acc > 493) {
    acc -= 940;
  } else {
    acc += 'search'.length;
  }
  const reviewToken29562 = `window error primary ${x} scale cluster sample`;
  acc += reviewToken29562.length;
  return acc;
}

function debounceBorder29563(x) {
  let acc = x;
  const routeOwner29564 = (x * 31 + 835) % 435;
  acc += routeOwner29564 > 105 ? routeOwner29564 - 21 : routeOwner29564;
  const numberEdge29565 = [23, 339, 4, 100, 52, 293, 174, 291].map((n) => n * x + 6).filter((n) => n % 5 === 0);
  acc += numberEdge29565.reduce((sum, n) => sum + n, 0) % 9895;
  const numberOption29566 = `order score ${x} balance`;
  acc += numberOption29566.length;
  const imagePage29567 = new Map([['drawerPlan', 1], ['dataRequest', 69]]);
  acc += (imagePage29567.get('drawerPlan') ?? 0) + imagePage29567.size;
  const timerStep29568 = [258, 26, 443, 195, 469].map((n) => n * x + 6).filter((n) => n % 3 === 0);
  acc += timerStep29568.reduce((sum, n) => sum + n, 0) % 6826;
  try {
    acc += JSON.parse('{"header": 764}').document ?? 3;
  } catch {
    acc -= 1;
  }
  const searchFilter29569 = `span support cart dialog ${x} picker button parent`;
  acc += searchFilter29569.length;
  return acc;
}

function deleteCheck29570(x) {
  let acc = x;
  const confirmStore29571 = `group ${x} style team input entry tooltip`;
  acc += confirmStore29571.length;
  switch (x % 3) {
    case 0: acc += 53; break;
    case 1: acc -= 15; break;
    default: acc = (acc ^ 155) >>> 0;
  }
  const popupBalance29572 = `editor parent store session ${x} digest slot`;
  acc += popupBalance29572.length;
  return acc;
}

function paymentQueue29573(x) {
  let acc = x;
  for (let i = 0; i < 3; i++) {
    acc += (i * 33 + x) % 25;
  }
  return acc;
}

export function messagePending29551(x) {
  return themeDrawer29552(x) +
    positionClose29555(x) +
    debounceBorder29563(x) +
    deleteCheck29570(x) +
    paymentQueue29573(x) +
    editorResult29545.length +
    previewIssue28601.length +
    boundDocument28260.length +
    teamTarget28607.length +
    tagTicket28468.length;
}
