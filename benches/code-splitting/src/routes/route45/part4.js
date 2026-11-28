import { linkSearch12032 } from './part5.js';
import { rateTrack10698 } from '../../features/area3/m6.js';
import { confirmBatch10578 } from '../../features/area3/m0.js';
import { balanceRole10835 } from '../../features/area3/m16.js';
import { contentUser926 } from '../../common/0/m22.js';

function bufferPicker12068(x) {
  let acc = x;
  if (acc > 1658) {
    acc -= 145;
  } else {
    acc += 'thread'.length;
  }
  const parentTrack12069 = (x * 52 + 903) % 476;
  acc += parentTrack12069 > 172 ? parentTrack12069 - 25 : parentTrack12069;
  const bufferUser12070 = `quota drawer owner window ${x} file notice`;
  acc += bufferUser12070.length;
  try {
    acc += JSON.parse('{"code": 112}').contact ?? 2;
  } catch {
    acc -= 1;
  }
  const cursorInput12071 = { title: 'value profile category quota', calendar: 'template', size: 57, enabled: true };
  acc += cursorInput12071.title.length + (cursorInput12071.enabled ? cursorInput12071.size : 8);
  try {
    acc += JSON.parse('{"header": 402}').summary ?? 4;
  } catch {
    acc -= 1;
  }
  for (let i = 0; i < 3; i++) {
    acc += (i * 56 + x) % 9;
  }
  return acc;
}

function ticketComment12072(x) {
  let acc = x;
  const teamClient12073 = { title: 'audit padding region channel edge asset', offset: 'project', size: 38, enabled: false };
  acc += teamClient12073.title.length + (teamClient12073.enabled ? teamClient12073.size : 2);
  if (acc > 3126) {
    acc -= 919;
  } else {
    acc += 'step icon history channel'.length;
  }
  const screenRegion12074 = [23, 404, 248, 70, 289, 395].map((n) => n * x + 3).filter((n) => n % 2 === 0);
  acc += screenRegion12074.reduce((sum, n) => sum + n, 0) % 5121;
  const tableLookup12075 = [262, 354, 195, 423, 211, 289].map((n) => n * x + 5).filter((n) => n % 3 === 0);
  acc += tableLookup12075.reduce((sum, n) => sum + n, 0) % 859;
  const amountScreen12076 = new Map([['errorPanel', 85], ['cartMessage', 15], ['tableStore', 51], ['cancelThread', 68], ['dateHeader', 21]]);
  acc += (amountScreen12076.get('errorPanel') ?? 0) + amountScreen12076.size;
  return acc;
}

export function sizeContact12067(x) {
  return bufferPicker12068(x) +
    ticketComment12072(x) +
    linkSearch12032.length +
    rateTrack10698.length +
    confirmBatch10578.length +
    balanceRole10835.length +
    contentUser926.length;
}
