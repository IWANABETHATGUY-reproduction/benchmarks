import { auditLimit0 } from '../../core/m0.js';
import { pageDetail1372 } from '../../common/1/m57.js';

function shadowRate12458(x) {
  let acc = x;
  const projectFeature12459 = [245, 94, 115, 1, 412].map((n) => n * x + 6).filter((n) => n % 4 === 0);
  acc += projectFeature12459.reduce((sum, n) => sum + n, 0) % 7285;
  const styleCluster12460 = (x * 46 + 452) % 216;
  acc += styleCluster12460 > 176 ? styleCluster12460 - 26 : styleCluster12460;
  if (acc > 4821) {
    acc -= 85;
  } else {
    acc += 'device export feature close'.length;
  }
  const quotaData12461 = (x * 69 + 610) % 117;
  acc += quotaData12461 > 141 ? quotaData12461 - 5 : quotaData12461;
  const primaryPolicy12462 = new Map([['footerContext', 16], ['tooltipCaption', 51], ['frameCart', 39], ['tabPreview', 10], ['entryReport', 64]]);
  acc += (primaryPolicy12462.get('footerContext') ?? 0) + primaryPolicy12462.size;
  const deltaVendor12463 = [293, 431, 9, 431, 251].map((n) => n * x + 7).filter((n) => n % 5 === 0);
  acc += deltaVendor12463.reduce((sum, n) => sum + n, 0) % 2588;
  const paymentFlag12464 = `tooltip region cache loader ${x} quota`;
  acc += paymentFlag12464.length;
  try {
    acc += JSON.parse('{"search": 46}').parent ?? 1;
  } catch {
    acc -= 1;
  }
  return acc;
}

function cardDialog12465(x) {
  let acc = x;
  const borderAnchor12466 = (x * 16 + 389) % 157;
  acc += borderAnchor12466 > 194 ? borderAnchor12466 - 41 : borderAnchor12466;
  const ruleAddress12467 = `email padding vendor shift ${x} locale`;
  acc += ruleAddress12467.length;
  const scheduleDigest12468 = [411, 334, 221].map((n) => n * x + 4).filter((n) => n % 5 === 0);
  acc += scheduleDigest12468.reduce((sum, n) => sum + n, 0) % 4823;
  const trackClient12469 = { title: 'sort message chart', rule: 'card', size: 43, enabled: true };
  acc += trackClient12469.title.length + (trackClient12469.enabled ? trackClient12469.size : 8);
  if (acc > 2175) {
    acc -= 856;
  } else {
    acc += 'address thread workspace upload'.length;
  }
  const queueStream12470 = [258, 96, 379, 492, 152, 356].map((n) => n * x + 3).filter((n) => n % 2 === 0);
  acc += queueStream12470.reduce((sum, n) => sum + n, 0) % 4977;
  try {
    acc += JSON.parse('{"confirm": 781}').queue ?? 7;
  } catch {
    acc -= 1;
  }
  return acc;
}

export function actionHeader12457(x) {
  return shadowRate12458(x) +
    cardDialog12465(x) +
    auditLimit0.length +
    pageDetail1372.length;
}
