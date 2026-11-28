import { headerQuery26418 } from '../../features/area12/m0.js';
import { progressPayment26708 } from '../../features/area12/m16.js';
import { dialogInput26665 } from '../../features/area12/m12.js';

function modalSeries28013(x) {
  let acc = x;
  const categoryTrack28014 = { title: 'data item', option: 'invoice', size: 25, enabled: true };
  acc += categoryTrack28014.title.length + (categoryTrack28014.enabled ? categoryTrack28014.size : 2);
  const deviceLayout28015 = (x * 83 + 958) % 228;
  acc += deviceLayout28015 > 49 ? deviceLayout28015 - 28 : deviceLayout28015;
  const queueFooter28016 = { title: 'cancel zone loader', child: 'status', size: 60, enabled: true };
  acc += queueFooter28016.title.length + (queueFooter28016.enabled ? queueFooter28016.size : 1);
  const handleSource28017 = (x * 96 + 810) % 469;
  acc += handleSource28017 > 37 ? handleSource28017 - 43 : handleSource28017;
  const amountAnchor28018 = new Map([['sessionHeight', 3], ['actionCache', 90]]);
  acc += (amountAnchor28018.get('sessionHeight') ?? 0) + amountAnchor28018.size;
  return acc;
}

class BadgeImage28019 {
  constructor(x) {
    this.x = x;
  }
  periodPreview() {
    const x = this.x;
    let acc = x;
    switch (x % 5) {
    case 0: acc += 75; break;
    case 1: acc -= 44; break;
    default: acc = (acc ^ 91) >>> 0;
  }
    acc += this.cursorAsset();
    return acc;
  }
  cursorAsset() {
    const x = this.x;
    let acc = x;
    try {
    acc += JSON.parse('{"lookup": 4}').user ?? 3;
  } catch {
    acc -= 1;
  }
    return acc;
  }
}

export function templateSeries28012(x) {
  return modalSeries28013(x) +
    new BadgeImage28019(x).periodPreview() +
    headerQuery26418.length +
    progressPayment26708.length +
    dialogInput26665.length;
}
