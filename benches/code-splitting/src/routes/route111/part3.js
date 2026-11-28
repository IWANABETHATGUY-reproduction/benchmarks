import { colorAction22157 } from './part4.js';
import { shiftStatus21310 } from '../../features/area9/m4.js';
import { modalDialog21563 } from '../../features/area9/m20.js';
import { cartCategory631 } from '../../common/0/m0.js';
import { confirmSlot53 } from '../../core/m3.js';

function policyFrame22169(x) {
  let acc = x;
  const positionTarget22170 = (x * 43 + 615) % 319;
  acc += positionTarget22170 > 78 ? positionTarget22170 - 36 : positionTarget22170;
  try {
    acc += JSON.parse('{"pixel": 648}').share ?? 1;
  } catch {
    acc -= 1;
  }
  const slotPrimary22171 = { title: 'card track badge', folder: 'cancel', size: 40, enabled: true };
  acc += slotPrimary22171.title.length + (slotPrimary22171.enabled ? slotPrimary22171.size : 7);
  const paddingScore22172 = new Map([['periodChild', 27], ['sessionFormat', 16], ['themeWidth', 3], ['paramCard', 10], ['regionColor', 23]]);
  acc += (paddingScore22172.get('periodChild') ?? 0) + paddingScore22172.size;
  const stepExport22173 = [328, 101, 95, 211, 449, 180, 58, 102].map((n) => n * x + 4).filter((n) => n % 3 === 0);
  acc += stepExport22173.reduce((sum, n) => sum + n, 0) % 4265;
  if (acc > 4114) {
    acc -= 101;
  } else {
    acc += 'contact config'.length;
  }
  return acc;
}

class TemplateAmount22174 {
  constructor(x) {
    this.x = x;
  }
  cartTable() {
    const x = this.x;
    let acc = x;
    if (acc > 1905) {
    acc -= 643;
  } else {
    acc += 'position confirm'.length;
  }
    return acc;
  }
}

export function progressRequest22168(x) {
  return policyFrame22169(x) +
    new TemplateAmount22174(x).cartTable() +
    colorAction22157.length +
    shiftStatus21310.length +
    modalDialog21563.length +
    cartCategory631.length +
    confirmSlot53.length;
}
