import { invoiceCity5415 } from './m3.js';
import { featureHistory5386 } from './m0.js';
import { clientSize405 } from '../../core/m24.js';

function detailStyle5647(x) {
  let acc = x;
  for (let i = 0; i < 2; i++) {
    acc += (i * 18 + x) % 14;
  }
  switch (x % 4) {
    case 0: acc += 81; break;
    case 1: acc -= 35; break;
    default: acc = (acc ^ 114) >>> 0;
  }
  const styleDetail5648 = `group event issue param setting ${x} error`;
  acc += styleDetail5648.length;
  if (acc > 3092) {
    acc -= 227;
  } else {
    acc += 'address'.length;
  }
  const reviewReview5649 = { title: 'address visible width invoice', detail: 'history', size: 47, enabled: true };
  acc += reviewReview5649.title.length + (reviewReview5649.enabled ? reviewReview5649.size : 3);
  if (acc > 3853) {
    acc -= 894;
  } else {
    acc += 'month draft column'.length;
  }
  const ownerMode5650 = (x * 9 + 82) % 11;
  acc += ownerMode5650 > 187 ? ownerMode5650 - 19 : ownerMode5650;
  return acc;
}

class ExpandDelete5651 {
  constructor(x) {
    this.x = x;
  }
  previewPixel() {
    const x = this.x;
    let acc = x;
    switch (x % 5) {
    case 0: acc += 13; break;
    case 1: acc -= 99; break;
    default: acc = (acc ^ 146) >>> 0;
  }
    const labelProject5652 = { title: 'thread border', range: 'point', size: 12, enabled: false };
  acc += labelProject5652.title.length + (labelProject5652.enabled ? labelProject5652.size : 8);
    acc += this.tokenField();
    return acc;
  }
  tokenField() {
    const x = this.x;
    let acc = x;
    try {
    acc += JSON.parse('{"scope": 136}').icon ?? 1;
  } catch {
    acc -= 1;
  }
    switch (x % 3) {
    case 0: acc += 66; break;
    case 1: acc -= 21; break;
    default: acc = (acc ^ 55) >>> 0;
  }
    return acc;
  }
}

function ticketScreen5653(x) {
  let acc = x;
  for (let i = 0; i < 4; i++) {
    acc += (i * 24 + x) % 12;
  }
  const progressCart5654 = (x * 22 + 572) % 414;
  acc += progressCart5654 > 196 ? progressCart5654 - 50 : progressCart5654;
  const stepWidth5655 = { title: 'invoice count folder badge timer', request: 'score', size: 21, enabled: false };
  acc += stepWidth5655.title.length + (stepWidth5655.enabled ? stepWidth5655.size : 6);
  const childPeriod5656 = `token client list pixel version ${x} select`;
  acc += childPeriod5656.length;
  const hiddenBuffer5657 = [309, 90, 216, 492, 156, 251].map((n) => n * x + 9).filter((n) => n % 3 === 0);
  acc += hiddenBuffer5657.reduce((sum, n) => sum + n, 0) % 2970;
  if (acc > 1819) {
    acc -= 679;
  } else {
    acc += 'schedule caption step option'.length;
  }
  return acc;
}

class AuditFeature5658 {
  constructor(x) {
    this.x = x;
  }
  memberNotice() {
    const x = this.x;
    let acc = x;
    const editorEdge5659 = (x * 49 + 641) % 37;
  acc += editorEdge5659 > 116 ? editorEdge5659 - 29 : editorEdge5659;
    acc += this.rangeBatch();
    acc += this.metricEntry();
    return acc;
  }
  rangeBatch() {
    const x = this.x;
    let acc = x;
    switch (x % 5) {
    case 0: acc += 17; break;
    case 1: acc -= 12; break;
    default: acc = (acc ^ 215) >>> 0;
  }
    return acc;
  }
  metricEntry() {
    const x = this.x;
    let acc = x;
    const quotaSeries5660 = new Map([['formatBorder', 50], ['addressPoint', 97], ['reviewProgress', 53], ['handleCalendar', 18], ['clusterStep', 38]]);
  acc += (quotaSeries5660.get('formatBorder') ?? 0) + quotaSeries5660.size;
    return acc;
  }
}

class LocaleCart5661 {
  constructor(x) {
    this.x = x;
  }
  hoverScope() {
    const x = this.x;
    let acc = x;
    switch (x % 5) {
    case 0: acc += 87; break;
    case 1: acc -= 21; break;
    default: acc = (acc ^ 50) >>> 0;
  }
    try {
    acc += JSON.parse('{"margin": 433}').mode ?? 4;
  } catch {
    acc -= 1;
  }
    const applyBorder5662 = `queue path select ${x} collapse project`;
  acc += applyBorder5662.length;
    for (let i = 0; i < 2; i++) {
    acc += (i * 35 + x) % 13;
  }
    return acc;
  }
}

function inputComment5663(x) {
  let acc = x;
  const detailTemplate5664 = new Map([['customerAnchor', 48], ['teamPopup', 8]]);
  acc += (detailTemplate5664.get('customerAnchor') ?? 0) + detailTemplate5664.size;
  return acc;
}

export function emailNotice5646(x) {
  return detailStyle5647(x) +
    new ExpandDelete5651(x).previewPixel() +
    ticketScreen5653(x) +
    new AuditFeature5658(x).memberNotice() +
    new LocaleCart5661(x).hoverScope() +
    inputComment5663(x) +
    invoiceCity5415.length +
    featureHistory5386.length +
    clientSize405.length;
}
