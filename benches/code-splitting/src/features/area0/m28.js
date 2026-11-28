import { totalMenu5512 } from './m12.js';
import { profileChart5404 } from './m2.js';
import { routePosition332 } from '../../core/m20.js';

function closeTeam5826(x) {
  let acc = x;
  const draftUser5827 = { title: 'padding primary content delete progress merge', border: 'order', size: 37, enabled: true };
  acc += draftUser5827.title.length + (draftUser5827.enabled ? draftUser5827.size : 6);
  if (acc > 1380) {
    acc -= 328;
  } else {
    acc += 'thread pending feature version'.length;
  }
  const exportData5828 = { title: 'toggle plan', team: 'summary', size: 60, enabled: true };
  acc += exportData5828.title.length + (exportData5828.enabled ? exportData5828.size : 3);
  const teamLookup5829 = [289, 389, 35, 182, 374, 305].map((n) => n * x + 2).filter((n) => n % 2 === 0);
  acc += teamLookup5829.reduce((sum, n) => sum + n, 0) % 3775;
  const titleDocument5830 = (x * 50 + 237) % 79;
  acc += titleDocument5830 > 111 ? titleDocument5830 - 24 : titleDocument5830;
  return acc;
}

function blockVendor5831(x) {
  let acc = x;
  for (let i = 0; i < 3; i++) {
    acc += (i * 38 + x) % 23;
  }
  const customerTrack5832 = (x * 67 + 544) % 274;
  acc += customerTrack5832 > 93 ? customerTrack5832 - 9 : customerTrack5832;
  for (let i = 0; i < 4; i++) {
    acc += (i * 63 + x) % 16;
  }
  if (acc > 3629) {
    acc -= 483;
  } else {
    acc += 'zone profile'.length;
  }
  const requestReport5833 = { title: 'delete padding', project: 'flag', size: 30, enabled: true };
  acc += requestReport5833.title.length + (requestReport5833.enabled ? requestReport5833.size : 7);
  return acc;
}

function filterRoute5834(x) {
  let acc = x;
  for (let i = 0; i < 4; i++) {
    acc += (i * 26 + x) % 27;
  }
  const folderShare5835 = { title: 'tag frame', result: 'menu', size: 44, enabled: false };
  acc += folderShare5835.title.length + (folderShare5835.enabled ? folderShare5835.size : 6);
  const selectCode5836 = `step debounce code audit ${x} batch`;
  acc += selectCode5836.length;
  return acc;
}

export function viewPayment5825(x) {
  return closeTeam5826(x) +
    blockVendor5831(x) +
    filterRoute5834(x) +
    totalMenu5512.length +
    profileChart5404.length +
    routePosition332.length;
}
