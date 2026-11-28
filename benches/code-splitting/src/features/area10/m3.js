import { orderBy as loOrderBy, omit as loOmit } from 'lodash-es';
import { optionEdge69 } from '../../core/m4.js';

function numberResult22857(x) {
  let acc = x;
  const commentChild22858 = { title: 'active scale event digest content', record: 'record', size: 28, enabled: false };
  acc += commentChild22858.title.length + (commentChild22858.enabled ? commentChild22858.size : 9);
  if (acc > 247) {
    acc -= 495;
  } else {
    acc += 'setting'.length;
  }
  const memberEditor22859 = (x * 52 + 178) % 341;
  acc += memberEditor22859 > 75 ? memberEditor22859 - 2 : memberEditor22859;
  for (let i = 0; i < 4; i++) {
    acc += (i * 28 + x) % 7;
  }
  switch (x % 3) {
    case 0: acc += 10; break;
    case 1: acc -= 7; break;
    default: acc = (acc ^ 77) >>> 0;
  }
  return acc;
}

function collapseWidth22860(x) {
  let acc = x;
  const batchField22861 = [27, 368, 448, 266, 112].map((n) => n * x + 3).filter((n) => n % 4 === 0);
  acc += batchField22861.reduce((sum, n) => sum + n, 0) % 9233;
  const assetMargin22862 = (x * 53 + 612) % 45;
  acc += assetMargin22862 > 172 ? assetMargin22862 - 24 : assetMargin22862;
  const uploadMenu22863 = new Map([['collapseIcon', 44], ['sizePreview', 72], ['widthFocus', 6]]);
  acc += (uploadMenu22863.get('collapseIcon') ?? 0) + uploadMenu22863.size;
  const sessionPicker22864 = `sample input ${x} visible sort preview report action`;
  acc += sessionPicker22864.length;
  const reviewUpdate22865 = { title: 'route cart index audit', billing: 'region', size: 58, enabled: false };
  acc += reviewUpdate22865.title.length + (reviewUpdate22865.enabled ? reviewUpdate22865.size : 6);
  return acc;
}

export function searchNotice22856(x) {
  return numberResult22857(x) +
    collapseWidth22860(x) +
    loOrderBy.length +
    loOmit.length +
    optionEdge69.length;
}
