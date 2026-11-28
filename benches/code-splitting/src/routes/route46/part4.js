import { routeEditor12189 } from './part5.js';
import { themeTotal11182 } from '../../features/area3/m35.js';
import { confirmBatch10578 } from '../../features/area3/m0.js';
import { screenAnchor645 } from '../../common/0/m2.js';

function flagUpload12196(x) {
  let acc = x;
  const actionActive12197 = new Map([['titleDrawer', 0], ['sectionData', 27], ['tooltipQuota', 87], ['bannerOwner', 44]]);
  acc += (actionActive12197.get('titleDrawer') ?? 0) + actionActive12197.size;
  switch (x % 4) {
    case 0: acc += 16; break;
    case 1: acc -= 5; break;
    default: acc = (acc ^ 150) >>> 0;
  }
  const heightMerge12198 = [54, 346, 281, 136, 473, 190].map((n) => n * x + 7).filter((n) => n % 4 === 0);
  acc += heightMerge12198.reduce((sum, n) => sum + n, 0) % 7142;
  const scheduleSupport12199 = (x * 29 + 31) % 58;
  acc += scheduleSupport12199 > 119 ? scheduleSupport12199 - 31 : scheduleSupport12199;
  const contextHeight12200 = (x * 63 + 129) % 172;
  acc += contextHeight12200 > 159 ? contextHeight12200 - 49 : contextHeight12200;
  try {
    acc += JSON.parse('{"padding": 315}').active ?? 1;
  } catch {
    acc -= 1;
  }
  const edgeThread12201 = [25, 1, 482].map((n) => n * x + 6).filter((n) => n % 5 === 0);
  acc += edgeThread12201.reduce((sum, n) => sum + n, 0) % 322;
  return acc;
}

export function metricChart12195(x) {
  return flagUpload12196(x) +
    routeEditor12189.length +
    themeTotal11182.length +
    confirmBatch10578.length +
    screenAnchor645.length;
}
