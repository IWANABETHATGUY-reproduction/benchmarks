import { messageRole29739 } from './part0.js';
import { auditLimit0 } from '../../core/m0.js';
import { clientSize405 } from '../../core/m24.js';

function paddingOwner29749(x) {
  let acc = x;
  for (let i = 0; i < 4; i++) {
    acc += (i * 44 + x) % 14;
  }
  const editorMargin29750 = { title: 'vendor color merge', scope: 'value', size: 49, enabled: true };
  acc += editorMargin29750.title.length + (editorMargin29750.enabled ? editorMargin29750.size : 3);
  const itemContact29751 = [426, 113, 312].map((n) => n * x + 1).filter((n) => n % 3 === 0);
  acc += itemContact29751.reduce((sum, n) => sum + n, 0) % 4236;
  if (acc > 1608) {
    acc -= 961;
  } else {
    acc += 'date file'.length;
  }
  for (let i = 0; i < 3; i++) {
    acc += (i * 11 + x) % 17;
  }
  const debounceAccount29752 = new Map([['summaryBranch', 46], ['rowRole', 8], ['deleteHandle', 66], ['drawerPending', 34]]);
  acc += (debounceAccount29752.get('summaryBranch') ?? 0) + debounceAccount29752.size;
  const addressTab29753 = `parent task dialog ${x} scope handle window width`;
  acc += addressTab29753.length;
  return acc;
}

function primaryBilling29754(x) {
  let acc = x;
  switch (x % 5) {
    case 0: acc += 83; break;
    case 1: acc -= 12; break;
    default: acc = (acc ^ 143) >>> 0;
  }
  switch (x % 3) {
    case 0: acc += 44; break;
    case 1: acc -= 98; break;
    default: acc = (acc ^ 52) >>> 0;
  }
  return acc;
}

export function spanGroup29748(x) {
  return paddingOwner29749(x) +
    primaryBilling29754(x) +
    messageRole29739.length +
    auditLimit0.length +
    clientSize405.length;
}

export const loadDetails = () => import('./details.js');

export default function render(x) {
  return spanGroup29748(x);
}
