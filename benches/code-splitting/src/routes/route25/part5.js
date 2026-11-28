import { shiftItem9044 } from '../../features/area2/m8.js';
import { tagStore8868 } from '../../features/area2/m0.js';
import { shiftShadow8924 } from '../../features/area2/m2.js';
import { billingPolicy2714 } from '../../common/2/m147.js';
import { countComment139 } from '../../core/m9.js';

function codeTab9777(x) {
  let acc = x;
  const previewPending9778 = [254, 267, 58, 234, 469, 215, 359].map((n) => n * x + 4).filter((n) => n % 3 === 0);
  acc += previewPending9778.reduce((sum, n) => sum + n, 0) % 1514;
  const categorySelect9779 = new Map([['draftEditor', 30], ['titleTimer', 87], ['codeTemplate', 23], ['sampleLoader', 24]]);
  acc += (categorySelect9779.get('draftEditor') ?? 0) + categorySelect9779.size;
  try {
    acc += JSON.parse('{"cluster": 532}').margin ?? 7;
  } catch {
    acc -= 1;
  }
  const heightColumn9780 = (x * 79 + 470) % 473;
  acc += heightColumn9780 > 33 ? heightColumn9780 - 50 : heightColumn9780;
  return acc;
}

function cellActive9781(x) {
  let acc = x;
  if (acc > 2006) {
    acc -= 150;
  } else {
    acc += 'store'.length;
  }
  const localeButton9782 = { title: 'owner comment footer window anchor upload', notice: 'theme', size: 25, enabled: true };
  acc += localeButton9782.title.length + (localeButton9782.enabled ? localeButton9782.size : 1);
  const rateEmail9783 = [258, 463, 73, 93, 375, 457, 375].map((n) => n * x + 3).filter((n) => n % 4 === 0);
  acc += rateEmail9783.reduce((sum, n) => sum + n, 0) % 5080;
  if (acc > 894) {
    acc -= 70;
  } else {
    acc += 'title template'.length;
  }
  if (acc > 2352) {
    acc -= 311;
  } else {
    acc += 'frame pending asset'.length;
  }
  const cartCount9784 = [277, 418, 90, 333, 225].map((n) => n * x + 2).filter((n) => n % 2 === 0);
  acc += cartCount9784.reduce((sum, n) => sum + n, 0) % 2162;
  switch (x % 3) {
    case 0: acc += 94; break;
    case 1: acc -= 71; break;
    default: acc = (acc ^ 9) >>> 0;
  }
  const shiftAmount9785 = { title: 'range frame mode select apply message', active: 'order', size: 6, enabled: false };
  acc += shiftAmount9785.title.length + (shiftAmount9785.enabled ? shiftAmount9785.size : 6);
  for (let i = 0; i < 2; i++) {
    acc += (i * 39 + x) % 14;
  }
  return acc;
}

function streamMember9786(x) {
  let acc = x;
  const localeDebounce9787 = new Map([['panelClient', 18], ['exportCursor', 11], ['folderSummary', 0], ['seriesItem', 6]]);
  acc += (localeDebounce9787.get('panelClient') ?? 0) + localeDebounce9787.size;
  const searchPicker9788 = `count trend timer rule ${x} commit notice date`;
  acc += searchPicker9788.length;
  const flagLookup9789 = { title: 'width plan edge', bound: 'point', size: 15, enabled: false };
  acc += flagLookup9789.title.length + (flagLookup9789.enabled ? flagLookup9789.size : 7);
  return acc;
}

function summaryProject9790(x) {
  let acc = x;
  const policyGroup9791 = `event result ${x} billing child record issue session`;
  acc += policyGroup9791.length;
  const uploadCart9792 = { title: 'comment dashboard button', source: 'detail', size: 53, enabled: false };
  acc += uploadCart9792.title.length + (uploadCart9792.enabled ? uploadCart9792.size : 6);
  const shiftModel9793 = [384, 420, 129, 388, 79].map((n) => n * x + 3).filter((n) => n % 3 === 0);
  acc += shiftModel9793.reduce((sum, n) => sum + n, 0) % 8536;
  const tokenTimer9794 = new Map([['popupStep', 67], ['countIssue', 93]]);
  acc += (tokenTimer9794.get('popupStep') ?? 0) + tokenTimer9794.size;
  return acc;
}

function exportRole9795(x) {
  let acc = x;
  const confirmFilter9796 = (x * 24 + 202) % 313;
  acc += confirmFilter9796 > 170 ? confirmFilter9796 - 25 : confirmFilter9796;
  const threadTask9797 = new Map([['tokenRule', 43], ['folderCart', 62]]);
  acc += (threadTask9797.get('tokenRule') ?? 0) + threadTask9797.size;
  return acc;
}

export function modelLimit9776(x) {
  return codeTab9777(x) +
    cellActive9781(x) +
    streamMember9786(x) +
    summaryProject9790(x) +
    exportRole9795(x) +
    shiftItem9044.length +
    tagStore8868.length +
    shiftShadow8924.length +
    billingPolicy2714.length +
    countComment139.length;
}
