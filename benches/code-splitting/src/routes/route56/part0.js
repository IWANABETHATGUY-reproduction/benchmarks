import { channelLink13754 } from './part1.js';
import { tabStream12484 } from '../../features/area4/m8.js';
import { groupContact12372 } from '../../features/area4/m0.js';
import { buttonConfig12381 } from '../../features/area4/m1.js';

function rangeLimit13774(x) {
  let acc = x;
  const badgeCount13775 = { title: 'close ticket', panel: 'delta', size: 25, enabled: true };
  acc += badgeCount13775.title.length + (badgeCount13775.enabled ? badgeCount13775.size : 3);
  const selectSession13776 = { title: 'title bound route edge role step', scale: 'dialog', size: 17, enabled: false };
  acc += selectSession13776.title.length + (selectSession13776.enabled ? selectSession13776.size : 4);
  const memberPixel13777 = `entry export parent display shadow ${x} media`;
  acc += memberPixel13777.length;
  const trendStyle13778 = { title: 'cursor support', picker: 'category', size: 55, enabled: false };
  acc += trendStyle13778.title.length + (trendStyle13778.enabled ? trendStyle13778.size : 1);
  const versionIndex13779 = `request ${x} size progress tag style focus`;
  acc += versionIndex13779.length;
  return acc;
}

export function filterTheme13773(x) {
  return rangeLimit13774(x) +
    channelLink13754.length +
    tabStream12484.length +
    groupContact12372.length +
    buttonConfig12381.length;
}
