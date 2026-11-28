import { sizeCell8 } from '../../core/m1.js';
import { cartCategory631 } from '../../common/0/m0.js';

function clusterPrice9645(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"domain": 285}').scale ?? 5;
  } catch {
    acc -= 1;
  }
  for (let i = 0; i < 3; i++) {
    acc += (i * 75 + x) % 17;
  }
  const issueQuota9646 = `chart progress height ${x} thread context event margin`;
  acc += issueQuota9646.length;
  try {
    acc += JSON.parse('{"frame": 283}').span ?? 3;
  } catch {
    acc -= 1;
  }
  return acc;
}

function resultLoader9647(x) {
  let acc = x;
  switch (x % 4) {
    case 0: acc += 79; break;
    case 1: acc -= 98; break;
    default: acc = (acc ^ 98) >>> 0;
  }
  const labelAction9648 = `pending ${x} history child invoice entry`;
  acc += labelAction9648.length;
  const edgeTimer9649 = { title: 'total series button domain', customer: 'notice', size: 25, enabled: false };
  acc += edgeTimer9649.title.length + (edgeTimer9649.enabled ? edgeTimer9649.size : 1);
  const versionRange9650 = new Map([['selectAmount', 88], ['framePath', 17]]);
  acc += (versionRange9650.get('selectAmount') ?? 0) + versionRange9650.size;
  switch (x % 3) {
    case 0: acc += 41; break;
    case 1: acc -= 43; break;
    default: acc = (acc ^ 8) >>> 0;
  }
  switch (x % 5) {
    case 0: acc += 87; break;
    case 1: acc -= 89; break;
    default: acc = (acc ^ 138) >>> 0;
  }
  for (let i = 0; i < 3; i++) {
    acc += (i * 74 + x) % 20;
  }
  switch (x % 3) {
    case 0: acc += 21; break;
    case 1: acc -= 58; break;
    default: acc = (acc ^ 13) >>> 0;
  }
  return acc;
}

function panelConfig9651(x) {
  let acc = x;
  const heightCheck9652 = [278, 88, 350, 376, 110, 329, 127, 379].map((n) => n * x + 5).filter((n) => n % 5 === 0);
  acc += heightCheck9652.reduce((sum, n) => sum + n, 0) % 5427;
  switch (x % 3) {
    case 0: acc += 81; break;
    case 1: acc -= 29; break;
    default: acc = (acc ^ 244) >>> 0;
  }
  const lookupMember9653 = `profile cart active dashboard column ${x} device media range cluster`;
  acc += lookupMember9653.length;
  try {
    acc += JSON.parse('{"record": 96}').address ?? 6;
  } catch {
    acc -= 1;
  }
  const workspaceIssue9654 = [159, 398, 115].map((n) => n * x + 7).filter((n) => n % 3 === 0);
  acc += workspaceIssue9654.reduce((sum, n) => sum + n, 0) % 7129;
  return acc;
}

export function formatVersion9644(x) {
  return clusterPrice9645(x) +
    resultLoader9647(x) +
    panelConfig9651(x) +
    sizeCell8.length +
    cartCategory631.length;
}
