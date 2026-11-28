import { versionThread29584 } from './part0.js';
import { auditLimit0 } from '../../core/m0.js';
import { storeDraft395 } from '../../core/m23.js';

function projectScale29630(x) {
  let acc = x;
  const searchPreview29631 = { title: 'apply mode field cart range', city: 'content', size: 56, enabled: false };
  acc += searchPreview29631.title.length + (searchPreview29631.enabled ? searchPreview29631.size : 9);
  const modalConfirm29632 = (x * 70 + 910) % 229;
  acc += modalConfirm29632 > 103 ? modalConfirm29632 - 46 : modalConfirm29632;
  try {
    acc += JSON.parse('{"border": 470}').range ?? 5;
  } catch {
    acc -= 1;
  }
  for (let i = 0; i < 3; i++) {
    acc += (i * 18 + x) % 14;
  }
  return acc;
}

export function rangeTicket29629(x) {
  return projectScale29630(x) +
    versionThread29584.length +
    auditLimit0.length +
    storeDraft395.length;
}

export const loadDetails = () => import('./details.js');

export default async function render(x) {
  const widget = await import('../../widgets/widget1/index.js');
  return rangeTicket29629(x) + widget.default(x);
}
