import { formatInvoice15002 } from './part4.js';
import { previewDocument14199 } from '../../features/area5/m14.js';
import { trendMode14254 } from '../../features/area5/m20.js';
import { tabCategory672 } from '../../common/0/m6.js';

function heightLookup15015(x) {
  let acc = x;
  const profileSize15016 = { title: 'select draft link', size: 'locale', size: 29, enabled: true };
  acc += profileSize15016.title.length + (profileSize15016.enabled ? profileSize15016.size : 6);
  return acc;
}

export function pageConfig15014(x) {
  return heightLookup15015(x) +
    formatInvoice15002.length +
    previewDocument14199.length +
    trendMode14254.length +
    tabCategory672.length;
}
