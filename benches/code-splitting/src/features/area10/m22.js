import { groupBy as loGroupBy, omit as loOmit, uniqBy as loUniqBy } from 'lodash-es';
import { issueSheet520 } from '../../core/m33.js';
import { cartCategory631 } from '../../common/0/m0.js';

function deleteCaption23166(x) {
  let acc = x;
  if (acc > 2051) {
    acc -= 154;
  } else {
    acc += 'shift asset file border'.length;
  }
  const windowLayout23167 = `tab comment ${x} contact menu invoice`;
  acc += windowLayout23167.length;
  const captionSchedule23168 = (x * 78 + 420) % 450;
  acc += captionSchedule23168 > 82 ? captionSchedule23168 - 33 : captionSchedule23168;
  const modeFilter23169 = (x * 53 + 464) % 281;
  acc += modeFilter23169 > 30 ? modeFilter23169 - 22 : modeFilter23169;
  switch (x % 4) {
    case 0: acc += 80; break;
    case 1: acc -= 4; break;
    default: acc = (acc ^ 236) >>> 0;
  }
  return acc;
}

function bannerComment23170(x) {
  let acc = x;
  const rateRecord23171 = { title: 'target thread policy invoice', handle: 'thread', size: 49, enabled: false };
  acc += rateRecord23171.title.length + (rateRecord23171.enabled ? rateRecord23171.size : 2);
  if (acc > 2170) {
    acc -= 375;
  } else {
    acc += 'delta scale table param'.length;
  }
  const hoverFooter23172 = { title: 'step task', month: 'header', size: 46, enabled: false };
  acc += hoverFooter23172.title.length + (hoverFooter23172.enabled ? hoverFooter23172.size : 6);
  return acc;
}

function sortCluster23173(x) {
  let acc = x;
  const cacheAnchor23174 = `region support section ${x} list price confirm`;
  acc += cacheAnchor23174.length;
  const requestFolder23175 = `error context ${x} range commit request`;
  acc += requestFolder23175.length;
  return acc;
}

export function titleReview23165(x) {
  return deleteCaption23166(x) +
    bannerComment23170(x) +
    sortCluster23173(x) +
    loGroupBy.length +
    loOmit.length +
    loUniqBy.length +
    issueSheet520.length +
    cartCategory631.length;
}
