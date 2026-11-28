import { errorLabel24583 } from './part3.js';
import { labelSize23123 } from '../../features/area10/m19.js';
import { imageDebounce22984 } from '../../features/area10/m10.js';
import { toggleVisible23033 } from '../../features/area10/m14.js';
import { threadStore22866 } from '../../features/area10/m4.js';
import { headerIndex1467 } from '../../common/1/m62.js';

class ZoneClose24589 {
  constructor(x) {
    this.x = x;
  }
  threadSetting() {
    const x = this.x;
    let acc = x;
    for (let i = 0; i < 4; i++) {
    acc += (i * 57 + x) % 14;
  }
    for (let i = 0; i < 2; i++) {
    acc += (i * 76 + x) % 21;
  }
    const pageCancel24590 = [461, 488, 16, 222, 401, 393, 461].map((n) => n * x + 2).filter((n) => n % 2 === 0);
  acc += pageCancel24590.reduce((sum, n) => sum + n, 0) % 7702;
    const scoreScale24591 = new Map([['formatSeries', 33], ['issueEvent', 63], ['editorRequest', 46], ['rowAudit', 87], ['accountTimer', 3]]);
  acc += (scoreScale24591.get('formatSeries') ?? 0) + scoreScale24591.size;
    for (let i = 0; i < 4; i++) {
    acc += (i * 58 + x) % 29;
  }
    return acc;
  }
}

export function vendorAsset24588(x) {
  return new ZoneClose24589(x).threadSetting() +
    errorLabel24583.length +
    labelSize23123.length +
    imageDebounce22984.length +
    toggleVisible23033.length +
    threadStore22866.length +
    headerIndex1467.length;
}
