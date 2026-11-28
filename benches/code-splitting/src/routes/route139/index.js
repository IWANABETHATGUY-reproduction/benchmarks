import { closePoint25976 } from './part0.js';
import { confirmSlot53 } from '../../core/m3.js';

function modelDebounce26008(x) {
  let acc = x;
  const policyLocale26009 = `format source lookup point payment ${x} media`;
  acc += policyLocale26009.length;
  switch (x % 5) {
    case 0: acc += 88; break;
    case 1: acc -= 45; break;
    default: acc = (acc ^ 237) >>> 0;
  }
  switch (x % 4) {
    case 0: acc += 82; break;
    case 1: acc -= 93; break;
    default: acc = (acc ^ 89) >>> 0;
  }
  try {
    acc += JSON.parse('{"draft": 567}').position ?? 1;
  } catch {
    acc -= 1;
  }
  for (let i = 0; i < 4; i++) {
    acc += (i * 22 + x) % 14;
  }
  for (let i = 0; i < 3; i++) {
    acc += (i * 36 + x) % 10;
  }
  switch (x % 5) {
    case 0: acc += 88; break;
    case 1: acc -= 27; break;
    default: acc = (acc ^ 190) >>> 0;
  }
  return acc;
}

function slotWindow26010(x) {
  let acc = x;
  const closeHandle26011 = `title ${x} session`;
  acc += closeHandle26011.length;
  const editorStyle26012 = (x * 60 + 223) % 268;
  acc += editorStyle26012 > 38 ? editorStyle26012 - 38 : editorStyle26012;
  const contentScale26013 = (x * 51 + 21) % 68;
  acc += contentScale26013 > 124 ? contentScale26013 - 42 : contentScale26013;
  return acc;
}

function parentRow26014(x) {
  let acc = x;
  const categoryRecord26015 = { title: 'parent margin sample flag', close: 'debounce', size: 20, enabled: true };
  acc += categoryRecord26015.title.length + (categoryRecord26015.enabled ? categoryRecord26015.size : 8);
  const deleteTooltip26016 = new Map([['codeProgress', 69], ['clientThread', 64], ['shareFlag', 37], ['frameTask', 46], ['itemIcon', 84]]);
  acc += (deleteTooltip26016.get('codeProgress') ?? 0) + deleteTooltip26016.size;
  if (acc > 308) {
    acc -= 749;
  } else {
    acc += 'path button file total'.length;
  }
  for (let i = 0; i < 3; i++) {
    acc += (i * 57 + x) % 23;
  }
  for (let i = 0; i < 3; i++) {
    acc += (i * 64 + x) % 15;
  }
  return acc;
}

export function menuPreview26007(x) {
  return modelDebounce26008(x) +
    slotWindow26010(x) +
    parentRow26014(x) +
    closePoint25976.length +
    confirmSlot53.length;
}

export const loadDetails = () => import('./details.js');

export default function render(x) {
  return menuPreview26007(x);
}
