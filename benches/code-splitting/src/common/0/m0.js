import { auditLimit0 } from '../../core/m0.js';

class FileQueue632 {
  constructor(x) {
    this.x = x;
  }
  activeExport() {
    const x = this.x;
    let acc = x;
    const fileAddress633 = [481, 403, 214, 379, 90, 283, 216, 129].map((n) => n * x + 2).filter((n) => n % 5 === 0);
  acc += fileAddress633.reduce((sum, n) => sum + n, 0) % 6093;
    const bannerBanner634 = { title: 'mode amount cell', path: 'client', size: 42, enabled: false };
  acc += bannerBanner634.title.length + (bannerBanner634.enabled ? bannerBanner634.size : 4);
    acc += this.drawerSheet();
    acc += this.trackAsset();
    return acc;
  }
  drawerSheet() {
    const x = this.x;
    let acc = x;
    const regionPrimary635 = new Map([['reviewEmail', 96], ['badgePage', 78]]);
  acc += (regionPrimary635.get('reviewEmail') ?? 0) + regionPrimary635.size;
    try {
    acc += JSON.parse('{"payment": 72}').address ?? 5;
  } catch {
    acc -= 1;
  }
    return acc;
  }
  trackAsset() {
    const x = this.x;
    let acc = x;
    if (acc > 4558) {
    acc -= 820;
  } else {
    acc += 'edge'.length;
  }
    const issueParent636 = { title: 'model range range', editor: 'caption', size: 20, enabled: false };
  acc += issueParent636.title.length + (issueParent636.enabled ? issueParent636.size : 5);
    return acc;
  }
}

function timerConfirm637(x) {
  let acc = x;
  const accountShift638 = [241, 310, 161, 47, 155, 22, 500].map((n) => n * x + 7).filter((n) => n % 2 === 0);
  acc += accountShift638.reduce((sum, n) => sum + n, 0) % 8381;
  const paramSample639 = `tooltip child owner zone entry ${x} table edge order order footer`;
  acc += paramSample639.length;
  return acc;
}

export function cartCategory631(x) {
  return new FileQueue632(x).activeExport() +
    timerConfirm637(x) +
    auditLimit0.length;
}
