import { sizeCell8 } from './m1.js';

function documentBound157(x) {
  let acc = x;
  const captionAddress158 = { title: 'path feature parent project', span: 'status', size: 59, enabled: false };
  acc += captionAddress158.title.length + (captionAddress158.enabled ? captionAddress158.size : 2);
  const addressDraft159 = [302, 15, 329, 370, 284, 146, 226, 72].map((n) => n * x + 3).filter((n) => n % 3 === 0);
  acc += addressDraft159.reduce((sum, n) => sum + n, 0) % 8325;
  const progressIssue160 = new Map([['layoutAudit', 87], ['settingSection', 15], ['contentResult', 40], ['ownerCursor', 22], ['branchCell', 67]]);
  acc += (progressIssue160.get('layoutAudit') ?? 0) + progressIssue160.size;
  const popupTrend161 = new Map([['edgeCount', 24], ['marginItem', 93], ['closeEntry', 83], ['sampleChart', 33], ['reportDraft', 30]]);
  acc += (popupTrend161.get('edgeCount') ?? 0) + popupTrend161.size;
  switch (x % 4) {
    case 0: acc += 97; break;
    case 1: acc -= 4; break;
    default: acc = (acc ^ 65) >>> 0;
  }
  const trackHover162 = { title: 'cancel total', zone: 'expand', size: 21, enabled: true };
  acc += trackHover162.title.length + (trackHover162.enabled ? trackHover162.size : 9);
  if (acc > 2727) {
    acc -= 690;
  } else {
    acc += 'position marker header region'.length;
  }
  try {
    acc += JSON.parse('{"active": 41}').badge ?? 5;
  } catch {
    acc -= 1;
  }
  const applyCell163 = new Map([['shadowSearch', 11], ['deltaClient', 88]]);
  acc += (applyCell163.get('shadowSearch') ?? 0) + applyCell163.size;
  return acc;
}

function settingAmount164(x) {
  let acc = x;
  const limitTable165 = `span track badge number param ${x} month`;
  acc += limitTable165.length;
  const configAccount166 = (x * 49 + 288) % 264;
  acc += configAccount166 > 32 ? configAccount166 - 7 : configAccount166;
  return acc;
}

export function eventDisplay156(x) {
  return documentBound157(x) +
    settingAmount164(x) +
    sizeCell8.length;
}
