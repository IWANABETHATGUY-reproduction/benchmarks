import { styleClose17514 } from './m2.js';
import { optionEdge69 } from '../../core/m4.js';
import { buttonUpdate653 } from '../../common/0/m3.js';

function ticketPath18103(x) {
  let acc = x;
  const cursorBanner18104 = [310, 58, 311, 357, 249].map((n) => n * x + 7).filter((n) => n % 4 === 0);
  acc += cursorBanner18104.reduce((sum, n) => sum + n, 0) % 8490;
  const addressNumber18105 = new Map([['frameClient', 8], ['assetPage', 16]]);
  acc += (addressNumber18105.get('frameClient') ?? 0) + addressNumber18105.size;
  const borderSetting18106 = [133, 489, 161, 33, 490, 291].map((n) => n * x + 1).filter((n) => n % 3 === 0);
  acc += borderSetting18106.reduce((sum, n) => sum + n, 0) % 6583;
  switch (x % 4) {
    case 0: acc += 9; break;
    case 1: acc -= 79; break;
    default: acc = (acc ^ 72) >>> 0;
  }
  const displayAudit18107 = [450, 215, 368, 209, 133].map((n) => n * x + 1).filter((n) => n % 3 === 0);
  acc += displayAudit18107.reduce((sum, n) => sum + n, 0) % 3162;
  const displayAnchor18108 = (x * 36 + 788) % 184;
  acc += displayAnchor18108 > 71 ? displayAnchor18108 - 28 : displayAnchor18108;
  const tableSample18109 = (x * 96 + 335) % 75;
  acc += tableSample18109 > 111 ? tableSample18109 - 9 : tableSample18109;
  switch (x % 4) {
    case 0: acc += 67; break;
    case 1: acc -= 45; break;
    default: acc = (acc ^ 27) >>> 0;
  }
  const dialogRow18110 = [135, 122, 190, 123, 317].map((n) => n * x + 8).filter((n) => n % 4 === 0);
  acc += dialogRow18110.reduce((sum, n) => sum + n, 0) % 2019;
  return acc;
}

function tabSlot18111(x) {
  let acc = x;
  if (acc > 1797) {
    acc -= 974;
  } else {
    acc += 'child config history'.length;
  }
  try {
    acc += JSON.parse('{"section": 545}').drawer ?? 9;
  } catch {
    acc -= 1;
  }
  for (let i = 0; i < 3; i++) {
    acc += (i * 41 + x) % 27;
  }
  const rowPadding18112 = `offset rate report shadow ticket ${x} contact`;
  acc += rowPadding18112.length;
  return acc;
}

function contactDrawer18113(x) {
  let acc = x;
  switch (x % 4) {
    case 0: acc += 35; break;
    case 1: acc -= 29; break;
    default: acc = (acc ^ 164) >>> 0;
  }
  for (let i = 0; i < 3; i++) {
    acc += (i * 3 + x) % 30;
  }
  const badgeLoader18114 = { title: 'queue rule invoice', panel: 'progress', size: 2, enabled: true };
  acc += badgeLoader18114.title.length + (badgeLoader18114.enabled ? badgeLoader18114.size : 4);
  const quotaVisible18115 = `code collapse share position ${x} padding order`;
  acc += quotaVisible18115.length;
  return acc;
}

export function limitCustomer18102(x) {
  return ticketPath18103(x) +
    tabSlot18111(x) +
    contactDrawer18113(x) +
    styleClose17514.length +
    optionEdge69.length +
    buttonUpdate653.length;
}
