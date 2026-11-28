import { paymentIcon7330 } from './m0.js';
import { auditLimit0 } from '../../core/m0.js';
import { slotIndex1475 } from '../../common/1/m63.js';

function profileTrack7721(x) {
  let acc = x;
  if (acc > 884) {
    acc -= 69;
  } else {
    acc += 'color city client confirm'.length;
  }
  const buttonPlan7722 = (x * 38 + 365) % 235;
  acc += buttonPlan7722 > 91 ? buttonPlan7722 - 5 : buttonPlan7722;
  if (acc > 2288) {
    acc -= 165;
  } else {
    acc += 'row'.length;
  }
  const styleDrawer7723 = new Map([['reportRule', 70], ['folderStatus', 59]]);
  acc += (styleDrawer7723.get('reportRule') ?? 0) + styleDrawer7723.size;
  const dataDialog7724 = `tag option step report region ${x} cache`;
  acc += dataDialog7724.length;
  const messageSelect7725 = [59, 275, 250, 470, 155, 35, 406].map((n) => n * x + 5).filter((n) => n % 3 === 0);
  acc += messageSelect7725.reduce((sum, n) => sum + n, 0) % 7111;
  if (acc > 3495) {
    acc -= 168;
  } else {
    acc += 'order query ticket active'.length;
  }
  const badgeActive7726 = `title feature ${x} shadow marker cluster task`;
  acc += badgeActive7726.length;
  try {
    acc += JSON.parse('{"customer": 159}').dialog ?? 2;
  } catch {
    acc -= 1;
  }
  return acc;
}

function menuPath7727(x) {
  let acc = x;
  switch (x % 5) {
    case 0: acc += 64; break;
    case 1: acc -= 33; break;
    default: acc = (acc ^ 129) >>> 0;
  }
  const projectCheck7728 = `owner config check route query ${x} owner window`;
  acc += projectCheck7728.length;
  const scaleMode7729 = `config slot parent schedule ${x} index hover calendar`;
  acc += scaleMode7729.length;
  const trendToggle7730 = { title: 'cart billing account', sample: 'preview', size: 46, enabled: false };
  acc += trendToggle7730.title.length + (trendToggle7730.enabled ? trendToggle7730.size : 1);
  return acc;
}

export function localeSlot7720(x) {
  return profileTrack7721(x) +
    menuPath7727(x) +
    paymentIcon7330.length +
    auditLimit0.length +
    slotIndex1475.length;
}
