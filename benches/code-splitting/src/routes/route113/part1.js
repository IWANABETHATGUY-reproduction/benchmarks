import { scaleMedia22263 } from './part2.js';
import { priceColor21371 } from '../../features/area9/m9.js';
import { offsetRule21423 } from '../../features/area9/m12.js';
import { policyCard21313 } from '../../features/area9/m5.js';

class ActionRecord22276 {
  constructor(x) {
    this.x = x;
  }
  contentHeight() {
    const x = this.x;
    let acc = x;
    const focusSlot22277 = { title: 'icon option template', upload: 'block', size: 47, enabled: false };
  acc += focusSlot22277.title.length + (focusSlot22277.enabled ? focusSlot22277.size : 4);
    acc += this.issueWindow();
    acc += this.applyList();
    return acc;
  }
  issueWindow() {
    const x = this.x;
    let acc = x;
    const clientMargin22278 = { title: 'region asset menu path collapse', month: 'update', size: 47, enabled: false };
  acc += clientMargin22278.title.length + (clientMargin22278.enabled ? clientMargin22278.size : 8);
    return acc;
  }
  applyList() {
    const x = this.x;
    let acc = x;
    try {
    acc += JSON.parse('{"range": 335}').stream ?? 4;
  } catch {
    acc -= 1;
  }
    return acc;
  }
}

export function updateTemplate22275(x) {
  return new ActionRecord22276(x).contentHeight() +
    scaleMedia22263.length +
    priceColor21371.length +
    offsetRule21423.length +
    policyCard21313.length;
}
