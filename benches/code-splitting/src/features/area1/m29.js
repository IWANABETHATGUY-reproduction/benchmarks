import { auditLimit0 } from '../../core/m0.js';

function tokenUpload7788(x) {
  let acc = x;
  for (let i = 0; i < 4; i++) {
    acc += (i * 3 + x) % 7;
  }
  try {
    acc += JSON.parse('{"close": 292}').context ?? 8;
  } catch {
    acc -= 1;
  }
  const threadBatch7789 = new Map([['scaleBound', 46], ['bufferDetail', 17], ['mediaTheme', 4], ['totalEntry', 14], ['parentRole', 8]]);
  acc += (threadBatch7789.get('scaleBound') ?? 0) + threadBatch7789.size;
  return acc;
}

function fileSection7790(x) {
  let acc = x;
  const searchSetting7791 = [204, 273, 334].map((n) => n * x + 1).filter((n) => n % 4 === 0);
  acc += searchSetting7791.reduce((sum, n) => sum + n, 0) % 9867;
  try {
    acc += JSON.parse('{"score": 615}').cache ?? 8;
  } catch {
    acc -= 1;
  }
  const frameDelete7792 = { title: 'category price date series', value: 'image', size: 25, enabled: true };
  acc += frameDelete7792.title.length + (frameDelete7792.enabled ? frameDelete7792.size : 5);
  for (let i = 0; i < 2; i++) {
    acc += (i * 49 + x) % 29;
  }
  const routeReview7793 = new Map([['pixelRule', 73], ['listCount', 4], ['primaryColumn', 41], ['flagBranch', 12], ['hoverQuota', 44]]);
  acc += (routeReview7793.get('pixelRule') ?? 0) + routeReview7793.size;
  return acc;
}

class HeightShift7794 {
  constructor(x) {
    this.x = x;
  }
  windowCluster() {
    const x = this.x;
    let acc = x;
    switch (x % 5) {
    case 0: acc += 60; break;
    case 1: acc -= 39; break;
    default: acc = (acc ^ 230) >>> 0;
  }
    acc += this.uploadGroup();
    acc += this.sampleDraft();
    return acc;
  }
  uploadGroup() {
    const x = this.x;
    let acc = x;
    try {
    acc += JSON.parse('{"panel": 321}').summary ?? 2;
  } catch {
    acc -= 1;
  }
    return acc;
  }
  sampleDraft() {
    const x = this.x;
    let acc = x;
    try {
    acc += JSON.parse('{"category": 366}').limit ?? 8;
  } catch {
    acc -= 1;
  }
    return acc;
  }
}

function menuValue7795(x) {
  let acc = x;
  switch (x % 4) {
    case 0: acc += 64; break;
    case 1: acc -= 53; break;
    default: acc = (acc ^ 253) >>> 0;
  }
  const exportSource7796 = `payment window schedule ${x} layout stream profile`;
  acc += exportSource7796.length;
  return acc;
}

export function displayCustomer7787(x) {
  return tokenUpload7788(x) +
    fileSection7790(x) +
    new HeightShift7794(x).windowCluster() +
    menuValue7795(x) +
    auditLimit0.length;
}
