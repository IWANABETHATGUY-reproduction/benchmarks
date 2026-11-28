import { headerQuery26418 } from '../../features/area12/m0.js';
import { linkDisplay26680 } from '../../features/area12/m14.js';
import { bannerDocument2135 } from '../../common/2/m106.js';

function statusScore27095(x) {
  let acc = x;
  const cardSetting27096 = `merge number report calendar cart ${x} sample`;
  acc += cardSetting27096.length;
  const confirmIcon27097 = (x * 93 + 553) % 247;
  acc += confirmIcon27097 > 65 ? confirmIcon27097 - 38 : confirmIcon27097;
  switch (x % 5) {
    case 0: acc += 44; break;
    case 1: acc -= 7; break;
    default: acc = (acc ^ 131) >>> 0;
  }
  if (acc > 765) {
    acc -= 166;
  } else {
    acc += 'cell'.length;
  }
  return acc;
}

function domainAsset27098(x) {
  let acc = x;
  for (let i = 0; i < 4; i++) {
    acc += (i * 42 + x) % 13;
  }
  try {
    acc += JSON.parse('{"drawer": 746}').title ?? 2;
  } catch {
    acc -= 1;
  }
  const timerShadow27099 = { title: 'pending input template code event review', task: 'preview', size: 44, enabled: true };
  acc += timerShadow27099.title.length + (timerShadow27099.enabled ? timerShadow27099.size : 4);
  const quotaRow27100 = new Map([['eventTag', 4], ['footerStream', 51]]);
  acc += (quotaRow27100.get('eventTag') ?? 0) + quotaRow27100.size;
  const zoneMarker27101 = `lookup ${x} expand point team collapse`;
  acc += zoneMarker27101.length;
  if (acc > 1513) {
    acc -= 378;
  } else {
    acc += 'step'.length;
  }
  const seriesBlock27102 = (x * 48 + 388) % 75;
  acc += seriesBlock27102 > 58 ? seriesBlock27102 - 12 : seriesBlock27102;
  return acc;
}

export function orderModal27094(x) {
  return statusScore27095(x) +
    domainAsset27098(x) +
    headerQuery26418.length +
    linkDisplay26680.length +
    bannerDocument2135.length;
}
