import { optionEdge69 } from '../../core/m4.js';

function bannerDomain7425(x) {
  let acc = x;
  const filterHidden7426 = { title: 'pixel group format pending media', cell: 'asset', size: 26, enabled: false };
  acc += filterHidden7426.title.length + (filterHidden7426.enabled ? filterHidden7426.size : 8);
  try {
    acc += JSON.parse('{"score": 537}').region ?? 1;
  } catch {
    acc -= 1;
  }
  if (acc > 1444) {
    acc -= 837;
  } else {
    acc += 'scope'.length;
  }
  const pageExpand7427 = [248, 126, 174, 260, 380, 92, 397].map((n) => n * x + 1).filter((n) => n % 3 === 0);
  acc += pageExpand7427.reduce((sum, n) => sum + n, 0) % 4032;
  const contentField7428 = new Map([['policyRule', 4], ['pointProgress', 99], ['sourceBorder', 28]]);
  acc += (contentField7428.get('policyRule') ?? 0) + contentField7428.size;
  switch (x % 4) {
    case 0: acc += 20; break;
    case 1: acc -= 58; break;
    default: acc = (acc ^ 50) >>> 0;
  }
  return acc;
}

export function localeExpand7424(x) {
  return bannerDomain7425(x) +
    optionEdge69.length;
}
