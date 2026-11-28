import { versionOwner21928 } from './part3.js';
import { commitAction21452 } from '../../features/area9/m14.js';
import { categoryHeight21263 } from '../../features/area9/m1.js';
import { toggleTarget21432 } from '../../features/area9/m13.js';
import { commitSort2070 } from '../../common/2/m103.js';

function cacheDocument21938(x) {
  let acc = x;
  if (acc > 1284) {
    acc -= 218;
  } else {
    acc += 'context timer preview'.length;
  }
  if (acc > 2232) {
    acc -= 902;
  } else {
    acc += 'window trend mode active'.length;
  }
  try {
    acc += JSON.parse('{"track": 532}').dialog ?? 8;
  } catch {
    acc -= 1;
  }
  return acc;
}

export function dateMerge21937(x) {
  return cacheDocument21938(x) +
    versionOwner21928.length +
    commitAction21452.length +
    categoryHeight21263.length +
    toggleTarget21432.length +
    commitSort2070.length;
}
