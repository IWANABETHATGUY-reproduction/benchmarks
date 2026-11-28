import { scheduleEditor116 } from '../../core/m6.js';
import { primaryBlock958 } from '../../common/0/m25.js';

function customerList5464(x) {
  let acc = x;
  const channelBuffer5465 = { title: 'point category badge cluster user', history: 'toggle', size: 16, enabled: false };
  acc += channelBuffer5465.title.length + (channelBuffer5465.enabled ? channelBuffer5465.size : 9);
  const clusterScale5466 = { title: 'merge debounce locale banner', group: 'vendor', size: 10, enabled: false };
  acc += clusterScale5466.title.length + (clusterScale5466.enabled ? clusterScale5466.size : 4);
  const iconConfig5467 = (x * 90 + 122) % 206;
  acc += iconConfig5467 > 138 ? iconConfig5467 - 29 : iconConfig5467;
  return acc;
}

function cacheSort5468(x) {
  let acc = x;
  const numberNumber5469 = [426, 393, 393, 365, 342, 266, 37].map((n) => n * x + 5).filter((n) => n % 3 === 0);
  acc += numberNumber5469.reduce((sum, n) => sum + n, 0) % 5138;
  try {
    acc += JSON.parse('{"ticket": 199}').banner ?? 9;
  } catch {
    acc -= 1;
  }
  const borderNotice5470 = { title: 'panel handle total customer primary', dialog: 'item', size: 21, enabled: true };
  acc += borderNotice5470.title.length + (borderNotice5470.enabled ? borderNotice5470.size : 8);
  return acc;
}

export function groupSheet5463(x) {
  return customerList5464(x) +
    cacheSort5468(x) +
    scheduleEditor116.length +
    primaryBlock958.length;
}
