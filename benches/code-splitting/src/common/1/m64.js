import { sizeCell8 } from '../../core/m1.js';
import { tagFlag130 } from '../../core/m8.js';
import { domainCustomer819 } from '../0/m15.js';

function timerChart1489(x) {
  let acc = x;
  const tokenCaption1490 = new Map([['commitSummary', 42], ['indexRegion', 90], ['loaderUpload', 87], ['listCheck', 14], ['collapseAction', 82]]);
  acc += (tokenCaption1490.get('commitSummary') ?? 0) + tokenCaption1490.size;
  const noticeProgress1491 = `schedule tooltip ${x} category team tab date margin`;
  acc += noticeProgress1491.length;
  switch (x % 5) {
    case 0: acc += 98; break;
    case 1: acc -= 43; break;
    default: acc = (acc ^ 30) >>> 0;
  }
  switch (x % 4) {
    case 0: acc += 51; break;
    case 1: acc -= 31; break;
    default: acc = (acc ^ 197) >>> 0;
  }
  const shadowNumber1492 = (x * 41 + 480) % 59;
  acc += shadowNumber1492 > 88 ? shadowNumber1492 - 49 : shadowNumber1492;
  return acc;
}

function debounceAddress1493(x) {
  let acc = x;
  for (let i = 0; i < 3; i++) {
    acc += (i * 36 + x) % 21;
  }
  const regionSize1494 = { title: 'cluster hover', project: 'color', size: 19, enabled: false };
  acc += regionSize1494.title.length + (regionSize1494.enabled ? regionSize1494.size : 6);
  const visibleUpdate1495 = new Map([['valueMode', 29], ['widthStore', 46], ['citySetting', 38]]);
  acc += (visibleUpdate1495.get('valueMode') ?? 0) + visibleUpdate1495.size;
  const contactPanel1496 = `rule display ${x} account cell sort`;
  acc += contactPanel1496.length;
  return acc;
}

export function messageItem1488(x) {
  return timerChart1489(x) +
    debounceAddress1493(x) +
    sizeCell8.length +
    tagFlag130.length +
    domainCustomer819.length;
}
