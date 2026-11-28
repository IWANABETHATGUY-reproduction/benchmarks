import { templateSeries28012 } from './part7.js';
import { headerQuery26418 } from '../../features/area12/m0.js';
import { contactFilter26655 } from '../../features/area12/m11.js';
import { customerFormat26487 } from '../../features/area12/m5.js';
import { screenAnchor645 } from '../../common/0/m2.js';

function eventModel28021(x) {
  let acc = x;
  if (acc > 3015) {
    acc -= 534;
  } else {
    acc += 'display cursor'.length;
  }
  const sheetLabel28022 = [106, 210, 107, 32, 78, 423].map((n) => n * x + 7).filter((n) => n % 4 === 0);
  acc += sheetLabel28022.reduce((sum, n) => sum + n, 0) % 3736;
  const scaleUpload28023 = new Map([['metricFooter', 41], ['contactValue', 22], ['rateRole', 33], ['cellColor', 63], ['filterUser', 25]]);
  acc += (scaleUpload28023.get('metricFooter') ?? 0) + scaleUpload28023.size;
  const dashboardFocus28024 = new Map([['commitPosition', 57], ['collapseContent', 32], ['taskLimit', 55], ['sampleDigest', 73], ['pointDialog', 0]]);
  acc += (dashboardFocus28024.get('commitPosition') ?? 0) + dashboardFocus28024.size;
  return acc;
}

function sessionIssue28025(x) {
  let acc = x;
  const bufferShift28026 = (x * 73 + 361) % 30;
  acc += bufferShift28026 > 88 ? bufferShift28026 - 28 : bufferShift28026;
  const entryError28027 = (x * 90 + 322) % 153;
  acc += entryError28027 > 90 ? entryError28027 - 36 : entryError28027;
  const drawerCollapse28028 = new Map([['formatQuery', 1], ['storeProfile', 80], ['formatEvent', 70], ['tokenSetting', 95]]);
  acc += (drawerCollapse28028.get('formatQuery') ?? 0) + drawerCollapse28028.size;
  try {
    acc += JSON.parse('{"delta": 119}').customer ?? 5;
  } catch {
    acc -= 1;
  }
  const sampleFilter28029 = { title: 'modal filter frame workspace quota', plan: 'event', size: 20, enabled: false };
  acc += sampleFilter28029.title.length + (sampleFilter28029.enabled ? sampleFilter28029.size : 8);
  for (let i = 0; i < 4; i++) {
    acc += (i * 21 + x) % 14;
  }
  for (let i = 0; i < 4; i++) {
    acc += (i * 71 + x) % 29;
  }
  return acc;
}

export function mediaFeature28020(x) {
  return eventModel28021(x) +
    sessionIssue28025(x) +
    templateSeries28012.length +
    headerQuery26418.length +
    contactFilter26655.length +
    customerFormat26487.length +
    screenAnchor645.length;
}
