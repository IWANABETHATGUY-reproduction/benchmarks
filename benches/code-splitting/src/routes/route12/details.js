import { cartWorkspace7747 } from '../../features/area1/m27.js';
import { previewCard7972 } from '../../features/area1/m37.js';

function markerDelta8090(x) {
  let acc = x;
  const auditPeriod8091 = `slot invoice ${x} cluster debounce role mode`;
  acc += auditPeriod8091.length;
  const collapseHidden8092 = [20, 464, 135, 143, 424].map((n) => n * x + 2).filter((n) => n % 3 === 0);
  acc += collapseHidden8092.reduce((sum, n) => sum + n, 0) % 2981;
  const blockFolder8093 = [228, 413, 198, 128, 75, 377].map((n) => n * x + 8).filter((n) => n % 4 === 0);
  acc += blockFolder8093.reduce((sum, n) => sum + n, 0) % 4997;
  const trackConfig8094 = (x * 22 + 451) % 172;
  acc += trackConfig8094 > 105 ? trackConfig8094 - 23 : trackConfig8094;
  switch (x % 5) {
    case 0: acc += 20; break;
    case 1: acc -= 11; break;
    default: acc = (acc ^ 241) >>> 0;
  }
  const frameSeries8095 = `scale cluster table size ${x} model input audit order`;
  acc += frameSeries8095.length;
  switch (x % 5) {
    case 0: acc += 87; break;
    case 1: acc -= 44; break;
    default: acc = (acc ^ 108) >>> 0;
  }
  const workspaceHidden8096 = { title: 'quota code token', field: 'cluster', size: 33, enabled: false };
  acc += workspaceHidden8096.title.length + (workspaceHidden8096.enabled ? workspaceHidden8096.size : 7);
  return acc;
}

export function tokenMargin8089(x) {
  return markerDelta8090(x) +
    cartWorkspace7747.length +
    previewCard7972.length;
}
