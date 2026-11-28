import { boundDocument28260 } from '../../features/area13/m0.js';
import { edgeWorkspace28481 } from '../../features/area13/m14.js';
import { deleteField1779 } from '../../common/1/m83.js';

function sizeRange28983(x) {
  let acc = x;
  const collapseTrack28984 = `card menu member pixel ${x} profile section feature`;
  acc += collapseTrack28984.length;
  const issueQueue28985 = `queue session quota item ${x} amount cluster error flag`;
  acc += issueQueue28985.length;
  switch (x % 3) {
    case 0: acc += 55; break;
    case 1: acc -= 77; break;
    default: acc = (acc ^ 197) >>> 0;
  }
  return acc;
}

function storeAction28986(x) {
  let acc = x;
  const hiddenSource28987 = `status format ${x} source config upload event picker`;
  acc += hiddenSource28987.length;
  const teamLabel28988 = `dashboard list ${x} review height`;
  acc += teamLabel28988.length;
  const clientBlock28989 = [80, 413, 72, 71, 235, 379, 335].map((n) => n * x + 1).filter((n) => n % 5 === 0);
  acc += clientBlock28989.reduce((sum, n) => sum + n, 0) % 3790;
  const fileHeader28990 = { title: 'confirm image update status date value', source: 'limit', size: 38, enabled: true };
  acc += fileHeader28990.title.length + (fileHeader28990.enabled ? fileHeader28990.size : 9);
  const groupCache28991 = [351, 428, 55, 403, 437, 470].map((n) => n * x + 1).filter((n) => n % 2 === 0);
  acc += groupCache28991.reduce((sum, n) => sum + n, 0) % 5848;
  const scoreSheet28992 = { title: 'billing page', notice: 'cancel', size: 12, enabled: true };
  acc += scoreSheet28992.title.length + (scoreSheet28992.enabled ? scoreSheet28992.size : 4);
  if (acc > 4613) {
    acc -= 895;
  } else {
    acc += 'border'.length;
  }
  const layoutLayout28993 = `locale edge merge delta ${x} score option block project`;
  acc += layoutLayout28993.length;
  return acc;
}

export function categoryWidth28982(x) {
  return sizeRange28983(x) +
    storeAction28986(x) +
    boundDocument28260.length +
    edgeWorkspace28481.length +
    deleteField1779.length;
}
