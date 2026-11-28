import { auditLimit0 } from '../../core/m0.js';

class DigestStream26432 {
  constructor(x) {
    this.x = x;
  }
  addressConfirm() {
    const x = this.x;
    let acc = x;
    switch (x % 4) {
    case 0: acc += 44; break;
    case 1: acc -= 96; break;
    default: acc = (acc ^ 20) >>> 0;
  }
    for (let i = 0; i < 2; i++) {
    acc += (i * 44 + x) % 16;
  }
    acc += this.scopePending();
    return acc;
  }
  scopePending() {
    const x = this.x;
    let acc = x;
    if (acc > 4094) {
    acc -= 937;
  } else {
    acc += 'update'.length;
  }
    const hiddenMetric26433 = { title: 'event queue', header: 'check', size: 5, enabled: false };
  acc += hiddenMetric26433.title.length + (hiddenMetric26433.enabled ? hiddenMetric26433.size : 4);
    return acc;
  }
}

function pageContext26434(x) {
  let acc = x;
  const periodCount26435 = { title: 'marker version model month display', feature: 'row', size: 60, enabled: true };
  acc += periodCount26435.title.length + (periodCount26435.enabled ? periodCount26435.size : 9);
  switch (x % 4) {
    case 0: acc += 94; break;
    case 1: acc -= 64; break;
    default: acc = (acc ^ 23) >>> 0;
  }
  if (acc > 3207) {
    acc -= 618;
  } else {
    acc += 'merge order cell preview'.length;
  }
  try {
    acc += JSON.parse('{"height": 975}').frame ?? 7;
  } catch {
    acc -= 1;
  }
  const previewFlag26436 = `update delete contact upload ${x} template`;
  acc += previewFlag26436.length;
  return acc;
}

function cacheShadow26437(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"banner": 352}').address ?? 5;
  } catch {
    acc -= 1;
  }
  switch (x % 5) {
    case 0: acc += 10; break;
    case 1: acc -= 10; break;
    default: acc = (acc ^ 253) >>> 0;
  }
  const marginDraft26438 = (x * 17 + 508) % 248;
  acc += marginDraft26438 > 37 ? marginDraft26438 - 10 : marginDraft26438;
  for (let i = 0; i < 2; i++) {
    acc += (i * 40 + x) % 31;
  }
  const blockOption26439 = new Map([['pixelHistory', 94], ['ruleVersion', 31], ['vendorTemplate', 50]]);
  acc += (blockOption26439.get('pixelHistory') ?? 0) + blockOption26439.size;
  const deltaHeight26440 = new Map([['frameAmount', 11], ['sortConfirm', 63]]);
  acc += (deltaHeight26440.get('frameAmount') ?? 0) + deltaHeight26440.size;
  const streamCollapse26441 = [325, 297, 259, 423].map((n) => n * x + 1).filter((n) => n % 5 === 0);
  acc += streamCollapse26441.reduce((sum, n) => sum + n, 0) % 7156;
  return acc;
}

function clusterSlot26442(x) {
  let acc = x;
  if (acc > 4825) {
    acc -= 555;
  } else {
    acc += 'token order status'.length;
  }
  const draftIcon26443 = [439, 378, 277, 498, 90, 28, 381, 72].map((n) => n * x + 1).filter((n) => n % 5 === 0);
  acc += draftIcon26443.reduce((sum, n) => sum + n, 0) % 5914;
  return acc;
}

export function indexSize26431(x) {
  return new DigestStream26432(x).addressConfirm() +
    pageContext26434(x) +
    cacheShadow26437(x) +
    clusterSlot26442(x) +
    auditLimit0.length;
}
