import { messageCache28576 } from '../../features/area13/m19.js';
import { boundDocument28260 } from '../../features/area13/m0.js';
import { auditLimit0 } from '../../core/m0.js';

class TeamHandle29674 {
  constructor(x) {
    this.x = x;
  }
  marginFilter() {
    const x = this.x;
    let acc = x;
    if (acc > 3880) {
    acc -= 573;
  } else {
    acc += 'buffer config merge'.length;
  }
    acc += this.shareImage();
    acc += this.blockIcon();
    return acc;
  }
  shareImage() {
    const x = this.x;
    let acc = x;
    const streamVersion29675 = (x * 54 + 455) % 456;
  acc += streamVersion29675 > 33 ? streamVersion29675 - 5 : streamVersion29675;
    return acc;
  }
  blockIcon() {
    const x = this.x;
    let acc = x;
    if (acc > 2121) {
    acc -= 397;
  } else {
    acc += 'size code error'.length;
  }
    return acc;
  }
}

function historyPoint29676(x) {
  let acc = x;
  const trackFeature29677 = [399, 87, 283, 279].map((n) => n * x + 7).filter((n) => n % 3 === 0);
  acc += trackFeature29677.reduce((sum, n) => sum + n, 0) % 1316;
  if (acc > 2346) {
    acc -= 542;
  } else {
    acc += 'timer invoice calendar'.length;
  }
  try {
    acc += JSON.parse('{"email": 118}').span ?? 1;
  } catch {
    acc -= 1;
  }
  return acc;
}

export function targetEvent29673(x) {
  return new TeamHandle29674(x).marginFilter() +
    historyPoint29676(x) +
    messageCache28576.length +
    boundDocument28260.length +
    auditLimit0.length;
}
