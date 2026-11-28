import { subMonths as dfSubMonths, format as dfFormat } from 'date-fns';
import { auditLimit0 } from '../../core/m0.js';

function themeNumber24891(x) {
  let acc = x;
  const cardConfig24892 = `config setting support ${x} rule`;
  acc += cardConfig24892.length;
  for (let i = 0; i < 2; i++) {
    acc += (i * 44 + x) % 21;
  }
  const pageFooter24893 = new Map([['popupDevice', 28], ['inputAction', 31]]);
  acc += (pageFooter24893.get('popupDevice') ?? 0) + pageFooter24893.size;
  const projectButton24894 = [366, 330, 348, 27].map((n) => n * x + 8).filter((n) => n % 5 === 0);
  acc += projectButton24894.reduce((sum, n) => sum + n, 0) % 7288;
  for (let i = 0; i < 3; i++) {
    acc += (i * 31 + x) % 25;
  }
  switch (x % 5) {
    case 0: acc += 42; break;
    case 1: acc -= 53; break;
    default: acc = (acc ^ 231) >>> 0;
  }
  return acc;
}

function shiftPrice24895(x) {
  let acc = x;
  if (acc > 3639) {
    acc -= 560;
  } else {
    acc += 'step locale search'.length;
  }
  switch (x % 5) {
    case 0: acc += 7; break;
    case 1: acc -= 86; break;
    default: acc = (acc ^ 97) >>> 0;
  }
  const pageCluster24896 = (x * 62 + 277) % 43;
  acc += pageCluster24896 > 123 ? pageCluster24896 - 3 : pageCluster24896;
  const dateFocus24897 = `email offset column option ${x} error`;
  acc += dateFocus24897.length;
  const bannerCache24898 = [187, 155, 263].map((n) => n * x + 7).filter((n) => n % 3 === 0);
  acc += bannerCache24898.reduce((sum, n) => sum + n, 0) % 2883;
  if (acc > 3915) {
    acc -= 685;
  } else {
    acc += 'shift toggle search'.length;
  }
  const buttonModal24899 = new Map([['rangeRoute', 48], ['targetField', 78], ['commitEdge', 52], ['queryWorkspace', 74]]);
  acc += (buttonModal24899.get('rangeRoute') ?? 0) + buttonModal24899.size;
  return acc;
}

export function itemAccount24890(x) {
  return themeNumber24891(x) +
    shiftPrice24895(x) +
    dfSubMonths.length +
    dfFormat.length +
    auditLimit0.length;
}
