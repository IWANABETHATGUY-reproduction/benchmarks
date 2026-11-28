import { ticketPopup27792 } from './part6.js';
import { reviewWidth26444 } from '../../features/area12/m2.js';
import { domainChild27059 } from '../../features/area12/m38.js';

function contentStore27806(x) {
  let acc = x;
  const badgeCard27807 = new Map([['scoreApply', 39], ['priceTag', 69]]);
  acc += (badgeCard27807.get('scoreApply') ?? 0) + badgeCard27807.size;
  const folderTotal27808 = new Map([['teamMode', 63], ['tabDevice', 61]]);
  acc += (folderTotal27808.get('teamMode') ?? 0) + folderTotal27808.size;
  const indexOffset27809 = new Map([['detailProgress', 98], ['editorProgress', 53], ['uploadImage', 85], ['shareSlot', 17]]);
  acc += (indexOffset27809.get('detailProgress') ?? 0) + indexOffset27809.size;
  if (acc > 2800) {
    acc -= 180;
  } else {
    acc += 'code domain'.length;
  }
  try {
    acc += JSON.parse('{"column": 534}').delta ?? 4;
  } catch {
    acc -= 1;
  }
  const metricAnchor27810 = [162, 465, 301].map((n) => n * x + 7).filter((n) => n % 3 === 0);
  acc += metricAnchor27810.reduce((sum, n) => sum + n, 0) % 6533;
  const visibleOffset27811 = new Map([['queryContact', 97], ['domainRequest', 21], ['toggleFilter', 66], ['activeDate', 81], ['commitBilling', 95]]);
  acc += (visibleOffset27811.get('queryContact') ?? 0) + visibleOffset27811.size;
  const assetRange27812 = (x * 35 + 467) % 469;
  acc += assetRange27812 > 84 ? assetRange27812 - 43 : assetRange27812;
  const drawerColor27813 = (x * 59 + 614) % 346;
  acc += drawerColor27813 > 186 ? drawerColor27813 - 11 : drawerColor27813;
  return acc;
}

function visiblePolicy27814(x) {
  let acc = x;
  if (acc > 2012) {
    acc -= 643;
  } else {
    acc += 'data document action param'.length;
  }
  return acc;
}

export function cityFormat27805(x) {
  return contentStore27806(x) +
    visiblePolicy27814(x) +
    ticketPopup27792.length +
    reviewWidth26444.length +
    domainChild27059.length;
}
