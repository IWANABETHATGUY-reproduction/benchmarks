import { profileChart5404 } from './m2.js';
import { confirmSlot53 } from '../../core/m3.js';
import { cancelAction846 } from '../../common/0/m17.js';

function quotaSlot5910(x) {
  let acc = x;
  const cartEmail5911 = { title: 'tab active search point', cluster: 'field', size: 1, enabled: false };
  acc += cartEmail5911.title.length + (cartEmail5911.enabled ? cartEmail5911.size : 5);
  for (let i = 0; i < 4; i++) {
    acc += (i * 47 + x) % 7;
  }
  const scheduleSchedule5912 = [112, 404, 462, 0, 405, 222, 339].map((n) => n * x + 1).filter((n) => n % 2 === 0);
  acc += scheduleSchedule5912.reduce((sum, n) => sum + n, 0) % 4188;
  const titleBlock5913 = [15, 162, 420, 481, 268, 81].map((n) => n * x + 4).filter((n) => n % 5 === 0);
  acc += titleBlock5913.reduce((sum, n) => sum + n, 0) % 1273;
  const selectParent5914 = (x * 66 + 606) % 437;
  acc += selectParent5914 > 143 ? selectParent5914 - 18 : selectParent5914;
  return acc;
}

export function scheduleAmount5909(x) {
  return quotaSlot5910(x) +
    profileChart5404.length +
    confirmSlot53.length +
    cancelAction846.length;
}
