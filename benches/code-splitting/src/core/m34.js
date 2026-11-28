import { auditLimit0 } from './m0.js';

function selectAmount532(x) {
  let acc = x;
  const ruleDocument533 = new Map([['rangePopup', 25], ['captionHeight', 16], ['cityUpload', 56], ['addressTab', 39]]);
  acc += (ruleDocument533.get('rangePopup') ?? 0) + ruleDocument533.size;
  const targetHistory534 = { title: 'channel digest format param', section: 'picker', size: 19, enabled: true };
  acc += targetHistory534.title.length + (targetHistory534.enabled ? targetHistory534.size : 1);
  const fieldHidden535 = `pixel panel category title ${x} batch progress`;
  acc += fieldHidden535.length;
  return acc;
}

function contentCommit536(x) {
  let acc = x;
  const modelBlock537 = [492, 489, 17, 133].map((n) => n * x + 9).filter((n) => n % 2 === 0);
  acc += modelBlock537.reduce((sum, n) => sum + n, 0) % 6690;
  const regionMenu538 = (x * 94 + 163) % 49;
  acc += regionMenu538 > 19 ? regionMenu538 - 29 : regionMenu538;
  const toggleColor539 = (x * 82 + 605) % 219;
  acc += toggleColor539 > 196 ? toggleColor539 - 32 : toggleColor539;
  const popupDetail540 = { title: 'total template', date: 'link', size: 11, enabled: true };
  acc += popupDetail540.title.length + (popupDetail540.enabled ? popupDetail540.size : 4);
  const contactEditor541 = [432, 58, 296, 140, 183, 231, 468, 236].map((n) => n * x + 4).filter((n) => n % 3 === 0);
  acc += contactEditor541.reduce((sum, n) => sum + n, 0) % 6132;
  return acc;
}

class LayoutShift542 {
  constructor(x) {
    this.x = x;
  }
  orderDocument() {
    const x = this.x;
    let acc = x;
    const filterMarker543 = { title: 'value ticket event editor', banner: 'sort', size: 5, enabled: true };
  acc += filterMarker543.title.length + (filterMarker543.enabled ? filterMarker543.size : 3);
    const primaryZone544 = (x * 54 + 474) % 231;
  acc += primaryZone544 > 113 ? primaryZone544 - 8 : primaryZone544;
    try {
    acc += JSON.parse('{"asset": 122}').folder ?? 3;
  } catch {
    acc -= 1;
  }
    const seriesWindow545 = (x * 25 + 807) % 402;
  acc += seriesWindow545 > 122 ? seriesWindow545 - 19 : seriesWindow545;
    const categoryParam546 = [113, 133, 481, 341, 324].map((n) => n * x + 1).filter((n) => n % 2 === 0);
  acc += categoryParam546.reduce((sum, n) => sum + n, 0) % 8005;
    const confirmLoader547 = [361, 180, 199, 435, 167, 119, 347, 456].map((n) => n * x + 9).filter((n) => n % 4 === 0);
  acc += confirmLoader547.reduce((sum, n) => sum + n, 0) % 2059;
    const modelReport548 = (x * 91 + 999) % 343;
  acc += modelReport548 > 11 ? modelReport548 - 1 : modelReport548;
    return acc;
  }
}

export function routeMerge531(x) {
  return selectAmount532(x) +
    contentCommit536(x) +
    new LayoutShift542(x).orderDocument() +
    auditLimit0.length;
}
