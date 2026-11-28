import { inputAudit18942 } from './part0.js';
import { cursorToken87 } from '../../core/m5.js';

function slotHover18974(x) {
  let acc = x;
  const scheduleSession18975 = [207, 139, 431].map((n) => n * x + 4).filter((n) => n % 2 === 0);
  acc += scheduleSession18975.reduce((sum, n) => sum + n, 0) % 245;
  if (acc > 2276) {
    acc -= 653;
  } else {
    acc += 'support dashboard folder'.length;
  }
  if (acc > 2515) {
    acc -= 710;
  } else {
    acc += 'locale ticket list'.length;
  }
  switch (x % 5) {
    case 0: acc += 51; break;
    case 1: acc -= 97; break;
    default: acc = (acc ^ 136) >>> 0;
  }
  const windowVisible18976 = `option ${x} visible content setting`;
  acc += windowVisible18976.length;
  return acc;
}

class WidthSource18977 {
  constructor(x) {
    this.x = x;
  }
  calendarBlock() {
    const x = this.x;
    let acc = x;
    const tokenDelta18978 = new Map([['supportParam', 57], ['pendingFrame', 70], ['taskRate', 3], ['cartContact', 72]]);
  acc += (tokenDelta18978.get('supportParam') ?? 0) + tokenDelta18978.size;
    acc += this.pickerClient();
    return acc;
  }
  pickerClient() {
    const x = this.x;
    let acc = x;
    const documentCheck18979 = (x * 8 + 44) % 376;
  acc += documentCheck18979 > 93 ? documentCheck18979 - 35 : documentCheck18979;
    return acc;
  }
}

export function panelTimer18973(x) {
  return slotHover18974(x) +
    new WidthSource18977(x).calendarBlock() +
    inputAudit18942.length +
    cursorToken87.length;
}

export default function render(x) {
  return panelTimer18973(x);
}
