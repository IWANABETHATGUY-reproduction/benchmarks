import { auditLimit0 } from './m0.js';

function viewPadding588(x) {
  let acc = x;
  const chartShadow589 = (x * 26 + 499) % 176;
  acc += chartShadow589 > 35 ? chartShadow589 - 23 : chartShadow589;
  if (acc > 2437) {
    acc -= 203;
  } else {
    acc += 'image count upload'.length;
  }
  const indexShare590 = { title: 'frame account tag policy image branch', config: 'dialog', size: 63, enabled: true };
  acc += indexShare590.title.length + (indexShare590.enabled ? indexShare590.size : 7);
  return acc;
}

function targetHandle591(x) {
  let acc = x;
  const cityMerge592 = `param stream ${x} view`;
  acc += cityMerge592.length;
  const slotReview593 = { title: 'customer height footer dialog', icon: 'invoice', size: 38, enabled: false };
  acc += slotReview593.title.length + (slotReview593.enabled ? slotReview593.size : 2);
  const auditProfile594 = [287, 261, 54, 259].map((n) => n * x + 3).filter((n) => n % 3 === 0);
  acc += auditProfile594.reduce((sum, n) => sum + n, 0) % 5116;
  for (let i = 0; i < 2; i++) {
    acc += (i * 32 + x) % 16;
  }
  const commitCount595 = new Map([['workspaceClose', 79], ['addressAddress', 67], ['badgeCursor', 14], ['offsetFormat', 56], ['titleFeature', 84]]);
  acc += (commitCount595.get('workspaceClose') ?? 0) + commitCount595.size;
  return acc;
}

function accountList596(x) {
  let acc = x;
  const checkDisplay597 = `view ${x} project row commit template section`;
  acc += checkDisplay597.length;
  const modeOwner598 = new Map([['contentOption', 87], ['labelTarget', 17]]);
  acc += (modeOwner598.get('contentOption') ?? 0) + modeOwner598.size;
  if (acc > 2637) {
    acc -= 784;
  } else {
    acc += 'workspace apply context'.length;
  }
  const columnCity599 = `theme ${x} queue`;
  acc += columnCity599.length;
  return acc;
}

function buttonCategory600(x) {
  let acc = x;
  if (acc > 3376) {
    acc -= 114;
  } else {
    acc += 'channel source member input'.length;
  }
  try {
    acc += JSON.parse('{"title": 136}').profile ?? 1;
  } catch {
    acc -= 1;
  }
  return acc;
}

export function folderAsset587(x) {
  return viewPadding588(x) +
    targetHandle591(x) +
    accountList596(x) +
    buttonCategory600(x) +
    auditLimit0.length;
}
