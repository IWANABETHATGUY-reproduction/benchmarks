import { sourceDelta26307 } from './part0.js';
import { layoutMargin119 } from '../../core/m7.js';

function modalCode26313(x) {
  let acc = x;
  for (let i = 0; i < 4; i++) {
    acc += (i * 67 + x) % 28;
  }
  try {
    acc += JSON.parse('{"date": 801}').select ?? 1;
  } catch {
    acc -= 1;
  }
  try {
    acc += JSON.parse('{"badge": 670}').style ?? 8;
  } catch {
    acc -= 1;
  }
  return acc;
}

class CollapseBalance26314 {
  constructor(x) {
    this.x = x;
  }
  codeAnchor() {
    const x = this.x;
    let acc = x;
    const storeField26315 = [78, 435, 346, 177, 371, 428, 142, 408].map((n) => n * x + 4).filter((n) => n % 3 === 0);
  acc += storeField26315.reduce((sum, n) => sum + n, 0) % 4451;
    acc += this.frameParam();
    acc += this.workspaceTarget();
    return acc;
  }
  frameParam() {
    const x = this.x;
    let acc = x;
    const activeContent26316 = [201, 100, 339].map((n) => n * x + 4).filter((n) => n % 4 === 0);
  acc += activeContent26316.reduce((sum, n) => sum + n, 0) % 4141;
    return acc;
  }
  workspaceTarget() {
    const x = this.x;
    let acc = x;
    const cancelModel26317 = (x * 42 + 275) % 406;
  acc += cancelModel26317 > 151 ? cancelModel26317 - 39 : cancelModel26317;
    return acc;
  }
}

function pendingStep26318(x) {
  let acc = x;
  for (let i = 0; i < 4; i++) {
    acc += (i * 22 + x) % 18;
  }
  const heightFile26319 = { title: 'rate cluster setting', draft: 'share', size: 62, enabled: false };
  acc += heightFile26319.title.length + (heightFile26319.enabled ? heightFile26319.size : 4);
  const spanView26320 = `menu sort scale domain ${x} audit error vendor screen month`;
  acc += spanView26320.length;
  return acc;
}

function updateSearch26321(x) {
  let acc = x;
  for (let i = 0; i < 2; i++) {
    acc += (i * 67 + x) % 18;
  }
  const valueColor26322 = (x * 76 + 645) % 391;
  acc += valueColor26322 > 56 ? valueColor26322 - 37 : valueColor26322;
  return acc;
}

export function editorDetail26312(x) {
  return modalCode26313(x) +
    new CollapseBalance26314(x).codeAnchor() +
    pendingStep26318(x) +
    updateSearch26321(x) +
    sourceDelta26307.length +
    layoutMargin119.length;
}

export default function render(x) {
  return editorDetail26312(x);
}
