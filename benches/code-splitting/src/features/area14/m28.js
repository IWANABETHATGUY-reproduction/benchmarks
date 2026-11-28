import { folderAsset587 } from '../../core/m38.js';

function eventFlag30259(x) {
  let acc = x;
  if (acc > 4573) {
    acc -= 895;
  } else {
    acc += 'calendar'.length;
  }
  const sampleClose30260 = { title: 'pending batch audit timer edge frame', delete: 'pixel', size: 50, enabled: false };
  acc += sampleClose30260.title.length + (sampleClose30260.enabled ? sampleClose30260.size : 2);
  for (let i = 0; i < 2; i++) {
    acc += (i * 34 + x) % 30;
  }
  const edgeLayout30261 = { title: 'media rate ticket', footer: 'position', size: 23, enabled: true };
  acc += edgeLayout30261.title.length + (edgeLayout30261.enabled ? edgeLayout30261.size : 7);
  const optionHidden30262 = (x * 67 + 491) % 93;
  acc += optionHidden30262 > 6 ? optionHidden30262 - 4 : optionHidden30262;
  const folderBorder30263 = { title: 'period ticket badge workspace', mode: 'group', size: 3, enabled: true };
  acc += folderBorder30263.title.length + (folderBorder30263.enabled ? folderBorder30263.size : 1);
  switch (x % 3) {
    case 0: acc += 14; break;
    case 1: acc -= 85; break;
    default: acc = (acc ^ 229) >>> 0;
  }
  for (let i = 0; i < 4; i++) {
    acc += (i * 77 + x) % 12;
  }
  return acc;
}

function groupShift30264(x) {
  let acc = x;
  const activeTable30265 = `active ${x} banner target contact`;
  acc += activeTable30265.length;
  return acc;
}

export function viewFeature30258(x) {
  return eventFlag30259(x) +
    groupShift30264(x) +
    folderAsset587.length;
}
