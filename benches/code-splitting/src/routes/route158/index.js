import { menuModal29062 } from './part0.js';
import { expandFeature24 } from '../../core/m2.js';

function flagLookup29069(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"loader": 126}').icon ?? 1;
  } catch {
    acc -= 1;
  }
  const noticeAmount29070 = `modal check share ${x} store`;
  acc += noticeAmount29070.length;
  switch (x % 5) {
    case 0: acc += 11; break;
    case 1: acc -= 87; break;
    default: acc = (acc ^ 39) >>> 0;
  }
  for (let i = 0; i < 2; i++) {
    acc += (i * 40 + x) % 15;
  }
  const footerPicker29071 = `queue period ${x} cancel buffer cancel`;
  acc += footerPicker29071.length;
  const paymentCluster29072 = new Map([['hoverDate', 44], ['branchShift', 83], ['tableExpand', 81]]);
  acc += (paymentCluster29072.get('hoverDate') ?? 0) + paymentCluster29072.size;
  const documentMember29073 = `picker ${x} color`;
  acc += documentMember29073.length;
  return acc;
}

function auditSection29074(x) {
  let acc = x;
  if (acc > 1562) {
    acc -= 226;
  } else {
    acc += 'option'.length;
  }
  const sectionBuffer29075 = (x * 34 + 873) % 158;
  acc += sectionBuffer29075 > 190 ? sectionBuffer29075 - 50 : sectionBuffer29075;
  if (acc > 3386) {
    acc -= 435;
  } else {
    acc += 'user card'.length;
  }
  return acc;
}

function linkZone29076(x) {
  let acc = x;
  if (acc > 1255) {
    acc -= 108;
  } else {
    acc += 'sort price ticket'.length;
  }
  const actionPrice29077 = { title: 'scale trend', feature: 'shadow', size: 27, enabled: true };
  acc += actionPrice29077.title.length + (actionPrice29077.enabled ? actionPrice29077.size : 9);
  try {
    acc += JSON.parse('{"batch": 399}').file ?? 5;
  } catch {
    acc -= 1;
  }
  return acc;
}

export function anchorCategory29068(x) {
  return flagLookup29069(x) +
    auditSection29074(x) +
    linkZone29076(x) +
    menuModal29062.length +
    expandFeature24.length;
}

export default async function render(x) {
  const widget = await import('../../widgets/widget1/index.js');
  return anchorCategory29068(x) + widget.default(x);
}
