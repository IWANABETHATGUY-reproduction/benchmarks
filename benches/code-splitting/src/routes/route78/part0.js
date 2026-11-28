import { drawerCollapse16931 } from './part1.js';
import { calendarPolicy15759 } from '../../features/area6/m4.js';
import { displayPanel15742 } from '../../features/area6/m3.js';
import { pageEmail15718 } from '../../features/area6/m1.js';
import { screenAnchor645 } from '../../common/0/m2.js';
import { optionEdge69 } from '../../core/m4.js';

function contactQueue16944(x) {
  let acc = x;
  const clusterSection16945 = { title: 'point child device share locale', buffer: 'cart', size: 46, enabled: true };
  acc += clusterSection16945.title.length + (clusterSection16945.enabled ? clusterSection16945.size : 9);
  const deviceCard16946 = { title: 'vendor input lookup cluster sample', height: 'expand', size: 16, enabled: true };
  acc += deviceCard16946.title.length + (deviceCard16946.enabled ? deviceCard16946.size : 7);
  const dateSection16947 = [52, 28, 480, 215].map((n) => n * x + 7).filter((n) => n % 5 === 0);
  acc += dateSection16947.reduce((sum, n) => sum + n, 0) % 7360;
  const searchTheme16948 = [447, 291, 409, 462, 465, 314].map((n) => n * x + 1).filter((n) => n % 3 === 0);
  acc += searchTheme16948.reduce((sum, n) => sum + n, 0) % 6161;
  return acc;
}

function exportSpan16949(x) {
  let acc = x;
  const resultMonth16950 = new Map([['buttonMedia', 42], ['viewTotal', 38], ['rangeWorkspace', 57]]);
  acc += (resultMonth16950.get('buttonMedia') ?? 0) + resultMonth16950.size;
  for (let i = 0; i < 2; i++) {
    acc += (i * 36 + x) % 14;
  }
  if (acc > 106) {
    acc -= 656;
  } else {
    acc += 'plan column'.length;
  }
  const tagColumn16951 = (x * 32 + 468) % 338;
  acc += tagColumn16951 > 149 ? tagColumn16951 - 35 : tagColumn16951;
  switch (x % 4) {
    case 0: acc += 62; break;
    case 1: acc -= 22; break;
    default: acc = (acc ^ 36) >>> 0;
  }
  return acc;
}

function sortSection16952(x) {
  let acc = x;
  const expandTotal16953 = (x * 50 + 129) % 490;
  acc += expandTotal16953 > 39 ? expandTotal16953 - 12 : expandTotal16953;
  const borderRate16954 = (x * 47 + 768) % 191;
  acc += borderRate16954 > 51 ? borderRate16954 - 43 : borderRate16954;
  const hoverSample16955 = { title: 'entry parent', balance: 'edge', size: 44, enabled: true };
  acc += hoverSample16955.title.length + (hoverSample16955.enabled ? hoverSample16955.size : 2);
  try {
    acc += JSON.parse('{"project": 594}').mode ?? 8;
  } catch {
    acc -= 1;
  }
  const markerModel16956 = [9, 261, 379, 15, 272].map((n) => n * x + 1).filter((n) => n % 2 === 0);
  acc += markerModel16956.reduce((sum, n) => sum + n, 0) % 5688;
  for (let i = 0; i < 2; i++) {
    acc += (i * 64 + x) % 19;
  }
  return acc;
}

function sectionFormat16957(x) {
  let acc = x;
  const issueExpand16958 = [266, 317, 476, 310, 153, 452].map((n) => n * x + 2).filter((n) => n % 4 === 0);
  acc += issueExpand16958.reduce((sum, n) => sum + n, 0) % 9323;
  try {
    acc += JSON.parse('{"feature": 669}').cursor ?? 7;
  } catch {
    acc -= 1;
  }
  const versionFeature16959 = { title: 'timer icon collapse display error', draft: 'address', size: 59, enabled: false };
  acc += versionFeature16959.title.length + (versionFeature16959.enabled ? versionFeature16959.size : 4);
  const viewProgress16960 = `date marker sheet ${x} channel filter dialog`;
  acc += viewProgress16960.length;
  return acc;
}

export function fileTotal16943(x) {
  return contactQueue16944(x) +
    exportSpan16949(x) +
    sortSection16952(x) +
    sectionFormat16957(x) +
    drawerCollapse16931.length +
    calendarPolicy15759.length +
    displayPanel15742.length +
    pageEmail15718.length +
    screenAnchor645.length +
    optionEdge69.length;
}
