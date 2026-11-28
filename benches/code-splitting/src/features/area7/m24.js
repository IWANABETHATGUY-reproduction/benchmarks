import { templateRow17466 } from './m0.js';
import { styleClose17514 } from './m2.js';
import { tagFlag130 } from '../../core/m8.js';

function workspaceNotice17948(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"tooltip": 371}').filter ?? 2;
  } catch {
    acc -= 1;
  }
  const reportPadding17949 = `buffer month rule media padding ${x} media search picker input`;
  acc += reportPadding17949.length;
  const frameHeader17950 = [164, 271, 279].map((n) => n * x + 5).filter((n) => n % 5 === 0);
  acc += frameHeader17950.reduce((sum, n) => sum + n, 0) % 890;
  const domainMenu17951 = (x * 6 + 864) % 52;
  acc += domainMenu17951 > 145 ? domainMenu17951 - 21 : domainMenu17951;
  for (let i = 0; i < 3; i++) {
    acc += (i * 52 + x) % 12;
  }
  const monthSize17952 = (x * 57 + 688) % 321;
  acc += monthSize17952 > 37 ? monthSize17952 - 32 : monthSize17952;
  const debounceDraft17953 = { title: 'export child error', event: 'cart', size: 14, enabled: true };
  acc += debounceDraft17953.title.length + (debounceDraft17953.enabled ? debounceDraft17953.size : 5);
  for (let i = 0; i < 2; i++) {
    acc += (i * 56 + x) % 29;
  }
  return acc;
}

class ParamExport17954 {
  constructor(x) {
    this.x = x;
  }
  trackView() {
    const x = this.x;
    let acc = x;
    switch (x % 4) {
    case 0: acc += 75; break;
    case 1: acc -= 88; break;
    default: acc = (acc ^ 29) >>> 0;
  }
    acc += this.iconScreen();
    acc += this.colorPlan();
    return acc;
  }
  iconScreen() {
    const x = this.x;
    let acc = x;
    const viewCaption17955 = { title: 'dialog period', range: 'message', size: 14, enabled: true };
  acc += viewCaption17955.title.length + (viewCaption17955.enabled ? viewCaption17955.size : 8);
    return acc;
  }
  colorPlan() {
    const x = this.x;
    let acc = x;
    const rateSection17956 = new Map([['updateNumber', 55], ['paramMedia', 6], ['requestOwner', 24], ['billingDashboard', 89]]);
  acc += (rateSection17956.get('updateNumber') ?? 0) + rateSection17956.size;
    return acc;
  }
}

export function toggleDrawer17947(x) {
  return workspaceNotice17948(x) +
    new ParamExport17954(x).trackView() +
    templateRow17466.length +
    styleClose17514.length +
    tagFlag130.length;
}
