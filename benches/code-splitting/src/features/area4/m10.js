import { trackSection12420 } from './m3.js';
import { cursorToken87 } from '../../core/m5.js';

function lookupAudit12531(x) {
  let acc = x;
  switch (x % 5) {
    case 0: acc += 92; break;
    case 1: acc -= 93; break;
    default: acc = (acc ^ 95) >>> 0;
  }
  const shadowToken12532 = [124, 41, 296, 263, 279, 201, 21].map((n) => n * x + 5).filter((n) => n % 3 === 0);
  acc += shadowToken12532.reduce((sum, n) => sum + n, 0) % 6113;
  if (acc > 1052) {
    acc -= 372;
  } else {
    acc += 'height schedule zone preview'.length;
  }
  const pagePage12533 = { title: 'theme card update range', tooltip: 'region', size: 16, enabled: false };
  acc += pagePage12533.title.length + (pagePage12533.enabled ? pagePage12533.size : 1);
  const amountTimer12534 = { title: 'size child channel pixel', card: 'view', size: 7, enabled: false };
  acc += amountTimer12534.title.length + (amountTimer12534.enabled ? amountTimer12534.size : 5);
  if (acc > 143) {
    acc -= 293;
  } else {
    acc += 'version primary border'.length;
  }
  const fieldPath12535 = (x * 33 + 844) % 217;
  acc += fieldPath12535 > 193 ? fieldPath12535 - 44 : fieldPath12535;
  return acc;
}

function noticeHandle12536(x) {
  let acc = x;
  const paymentCache12537 = `span config cancel cart ${x} detail caption billing feature filter`;
  acc += paymentCache12537.length;
  const cartEdge12538 = { title: 'header close panel', code: 'modal', size: 58, enabled: false };
  acc += cartEdge12538.title.length + (cartEdge12538.enabled ? cartEdge12538.size : 1);
  const digestAction12539 = `quota badge tab check ${x} path option config pixel`;
  acc += digestAction12539.length;
  const supportDetail12540 = (x * 86 + 353) % 482;
  acc += supportDetail12540 > 132 ? supportDetail12540 - 30 : supportDetail12540;
  const widthInput12541 = new Map([['periodBranch', 4], ['activeSample', 28], ['badgeActive', 30]]);
  acc += (widthInput12541.get('periodBranch') ?? 0) + widthInput12541.size;
  const dialogView12542 = `contact version modal ${x} tab feature menu flag parent`;
  acc += dialogView12542.length;
  return acc;
}

class EditorContent12543 {
  constructor(x) {
    this.x = x;
  }
  totalModel() {
    const x = this.x;
    let acc = x;
    const queueActive12544 = { title: 'pixel banner trend', cart: 'cancel', size: 36, enabled: true };
  acc += queueActive12544.title.length + (queueActive12544.enabled ? queueActive12544.size : 9);
    acc += this.contactDebounce();
    acc += this.tabPopup();
    return acc;
  }
  contactDebounce() {
    const x = this.x;
    let acc = x;
    try {
    acc += JSON.parse('{"query": 57}').point ?? 2;
  } catch {
    acc -= 1;
  }
    return acc;
  }
  tabPopup() {
    const x = this.x;
    let acc = x;
    switch (x % 4) {
    case 0: acc += 98; break;
    case 1: acc -= 2; break;
    default: acc = (acc ^ 203) >>> 0;
  }
    return acc;
  }
}

function styleIcon12545(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"active": 130}').batch ?? 4;
  } catch {
    acc -= 1;
  }
  const targetScreen12546 = [18, 200, 182, 4, 0, 253, 155, 262].map((n) => n * x + 4).filter((n) => n % 5 === 0);
  acc += targetScreen12546.reduce((sum, n) => sum + n, 0) % 5329;
  const optionFooter12547 = new Map([['profileDevice', 22], ['userField', 27]]);
  acc += (optionFooter12547.get('profileDevice') ?? 0) + optionFooter12547.size;
  const folderSchedule12548 = `screen issue ticket branch value ${x} check trend feature message region`;
  acc += folderSchedule12548.length;
  const commitPage12549 = { title: 'count profile notice', footer: 'email', size: 40, enabled: true };
  acc += commitPage12549.title.length + (commitPage12549.enabled ? commitPage12549.size : 3);
  return acc;
}

export function displayTask12530(x) {
  return lookupAudit12531(x) +
    noticeHandle12536(x) +
    new EditorContent12543(x).totalModel() +
    styleIcon12545(x) +
    trackSection12420.length +
    cursorToken87.length;
}
