import { toggleStep14000 } from '../../features/area5/m0.js';
import { contactView14277 } from '../../features/area5/m22.js';
import { orderAsset2734 } from '../../common/2/m148.js';

function closePopup15137(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"share": 571}').expand ?? 2;
  } catch {
    acc -= 1;
  }
  const inputPolicy15138 = { title: 'icon plan anchor', panel: 'delta', size: 57, enabled: false };
  acc += inputPolicy15138.title.length + (inputPolicy15138.enabled ? inputPolicy15138.size : 9);
  for (let i = 0; i < 3; i++) {
    acc += (i * 33 + x) % 21;
  }
  const iconSample15139 = `month title cancel display point ${x} frame vendor model`;
  acc += iconSample15139.length;
  return acc;
}

function assetCustomer15140(x) {
  let acc = x;
  const pixelSize15141 = `track order bound height export ${x} anchor hidden code`;
  acc += pixelSize15141.length;
  try {
    acc += JSON.parse('{"buffer": 721}').commit ?? 7;
  } catch {
    acc -= 1;
  }
  const frameEdge15142 = `zone email button ${x} city`;
  acc += frameEdge15142.length;
  if (acc > 4642) {
    acc -= 120;
  } else {
    acc += 'screen region model payment'.length;
  }
  return acc;
}

function quotaDrawer15143(x) {
  let acc = x;
  const captionResult15144 = (x * 12 + 725) % 143;
  acc += captionResult15144 > 126 ? captionResult15144 - 49 : captionResult15144;
  const eventMetric15145 = { title: 'detail cache cart category config', image: 'scale', size: 20, enabled: true };
  acc += eventMetric15145.title.length + (eventMetric15145.enabled ? eventMetric15145.size : 7);
  switch (x % 5) {
    case 0: acc += 43; break;
    case 1: acc -= 62; break;
    default: acc = (acc ^ 127) >>> 0;
  }
  try {
    acc += JSON.parse('{"task": 616}').owner ?? 9;
  } catch {
    acc -= 1;
  }
  const recordHandle15146 = [479, 149, 188].map((n) => n * x + 1).filter((n) => n % 2 === 0);
  acc += recordHandle15146.reduce((sum, n) => sum + n, 0) % 238;
  if (acc > 241) {
    acc -= 542;
  } else {
    acc += 'input window popup'.length;
  }
  return acc;
}

class SourceData15147 {
  constructor(x) {
    this.x = x;
  }
  statusOwner() {
    const x = this.x;
    let acc = x;
    const vendorTitle15148 = [359, 198, 297, 482, 155].map((n) => n * x + 1).filter((n) => n % 4 === 0);
  acc += vendorTitle15148.reduce((sum, n) => sum + n, 0) % 5571;
    switch (x % 3) {
    case 0: acc += 44; break;
    case 1: acc -= 56; break;
    default: acc = (acc ^ 19) >>> 0;
  }
    acc += this.scopeMessage();
    return acc;
  }
  scopeMessage() {
    const x = this.x;
    let acc = x;
    if (acc > 875) {
    acc -= 725;
  } else {
    acc += 'token primary'.length;
  }
    const countFile15149 = [442, 182, 294, 316].map((n) => n * x + 8).filter((n) => n % 4 === 0);
  acc += countFile15149.reduce((sum, n) => sum + n, 0) % 9164;
    return acc;
  }
}

export function tabParent15136(x) {
  return closePopup15137(x) +
    assetCustomer15140(x) +
    quotaDrawer15143(x) +
    new SourceData15147(x).statusOwner() +
    toggleStep14000.length +
    contactView14277.length +
    orderAsset2734.length;
}
