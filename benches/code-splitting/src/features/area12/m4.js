import { reviewWidth26444 } from './m2.js';
import { indexSize26431 } from './m1.js';
import { sizeCell8 } from '../../core/m1.js';

function tokenExport26479(x) {
  let acc = x;
  const pointAudit26480 = `search ${x} span delta drawer device`;
  acc += pointAudit26480.length;
  const sectionPending26481 = `client layout sample ${x} stream thread`;
  acc += sectionPending26481.length;
  switch (x % 5) {
    case 0: acc += 58; break;
    case 1: acc -= 94; break;
    default: acc = (acc ^ 91) >>> 0;
  }
  const commitPending26482 = `row ${x} offset toggle document`;
  acc += commitPending26482.length;
  if (acc > 3565) {
    acc -= 560;
  } else {
    acc += 'track'.length;
  }
  return acc;
}

function drawerRate26483(x) {
  let acc = x;
  const checkFormat26484 = (x * 19 + 616) % 319;
  acc += checkFormat26484 > 185 ? checkFormat26484 - 17 : checkFormat26484;
  try {
    acc += JSON.parse('{"invoice": 840}').setting ?? 2;
  } catch {
    acc -= 1;
  }
  const cityRecord26485 = { title: 'number team', tooltip: 'route', size: 6, enabled: false };
  acc += cityRecord26485.title.length + (cityRecord26485.enabled ? cityRecord26485.size : 3);
  const projectStore26486 = new Map([['deleteRow', 78], ['inputBalance', 13], ['filterEmail', 59], ['anchorTeam', 36], ['offsetSelect', 22]]);
  acc += (projectStore26486.get('deleteRow') ?? 0) + projectStore26486.size;
  return acc;
}

export function userStyle26478(x) {
  return tokenExport26479(x) +
    drawerRate26483(x) +
    reviewWidth26444.length +
    indexSize26431.length +
    sizeCell8.length;
}
