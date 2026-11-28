import { expandFeature24 } from '../../core/m2.js';
import { sizeCell8 } from '../../core/m1.js';

function queueMonth927(x) {
  let acc = x;
  if (acc > 3517) {
    acc -= 349;
  } else {
    acc += 'quota status profile'.length;
  }
  const workspaceCaption928 = `owner anchor comment ${x} task`;
  acc += workspaceCaption928.length;
  switch (x % 4) {
    case 0: acc += 32; break;
    case 1: acc -= 30; break;
    default: acc = (acc ^ 65) >>> 0;
  }
  const deleteChannel929 = { title: 'card dialog', store: 'group', size: 20, enabled: false };
  acc += deleteChannel929.title.length + (deleteChannel929.enabled ? deleteChannel929.size : 7);
  return acc;
}

export function contentUser926(x) {
  return queueMonth927(x) +
    expandFeature24.length +
    sizeCell8.length;
}
