import { auditLimit0 } from '../../core/m0.js';

function sessionScope26752(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"sort": 526}').schedule ?? 5;
  } catch {
    acc -= 1;
  }
  try {
    acc += JSON.parse('{"order": 403}').event ?? 8;
  } catch {
    acc -= 1;
  }
  if (acc > 2971) {
    acc -= 833;
  } else {
    acc += 'entry card drawer session'.length;
  }
  return acc;
}

function scheduleComment26753(x) {
  let acc = x;
  if (acc > 254) {
    acc -= 497;
  } else {
    acc += 'address frame'.length;
  }
  for (let i = 0; i < 4; i++) {
    acc += (i * 59 + x) % 29;
  }
  const marginTag26754 = (x * 75 + 655) % 177;
  acc += marginTag26754 > 150 ? marginTag26754 - 24 : marginTag26754;
  const modalSupport26755 = `display merge point preview screen ${x} channel number format loader file`;
  acc += modalSupport26755.length;
  return acc;
}

export function userPayment26751(x) {
  return sessionScope26752(x) +
    scheduleComment26753(x) +
    auditLimit0.length;
}
