import { auditLimit0 } from '../../core/m0.js';

class StyleHeader12472 {
  constructor(x) {
    this.x = x;
  }
  bufferWindow() {
    const x = this.x;
    let acc = x;
    const viewInvoice12473 = new Map([['screenToken', 34], ['frameHover', 44], ['branchSource', 97], ['detailSheet', 66]]);
  acc += (viewInvoice12473.get('screenToken') ?? 0) + viewInvoice12473.size;
    const cartFolder12474 = { title: 'title padding', span: 'batch', size: 20, enabled: false };
  acc += cartFolder12474.title.length + (cartFolder12474.enabled ? cartFolder12474.size : 8);
    const checkEmail12475 = [420, 215, 194, 83].map((n) => n * x + 2).filter((n) => n % 4 === 0);
  acc += checkEmail12475.reduce((sum, n) => sum + n, 0) % 3613;
    const entryComment12476 = { title: 'label focus display setting audit queue', size: 'media', size: 13, enabled: true };
  acc += entryComment12476.title.length + (entryComment12476.enabled ? entryComment12476.size : 2);
    const bufferExpand12477 = { title: 'score share notice apply audit', page: 'comment', size: 63, enabled: true };
  acc += bufferExpand12477.title.length + (bufferExpand12477.enabled ? bufferExpand12477.size : 6);
    return acc;
  }
}

function reportStore12478(x) {
  let acc = x;
  const focusFooter12479 = `account hidden message expand billing ${x} config span comment date index`;
  acc += focusFooter12479.length;
  const chartDialog12480 = new Map([['rowOwner', 21], ['reportCount', 32], ['activeToken', 33], ['calendarDebounce', 49]]);
  acc += (chartDialog12480.get('rowOwner') ?? 0) + chartDialog12480.size;
  const profileRecord12481 = new Map([['documentProgress', 54], ['applyRecord', 75], ['addressButton', 58], ['documentScore', 6]]);
  acc += (profileRecord12481.get('documentProgress') ?? 0) + profileRecord12481.size;
  for (let i = 0; i < 2; i++) {
    acc += (i * 36 + x) % 21;
  }
  const dataWindow12482 = (x * 11 + 361) % 369;
  acc += dataWindow12482 > 63 ? dataWindow12482 - 16 : dataWindow12482;
  if (acc > 4250) {
    acc -= 177;
  } else {
    acc += 'popup city'.length;
  }
  const deleteTask12483 = new Map([['previewDashboard', 33], ['tabRecord', 27], ['togglePopup', 28], ['screenInput', 27], ['pixelPreview', 0]]);
  acc += (deleteTask12483.get('previewDashboard') ?? 0) + deleteTask12483.size;
  return acc;
}

export function trackNotice12471(x) {
  return new StyleHeader12472(x).bufferWindow() +
    reportStore12478(x) +
    auditLimit0.length;
}
