import { auditLimit0 } from '../../core/m0.js';
import { sizeCell8 } from '../../core/m1.js';

class SourceContext1272 {
  constructor(x) {
    this.x = x;
  }
  workspaceDigest() {
    const x = this.x;
    let acc = x;
    for (let i = 0; i < 4; i++) {
    acc += (i * 68 + x) % 9;
  }
    acc += this.spanReport();
    acc += this.timerScale();
    return acc;
  }
  spanReport() {
    const x = this.x;
    let acc = x;
    const channelBranch1273 = { title: 'item apply step child', message: 'route', size: 48, enabled: true };
  acc += channelBranch1273.title.length + (channelBranch1273.enabled ? channelBranch1273.size : 6);
    return acc;
  }
  timerScale() {
    const x = this.x;
    let acc = x;
    const fieldPopup1274 = [270, 374, 295, 123, 119, 101, 415].map((n) => n * x + 8).filter((n) => n % 5 === 0);
  acc += fieldPopup1274.reduce((sum, n) => sum + n, 0) % 8729;
    return acc;
  }
}

function streamCart1275(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"title": 969}').frame ?? 3;
  } catch {
    acc -= 1;
  }
  const sortDocument1276 = (x * 43 + 155) % 268;
  acc += sortDocument1276 > 19 ? sortDocument1276 - 23 : sortDocument1276;
  for (let i = 0; i < 4; i++) {
    acc += (i * 17 + x) % 25;
  }
  if (acc > 4913) {
    acc -= 297;
  } else {
    acc += 'edge history parent item'.length;
  }
  try {
    acc += JSON.parse('{"apply": 641}').locale ?? 5;
  } catch {
    acc -= 1;
  }
  const paramDigest1277 = new Map([['labelSummary', 67], ['hiddenMember', 77], ['tokenTooltip', 80]]);
  acc += (paramDigest1277.get('labelSummary') ?? 0) + paramDigest1277.size;
  return acc;
}

function progressTable1278(x) {
  let acc = x;
  const linkSpan1279 = `price ${x} title margin`;
  acc += linkSpan1279.length;
  if (acc > 534) {
    acc -= 701;
  } else {
    acc += 'quota device primary'.length;
  }
  switch (x % 4) {
    case 0: acc += 48; break;
    case 1: acc -= 80; break;
    default: acc = (acc ^ 195) >>> 0;
  }
  return acc;
}

export function contentFolder1271(x) {
  return new SourceContext1272(x).workspaceDigest() +
    streamCart1275(x) +
    progressTable1278(x) +
    auditLimit0.length +
    sizeCell8.length;
}
