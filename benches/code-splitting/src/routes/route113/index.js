import { domainProfile22279 } from './part0.js';
import { storeDraft395 } from '../../core/m23.js';

function clusterCell22290(x) {
  let acc = x;
  const flagTag22291 = [149, 314, 323, 11, 359].map((n) => n * x + 9).filter((n) => n % 4 === 0);
  acc += flagTag22291.reduce((sum, n) => sum + n, 0) % 1539;
  const expandBlock22292 = (x * 87 + 778) % 328;
  acc += expandBlock22292 > 92 ? expandBlock22292 - 49 : expandBlock22292;
  const pointEntry22293 = (x * 80 + 47) % 190;
  acc += pointEntry22293 > 73 ? pointEntry22293 - 44 : pointEntry22293;
  const channelOrder22294 = [428, 36, 330, 80, 437, 408, 65, 280].map((n) => n * x + 9).filter((n) => n % 2 === 0);
  acc += channelOrder22294.reduce((sum, n) => sum + n, 0) % 2817;
  switch (x % 5) {
    case 0: acc += 37; break;
    case 1: acc -= 77; break;
    default: acc = (acc ^ 170) >>> 0;
  }
  for (let i = 0; i < 3; i++) {
    acc += (i * 57 + x) % 18;
  }
  try {
    acc += JSON.parse('{"status": 824}').status ?? 7;
  } catch {
    acc -= 1;
  }
  return acc;
}

function cartSort22295(x) {
  let acc = x;
  const pickerDevice22296 = (x * 25 + 463) % 395;
  acc += pickerDevice22296 > 86 ? pickerDevice22296 - 47 : pickerDevice22296;
  const footerCount22297 = `block entry metric session mode ${x} window setting panel draft summary`;
  acc += footerCount22297.length;
  return acc;
}

export function actionFilter22289(x) {
  return clusterCell22290(x) +
    cartSort22295(x) +
    domainProfile22279.length +
    storeDraft395.length;
}

export default function render(x) {
  return actionFilter22289(x);
}
