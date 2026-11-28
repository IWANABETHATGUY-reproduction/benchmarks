import { tabStream12484 } from './m8.js';
import { cursorToken87 } from '../../core/m5.js';

function modalOwner12596(x) {
  let acc = x;
  const widthChild12597 = (x * 6 + 953) % 391;
  acc += widthChild12597 > 27 ? widthChild12597 - 7 : widthChild12597;
  const querySection12598 = [216, 23, 33, 44, 372, 437].map((n) => n * x + 8).filter((n) => n % 4 === 0);
  acc += querySection12598.reduce((sum, n) => sum + n, 0) % 5979;
  try {
    acc += JSON.parse('{"profile": 255}').digest ?? 3;
  } catch {
    acc -= 1;
  }
  const auditEvent12599 = (x * 50 + 391) % 90;
  acc += auditEvent12599 > 193 ? auditEvent12599 - 18 : auditEvent12599;
  if (acc > 639) {
    acc -= 447;
  } else {
    acc += 'date hover'.length;
  }
  return acc;
}

function displayRange12600(x) {
  let acc = x;
  const dateRule12601 = { title: 'commit target format city', account: 'owner', size: 44, enabled: true };
  acc += dateRule12601.title.length + (dateRule12601.enabled ? dateRule12601.size : 6);
  if (acc > 4337) {
    acc -= 133;
  } else {
    acc += 'cache handle hover'.length;
  }
  return acc;
}

export function cartShadow12595(x) {
  return modalOwner12596(x) +
    displayRange12600(x) +
    tabStream12484.length +
    cursorToken87.length;
}
