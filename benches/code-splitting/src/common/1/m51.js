import { contentHidden167 } from '../../core/m11.js';
import { spanFooter187 } from '../../core/m12.js';
import { totalUpload640 } from '../0/m1.js';

function regionBalance1291(x) {
  let acc = x;
  switch (x % 3) {
    case 0: acc += 25; break;
    case 1: acc -= 37; break;
    default: acc = (acc ^ 117) >>> 0;
  }
  const columnQueue1292 = { title: 'expand delta metric field summary', task: 'batch', size: 55, enabled: false };
  acc += columnQueue1292.title.length + (columnQueue1292.enabled ? columnQueue1292.size : 1);
  for (let i = 0; i < 3; i++) {
    acc += (i * 18 + x) % 27;
  }
  switch (x % 3) {
    case 0: acc += 61; break;
    case 1: acc -= 88; break;
    default: acc = (acc ^ 113) >>> 0;
  }
  return acc;
}

function primaryBranch1293(x) {
  let acc = x;
  const layoutVisible1294 = new Map([['searchCategory', 52], ['pickerCity', 25]]);
  acc += (layoutVisible1294.get('searchCategory') ?? 0) + layoutVisible1294.size;
  const tokenAudit1295 = `sheet preview ${x} price image summary path`;
  acc += tokenAudit1295.length;
  const displayColor1296 = [375, 98, 277, 35, 17, 235, 429, 151].map((n) => n * x + 8).filter((n) => n % 5 === 0);
  acc += displayColor1296.reduce((sum, n) => sum + n, 0) % 6544;
  const metricWorkspace1297 = { title: 'style limit padding stream file', position: 'progress', size: 36, enabled: false };
  acc += metricWorkspace1297.title.length + (metricWorkspace1297.enabled ? metricWorkspace1297.size : 4);
  return acc;
}

function headerMode1298(x) {
  let acc = x;
  const editorVisible1299 = (x * 58 + 187) % 129;
  acc += editorVisible1299 > 25 ? editorVisible1299 - 16 : editorVisible1299;
  const cellCategory1300 = `cache ${x} action expand`;
  acc += cellCategory1300.length;
  const positionBadge1301 = (x * 6 + 977) % 22;
  acc += positionBadge1301 > 70 ? positionBadge1301 - 6 : positionBadge1301;
  if (acc > 3284) {
    acc -= 990;
  } else {
    acc += 'feature balance layout entry'.length;
  }
  const queueEntry1302 = (x * 65 + 595) % 315;
  acc += queueEntry1302 > 200 ? queueEntry1302 - 15 : queueEntry1302;
  switch (x % 4) {
    case 0: acc += 27; break;
    case 1: acc -= 49; break;
    default: acc = (acc ^ 36) >>> 0;
  }
  switch (x % 5) {
    case 0: acc += 68; break;
    case 1: acc -= 90; break;
    default: acc = (acc ^ 185) >>> 0;
  }
  try {
    acc += JSON.parse('{"edge": 586}').margin ?? 5;
  } catch {
    acc -= 1;
  }
  const previewAction1303 = [12, 130, 394, 163, 20, 430, 196, 445].map((n) => n * x + 1).filter((n) => n % 4 === 0);
  acc += previewAction1303.reduce((sum, n) => sum + n, 0) % 4537;
  return acc;
}

function buttonSample1304(x) {
  let acc = x;
  const markerSummary1305 = (x * 4 + 948) % 87;
  acc += markerSummary1305 > 106 ? markerSummary1305 - 45 : markerSummary1305;
  const tabRate1306 = (x * 83 + 631) % 256;
  acc += tabRate1306 > 142 ? tabRate1306 - 1 : tabRate1306;
  return acc;
}

export function editorGroup1290(x) {
  return regionBalance1291(x) +
    primaryBranch1293(x) +
    headerMode1298(x) +
    buttonSample1304(x) +
    contentHidden167.length +
    spanFooter187.length +
    totalUpload640.length;
}
