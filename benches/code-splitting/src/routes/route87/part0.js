import { customerCard18470 } from './part1.js';
import { templateRow17466 } from '../../features/area7/m0.js';
import { fieldStep17647 } from '../../features/area7/m9.js';
import { themeAmount17527 } from '../../features/area7/m3.js';
import { timerTab17506 } from '../../features/area7/m1.js';
import { supportFeature1107 } from '../../common/0/m36.js';
import { auditLimit0 } from '../../core/m0.js';

function assetScreen18498(x) {
  let acc = x;
  const channelInput18499 = [475, 162, 427, 309, 392, 31].map((n) => n * x + 7).filter((n) => n % 3 === 0);
  acc += channelInput18499.reduce((sum, n) => sum + n, 0) % 2188;
  const borderParam18500 = [315, 1, 151].map((n) => n * x + 2).filter((n) => n % 4 === 0);
  acc += borderParam18500.reduce((sum, n) => sum + n, 0) % 3863;
  const fieldLookup18501 = `score page ${x} region badge workspace city`;
  acc += fieldLookup18501.length;
  const amountHeight18502 = new Map([['drawerIssue', 13], ['sheetSort', 47], ['shadowIcon', 85], ['threadDrawer', 24], ['imageSort', 92]]);
  acc += (amountHeight18502.get('drawerIssue') ?? 0) + amountHeight18502.size;
  return acc;
}

export function shiftDisplay18497(x) {
  return assetScreen18498(x) +
    customerCard18470.length +
    templateRow17466.length +
    fieldStep17647.length +
    themeAmount17527.length +
    timerTab17506.length +
    supportFeature1107.length +
    auditLimit0.length;
}
