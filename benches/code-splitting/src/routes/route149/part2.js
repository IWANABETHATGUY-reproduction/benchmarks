import { headerQuery26418 } from '../../features/area12/m0.js';
import { confirmOffset26685 } from '../../features/area12/m15.js';
import { searchMessage26567 } from '../../features/area12/m8.js';
import { hoverClient658 } from '../../common/0/m4.js';

function pointPanel27633(x) {
  let acc = x;
  if (acc > 2632) {
    acc -= 90;
  } else {
    acc += 'size bound'.length;
  }
  if (acc > 4892) {
    acc -= 135;
  } else {
    acc += 'profile'.length;
  }
  const rowAccount27634 = (x * 88 + 772) % 468;
  acc += rowAccount27634 > 16 ? rowAccount27634 - 47 : rowAccount27634;
  const projectLoader27635 = `theme hover record template ${x} sheet`;
  acc += projectLoader27635.length;
  const supportData27636 = { title: 'collapse device content setting', drawer: 'locale', size: 18, enabled: false };
  acc += supportData27636.title.length + (supportData27636.enabled ? supportData27636.size : 7);
  try {
    acc += JSON.parse('{"trend": 195}').client ?? 4;
  } catch {
    acc -= 1;
  }
  return acc;
}

function exportBorder27637(x) {
  let acc = x;
  const anchorTab27638 = { title: 'option plan number lookup owner notice', banner: 'value', size: 50, enabled: false };
  acc += anchorTab27638.title.length + (anchorTab27638.enabled ? anchorTab27638.size : 9);
  return acc;
}

export function cursorParent27632(x) {
  return pointPanel27633(x) +
    exportBorder27637(x) +
    headerQuery26418.length +
    confirmOffset26685.length +
    searchMessage26567.length +
    hoverClient658.length;
}
