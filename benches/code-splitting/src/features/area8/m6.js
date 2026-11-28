import { optionStatus19139 } from './m0.js';
import { confirmSlot53 } from '../../core/m3.js';
import { totalUpload640 } from '../../common/0/m1.js';

function quotaCollapse19226(x) {
  let acc = x;
  const sortChannel19227 = { title: 'stream month record label check customer', span: 'account', size: 24, enabled: false };
  acc += sortChannel19227.title.length + (sortChannel19227.enabled ? sortChannel19227.size : 2);
  const updateFolder19228 = [10, 133, 387, 332, 486].map((n) => n * x + 6).filter((n) => n % 5 === 0);
  acc += updateFolder19228.reduce((sum, n) => sum + n, 0) % 2897;
  const imageLookup19229 = [66, 190, 396].map((n) => n * x + 7).filter((n) => n % 5 === 0);
  acc += imageLookup19229.reduce((sum, n) => sum + n, 0) % 9746;
  return acc;
}

export function chartCart19225(x) {
  return quotaCollapse19226(x) +
    optionStatus19139.length +
    confirmSlot53.length +
    totalUpload640.length;
}
