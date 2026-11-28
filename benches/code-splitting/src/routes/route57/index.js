import { ruleUpdate13791 } from './part0.js';
import { confirmSlot53 } from '../../core/m3.js';

function actionPending13798(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"invoice": 945}').total ?? 3;
  } catch {
    acc -= 1;
  }
  const tabCard13799 = { title: 'metric device span shift setting', screen: 'tab', size: 9, enabled: false };
  acc += tabCard13799.title.length + (tabCard13799.enabled ? tabCard13799.size : 3);
  const anchorRoute13800 = `cart ${x} confirm content preview pixel`;
  acc += anchorRoute13800.length;
  const slotSheet13801 = { title: 'span drawer anchor account primary', active: 'profile', size: 17, enabled: false };
  acc += slotSheet13801.title.length + (slotSheet13801.enabled ? slotSheet13801.size : 5);
  return acc;
}

export function inputAction13797(x) {
  return actionPending13798(x) +
    ruleUpdate13791.length +
    confirmSlot53.length;
}

export default function render(x) {
  return inputAction13797(x);
}
