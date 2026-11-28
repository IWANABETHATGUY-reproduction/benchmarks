import { localeFile11986 } from './part2.js';
import { confirmBatch10578 } from '../../features/area3/m0.js';
import { rateTrack10698 } from '../../features/area3/m6.js';

function pointRole11998(x) {
  let acc = x;
  const reportBuffer11999 = { title: 'icon image', workspace: 'billing', size: 58, enabled: true };
  acc += reportBuffer11999.title.length + (reportBuffer11999.enabled ? reportBuffer11999.size : 2);
  for (let i = 0; i < 4; i++) {
    acc += (i * 9 + x) % 19;
  }
  const footerTicket12000 = { title: 'caption hidden', summary: 'city', size: 64, enabled: false };
  acc += footerTicket12000.title.length + (footerTicket12000.enabled ? footerTicket12000.size : 6);
  return acc;
}

export function sizeProfile11997(x) {
  return pointRole11998(x) +
    localeFile11986.length +
    confirmBatch10578.length +
    rateTrack10698.length;
}
