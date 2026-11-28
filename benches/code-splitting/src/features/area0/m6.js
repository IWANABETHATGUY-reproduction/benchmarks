import { sizeCell8 } from '../../core/m1.js';

class CaptionTrack5434 {
  constructor(x) {
    this.x = x;
  }
  toggleRule() {
    const x = this.x;
    let acc = x;
    const chartFlag5435 = [460, 295, 326, 234, 102, 151].map((n) => n * x + 9).filter((n) => n % 3 === 0);
  acc += chartFlag5435.reduce((sum, n) => sum + n, 0) % 3832;
    acc += this.uploadComment();
    acc += this.formatMetric();
    return acc;
  }
  uploadComment() {
    const x = this.x;
    let acc = x;
    const policyStore5436 = [98, 187, 142, 412, 105, 110, 281].map((n) => n * x + 7).filter((n) => n % 2 === 0);
  acc += policyStore5436.reduce((sum, n) => sum + n, 0) % 6264;
    return acc;
  }
  formatMetric() {
    const x = this.x;
    let acc = x;
    if (acc > 191) {
    acc -= 60;
  } else {
    acc += 'active draft document locale'.length;
  }
    return acc;
  }
}

export function mergeSeries5433(x) {
  return new CaptionTrack5434(x).toggleRule() +
    sizeCell8.length;
}
