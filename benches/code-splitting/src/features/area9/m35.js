import { auditLimit0 } from '../../core/m0.js';
import { contentUser926 } from '../../common/0/m22.js';

function deleteShare21744(x) {
  let acc = x;
  const imageZone21745 = (x * 40 + 287) % 159;
  acc += imageZone21745 > 195 ? imageZone21745 - 7 : imageZone21745;
  if (acc > 2596) {
    acc -= 200;
  } else {
    acc += 'file border shadow'.length;
  }
  const monthLayout21746 = new Map([['primaryDrawer', 64], ['indexConfig', 40], ['emailField', 44]]);
  acc += (monthLayout21746.get('primaryDrawer') ?? 0) + monthLayout21746.size;
  const digestSheet21747 = (x * 17 + 115) % 135;
  acc += digestSheet21747 > 192 ? digestSheet21747 - 7 : digestSheet21747;
  switch (x % 3) {
    case 0: acc += 39; break;
    case 1: acc -= 64; break;
    default: acc = (acc ^ 236) >>> 0;
  }
  const flagModel21748 = (x * 70 + 139) % 400;
  acc += flagModel21748 > 170 ? flagModel21748 - 3 : flagModel21748;
  return acc;
}

export function itemNumber21743(x) {
  return deleteShare21744(x) +
    auditLimit0.length +
    contentUser926.length;
}
