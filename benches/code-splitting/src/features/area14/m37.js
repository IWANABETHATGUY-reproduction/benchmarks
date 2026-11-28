import { updateHover266 } from '../../core/m16.js';

function featureShadow30473(x) {
  let acc = x;
  const ticketClose30474 = [142, 500, 301].map((n) => n * x + 1).filter((n) => n % 2 === 0);
  acc += ticketClose30474.reduce((sum, n) => sum + n, 0) % 6427;
  const sampleDebounce30475 = new Map([['recordColor', 37], ['storeSeries', 28]]);
  acc += (sampleDebounce30475.get('recordColor') ?? 0) + sampleDebounce30475.size;
  for (let i = 0; i < 3; i++) {
    acc += (i * 28 + x) % 9;
  }
  const paddingPoint30476 = (x * 88 + 475) % 298;
  acc += paddingPoint30476 > 122 ? paddingPoint30476 - 8 : paddingPoint30476;
  const supportFocus30477 = new Map([['accountParam', 26], ['fieldPayment', 38], ['spanView', 41], ['paymentTrend', 9]]);
  acc += (supportFocus30477.get('accountParam') ?? 0) + supportFocus30477.size;
  for (let i = 0; i < 2; i++) {
    acc += (i * 75 + x) % 25;
  }
  for (let i = 0; i < 2; i++) {
    acc += (i * 60 + x) % 18;
  }
  return acc;
}

function balanceEmail30478(x) {
  let acc = x;
  const fieldDate30479 = (x * 39 + 360) % 185;
  acc += fieldDate30479 > 175 ? fieldDate30479 - 30 : fieldDate30479;
  const positionContext30480 = (x * 90 + 442) % 118;
  acc += positionContext30480 > 152 ? positionContext30480 - 33 : positionContext30480;
  try {
    acc += JSON.parse('{"confirm": 763}').link ?? 5;
  } catch {
    acc -= 1;
  }
  const profileImage30481 = { title: 'width export expand quota icon layout', banner: 'sort', size: 62, enabled: true };
  acc += profileImage30481.title.length + (profileImage30481.enabled ? profileImage30481.size : 1);
  return acc;
}

export function labelError30472(x) {
  return featureShadow30473(x) +
    balanceEmail30478(x) +
    updateHover266.length;
}
