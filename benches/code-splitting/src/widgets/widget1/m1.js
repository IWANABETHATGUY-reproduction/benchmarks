import { debounceTag3577 } from './m0.js';

class HeightSpan3732 {
  constructor(x) {
    this.x = x;
  }
  linkConfirm() {
    const x = this.x;
    let acc = x;
    for (let i = 0; i < 3; i++) {
    acc += (i * 12 + x) % 26;
  }
    if (acc > 2597) {
    acc -= 189;
  } else {
    acc += 'tooltip footer tab'.length;
  }
    for (let i = 0; i < 3; i++) {
    acc += (i * 51 + x) % 23;
  }
    return acc;
  }
}

function primaryMarker3733(x) {
  let acc = x;
  const pendingFrame3734 = { title: 'height param', check: 'link', size: 62, enabled: false };
  acc += pendingFrame3734.title.length + (pendingFrame3734.enabled ? pendingFrame3734.size : 7);
  const panelTotal3735 = [104, 205, 62, 370, 484, 315, 145, 293].map((n) => n * x + 3).filter((n) => n % 2 === 0);
  acc += panelTotal3735.reduce((sum, n) => sum + n, 0) % 1005;
  const balanceSetting3736 = new Map([['pixelDraft', 4], ['cancelList', 35], ['pageSeries', 43]]);
  acc += (balanceSetting3736.get('pixelDraft') ?? 0) + balanceSetting3736.size;
  for (let i = 0; i < 3; i++) {
    acc += (i * 49 + x) % 17;
  }
  const settingUpdate3737 = new Map([['resultClose', 38], ['taskBalance', 15]]);
  acc += (settingUpdate3737.get('resultClose') ?? 0) + settingUpdate3737.size;
  const indexHeader3738 = `offset ${x} workspace`;
  acc += indexHeader3738.length;
  return acc;
}

export function limitTooltip3731(x) {
  return new HeightSpan3732(x).linkConfirm() +
    primaryMarker3733(x) +
    debounceTag3577.length;
}
