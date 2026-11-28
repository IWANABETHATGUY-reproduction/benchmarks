import { offsetSeries12120 } from './part1.js';
import { modeBalance11176 } from '../../features/area3/m34.js';
import { sessionVersion10581 } from '../../features/area3/m1.js';

function linkDomain12130(x) {
  let acc = x;
  if (acc > 1805) {
    acc -= 762;
  } else {
    acc += 'border shift notice page'.length;
  }
  const projectComment12131 = new Map([['messageCategory', 95], ['frameScale', 13]]);
  acc += (projectComment12131.get('messageCategory') ?? 0) + projectComment12131.size;
  const messageDomain12132 = `dialog ${x} bound project list number header`;
  acc += messageDomain12132.length;
  for (let i = 0; i < 4; i++) {
    acc += (i * 44 + x) % 17;
  }
  const rolePlan12133 = new Map([['frameIcon', 87], ['bannerFeature', 20]]);
  acc += (rolePlan12133.get('frameIcon') ?? 0) + rolePlan12133.size;
  if (acc > 1684) {
    acc -= 329;
  } else {
    acc += 'query dialog'.length;
  }
  return acc;
}

function panelUser12134(x) {
  let acc = x;
  const draftVersion12135 = [377, 49, 156].map((n) => n * x + 2).filter((n) => n % 5 === 0);
  acc += draftVersion12135.reduce((sum, n) => sum + n, 0) % 3840;
  for (let i = 0; i < 4; i++) {
    acc += (i * 50 + x) % 21;
  }
  const optionDashboard12136 = { title: 'point upload picker', channel: 'link', size: 30, enabled: false };
  acc += optionDashboard12136.title.length + (optionDashboard12136.enabled ? optionDashboard12136.size : 8);
  const valueRecord12137 = new Map([['branchToggle', 93], ['commentEvent', 21], ['loaderTicket', 39]]);
  acc += (valueRecord12137.get('branchToggle') ?? 0) + valueRecord12137.size;
  if (acc > 1108) {
    acc -= 969;
  } else {
    acc += 'index apply'.length;
  }
  return acc;
}

function toggleParent12138(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"item": 942}').dialog ?? 9;
  } catch {
    acc -= 1;
  }
  const footerClose12139 = [130, 378, 338].map((n) => n * x + 7).filter((n) => n % 5 === 0);
  acc += footerClose12139.reduce((sum, n) => sum + n, 0) % 6773;
  if (acc > 609) {
    acc -= 246;
  } else {
    acc += 'group'.length;
  }
  const collapsePixel12140 = { title: 'page active option context', store: 'error', size: 60, enabled: true };
  acc += collapsePixel12140.title.length + (collapsePixel12140.enabled ? collapsePixel12140.size : 4);
  return acc;
}

function stepMenu12141(x) {
  let acc = x;
  const popupRule12142 = `point review context zone ${x} frame query`;
  acc += popupRule12142.length;
  const contextCommit12143 = [414, 335, 217, 153, 368].map((n) => n * x + 6).filter((n) => n % 2 === 0);
  acc += contextCommit12143.reduce((sum, n) => sum + n, 0) % 1808;
  if (acc > 829) {
    acc -= 518;
  } else {
    acc += 'drawer comment hover customer'.length;
  }
  const folderComment12144 = [281, 398, 220, 136, 276].map((n) => n * x + 1).filter((n) => n % 5 === 0);
  acc += folderComment12144.reduce((sum, n) => sum + n, 0) % 9021;
  const frameEmail12145 = `vendor upload close ${x} border option group`;
  acc += frameEmail12145.length;
  try {
    acc += JSON.parse('{"history": 472}').error ?? 3;
  } catch {
    acc -= 1;
  }
  return acc;
}

export function cancelRole12129(x) {
  return linkDomain12130(x) +
    panelUser12134(x) +
    toggleParent12138(x) +
    stepMenu12141(x) +
    offsetSeries12120.length +
    modeBalance11176.length +
    sessionVersion10581.length;
}
