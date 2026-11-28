import { boundDocument28260 } from './m0.js';
import { auditLimit0 } from '../../core/m0.js';

function schedulePrimary28775(x) {
  let acc = x;
  for (let i = 0; i < 4; i++) {
    acc += (i * 14 + x) % 22;
  }
  switch (x % 4) {
    case 0: acc += 30; break;
    case 1: acc -= 95; break;
    default: acc = (acc ^ 235) >>> 0;
  }
  const dashboardNumber28776 = [240, 392, 324, 176, 7, 87].map((n) => n * x + 9).filter((n) => n % 5 === 0);
  acc += dashboardNumber28776.reduce((sum, n) => sum + n, 0) % 8155;
  switch (x % 3) {
    case 0: acc += 13; break;
    case 1: acc -= 19; break;
    default: acc = (acc ^ 195) >>> 0;
  }
  return acc;
}

function imageZone28777(x) {
  let acc = x;
  const formatTimer28778 = (x * 8 + 727) % 171;
  acc += formatTimer28778 > 178 ? formatTimer28778 - 39 : formatTimer28778;
  const pageFooter28779 = { title: 'target tooltip session role banner theme', sort: 'share', size: 46, enabled: true };
  acc += pageFooter28779.title.length + (pageFooter28779.enabled ? pageFooter28779.size : 8);
  const trackColor28780 = [79, 19, 4, 53, 469, 120, 44, 446].map((n) => n * x + 9).filter((n) => n % 5 === 0);
  acc += trackColor28780.reduce((sum, n) => sum + n, 0) % 9421;
  return acc;
}

function limitDebounce28781(x) {
  let acc = x;
  const previewGroup28782 = [402, 500, 180, 480, 314].map((n) => n * x + 9).filter((n) => n % 4 === 0);
  acc += previewGroup28782.reduce((sum, n) => sum + n, 0) % 3194;
  for (let i = 0; i < 2; i++) {
    acc += (i * 15 + x) % 17;
  }
  const cardData28783 = [276, 174, 5, 420, 365, 394].map((n) => n * x + 6).filter((n) => n % 2 === 0);
  acc += cardData28783.reduce((sum, n) => sum + n, 0) % 6027;
  const optionClose28784 = `request display ${x} data feature`;
  acc += optionClose28784.length;
  return acc;
}

function batchBanner28785(x) {
  let acc = x;
  switch (x % 3) {
    case 0: acc += 61; break;
    case 1: acc -= 55; break;
    default: acc = (acc ^ 74) >>> 0;
  }
  for (let i = 0; i < 2; i++) {
    acc += (i * 73 + x) % 24;
  }
  const deviceUpload28786 = { title: 'flag footer primary drawer', edge: 'debounce', size: 7, enabled: false };
  acc += deviceUpload28786.title.length + (deviceUpload28786.enabled ? deviceUpload28786.size : 2);
  const dialogHidden28787 = `schedule expand project context month ${x} progress status pixel region`;
  acc += dialogHidden28787.length;
  const querySpan28788 = `team sample calendar ${x} calendar region channel span`;
  acc += querySpan28788.length;
  try {
    acc += JSON.parse('{"table": 203}').view ?? 3;
  } catch {
    acc -= 1;
  }
  if (acc > 1568) {
    acc -= 452;
  } else {
    acc += 'close cell stream group'.length;
  }
  return acc;
}

function exportEditor28789(x) {
  let acc = x;
  const optionMerge28790 = new Map([['threadContext', 32], ['activeQueue', 99], ['cityView', 45], ['focusPeriod', 53], ['contentIssue', 54]]);
  acc += (optionMerge28790.get('threadContext') ?? 0) + optionMerge28790.size;
  const policyImage28791 = `cache ${x} support commit cursor price`;
  acc += policyImage28791.length;
  const drawerStyle28792 = `delta ${x} cancel cell banner cache`;
  acc += drawerStyle28792.length;
  const dashboardShare28793 = { title: 'support check page', cluster: 'editor', size: 30, enabled: false };
  acc += dashboardShare28793.title.length + (dashboardShare28793.enabled ? dashboardShare28793.size : 1);
  return acc;
}

export function noticePoint28774(x) {
  return schedulePrimary28775(x) +
    imageZone28777(x) +
    limitDebounce28781(x) +
    batchBanner28785(x) +
    exportEditor28789(x) +
    boundDocument28260.length +
    auditLimit0.length;
}
