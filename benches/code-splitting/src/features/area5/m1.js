import { toggleStep14000 } from './m0.js';
import { spanFooter187 } from '../../core/m12.js';
import { totalUpload640 } from '../../common/0/m1.js';

class TargetNumber14007 {
  constructor(x) {
    this.x = x;
  }
  captionEvent() {
    const x = this.x;
    let acc = x;
    if (acc > 3518) {
    acc -= 52;
  } else {
    acc += 'scope'.length;
  }
    const handleFocus14008 = { title: 'button task section', token: 'track', size: 14, enabled: false };
  acc += handleFocus14008.title.length + (handleFocus14008.enabled ? handleFocus14008.size : 4);
    const indexShadow14009 = new Map([['cacheShadow', 41], ['frameShift', 30]]);
  acc += (indexShadow14009.get('cacheShadow') ?? 0) + indexShadow14009.size;
    if (acc > 4574) {
    acc -= 90;
  } else {
    acc += 'layout ticket folder step'.length;
  }
    if (acc > 2790) {
    acc -= 331;
  } else {
    acc += 'limit list offset'.length;
  }
    return acc;
  }
}

function numberContext14010(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"comment": 672}').width ?? 9;
  } catch {
    acc -= 1;
  }
  for (let i = 0; i < 4; i++) {
    acc += (i * 56 + x) % 12;
  }
  const editorMember14011 = `comment value ${x} template caption layout editor`;
  acc += editorMember14011.length;
  return acc;
}

function sampleLoader14012(x) {
  let acc = x;
  const sizePanel14013 = { title: 'confirm scope scale', folder: 'confirm', size: 2, enabled: true };
  acc += sizePanel14013.title.length + (sizePanel14013.enabled ? sizePanel14013.size : 7);
  if (acc > 1427) {
    acc -= 902;
  } else {
    acc += 'row caption modal'.length;
  }
  return acc;
}

export function sizeTeam14006(x) {
  return new TargetNumber14007(x).captionEvent() +
    numberContext14010(x) +
    sampleLoader14012(x) +
    toggleStep14000.length +
    spanFooter187.length +
    totalUpload640.length;
}
