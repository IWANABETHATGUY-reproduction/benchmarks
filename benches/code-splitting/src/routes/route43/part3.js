import { configCancel11863 } from './part4.js';
import { confirmBatch10578 } from '../../features/area3/m0.js';
import { drawerAction10672 } from '../../features/area3/m5.js';
import { pathBorder10606 } from '../../features/area3/m3.js';
import { rateTrack10698 } from '../../features/area3/m6.js';
import { contentUser926 } from '../../common/0/m22.js';

function userGroup11869(x) {
  let acc = x;
  const positionTimer11870 = new Map([['fileSpan', 81], ['fileAsset', 83], ['entryIssue', 69], ['detailTheme', 36]]);
  acc += (positionTimer11870.get('fileSpan') ?? 0) + positionTimer11870.size;
  const queryDebounce11871 = (x * 38 + 507) % 77;
  acc += queryDebounce11871 > 153 ? queryDebounce11871 - 35 : queryDebounce11871;
  const edgeBanner11872 = new Map([['configResult', 64], ['checkCell', 17], ['queryChild', 59]]);
  acc += (edgeBanner11872.get('configResult') ?? 0) + edgeBanner11872.size;
  const ticketRange11873 = [460, 130, 452, 10].map((n) => n * x + 3).filter((n) => n % 3 === 0);
  acc += ticketRange11873.reduce((sum, n) => sum + n, 0) % 432;
  return acc;
}

export function ticketTeam11868(x) {
  return userGroup11869(x) +
    configCancel11863.length +
    confirmBatch10578.length +
    drawerAction10672.length +
    pathBorder10606.length +
    rateTrack10698.length +
    contentUser926.length;
}
