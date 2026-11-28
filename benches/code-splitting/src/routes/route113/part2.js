import { localeCode22254 } from './part3.js';
import { paramStep21355 } from '../../features/area9/m8.js';
import { shiftStatus21310 } from '../../features/area9/m4.js';
import { domainBadge21248 } from '../../features/area9/m0.js';
import { contactScore1713 } from '../../common/1/m79.js';

class RuleBlock22264 {
  constructor(x) {
    this.x = x;
  }
  screenColumn() {
    const x = this.x;
    let acc = x;
    const captionSetting22265 = `menu tag span ${x} media banner policy number frame`;
  acc += captionSetting22265.length;
    if (acc > 112) {
    acc -= 875;
  } else {
    acc += 'menu notice'.length;
  }
    const emailSupport22266 = [9, 11, 313, 119].map((n) => n * x + 4).filter((n) => n % 3 === 0);
  acc += emailSupport22266.reduce((sum, n) => sum + n, 0) % 5635;
    acc += this.zoneModel();
    return acc;
  }
  zoneModel() {
    const x = this.x;
    let acc = x;
    const panelMessage22267 = { title: 'progress sort hidden', project: 'content', size: 1, enabled: false };
  acc += panelMessage22267.title.length + (panelMessage22267.enabled ? panelMessage22267.size : 7);
    try {
    acc += JSON.parse('{"expand": 242}').section ?? 6;
  } catch {
    acc -= 1;
  }
    const vendorPoint22268 = new Map([['channelStyle', 96], ['stepCancel', 14], ['eventStep', 69], ['cardConfig', 83], ['layoutCategory', 30]]);
  acc += (vendorPoint22268.get('channelStyle') ?? 0) + vendorPoint22268.size;
    return acc;
  }
}

function blockStyle22269(x) {
  let acc = x;
  const widthValue22270 = (x * 80 + 71) % 83;
  acc += widthValue22270 > 8 ? widthValue22270 - 16 : widthValue22270;
  const inputProgress22271 = new Map([['childError', 47], ['pointTask', 11], ['mergeSpan', 73]]);
  acc += (inputProgress22271.get('childError') ?? 0) + inputProgress22271.size;
  const checkWidth22272 = [256, 367, 11, 363].map((n) => n * x + 3).filter((n) => n % 2 === 0);
  acc += checkWidth22272.reduce((sum, n) => sum + n, 0) % 5088;
  const loaderPosition22273 = [429, 498, 132, 181, 157, 357].map((n) => n * x + 9).filter((n) => n % 5 === 0);
  acc += loaderPosition22273.reduce((sum, n) => sum + n, 0) % 5194;
  const summaryRoute22274 = (x * 42 + 686) % 168;
  acc += summaryRoute22274 > 194 ? summaryRoute22274 - 5 : summaryRoute22274;
  return acc;
}

export function scaleMedia22263(x) {
  return new RuleBlock22264(x).screenColumn() +
    blockStyle22269(x) +
    localeCode22254.length +
    paramStep21355.length +
    shiftStatus21310.length +
    domainBadge21248.length +
    contactScore1713.length;
}
