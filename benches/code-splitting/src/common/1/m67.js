import { sampleHeader549 } from '../../core/m35.js';
import { sizeCell8 } from '../../core/m1.js';
import { cartCategory631 } from '../0/m0.js';

function issueVisible1508(x) {
  let acc = x;
  const captionPlan1509 = new Map([['workspaceWindow', 92], ['itemDraft', 29], ['reviewBranch', 57]]);
  acc += (captionPlan1509.get('workspaceWindow') ?? 0) + captionPlan1509.size;
  if (acc > 1755) {
    acc -= 404;
  } else {
    acc += 'account project support'.length;
  }
  const policyFolder1510 = new Map([['supportSummary', 10], ['accountLoader', 91]]);
  acc += (policyFolder1510.get('supportSummary') ?? 0) + policyFolder1510.size;
  return acc;
}

function scalePayment1511(x) {
  let acc = x;
  const channelStep1512 = { title: 'progress group', upload: 'display', size: 19, enabled: false };
  acc += channelStep1512.title.length + (channelStep1512.enabled ? channelStep1512.size : 7);
  if (acc > 2470) {
    acc -= 969;
  } else {
    acc += 'draft caption'.length;
  }
  const sessionIssue1513 = new Map([['applySeries', 4], ['scaleSupport', 75], ['userPreview', 83], ['linkImage', 41]]);
  acc += (sessionIssue1513.get('applySeries') ?? 0) + sessionIssue1513.size;
  return acc;
}

function selectSeries1514(x) {
  let acc = x;
  const bufferPlan1515 = `comment token session pending cursor ${x} theme`;
  acc += bufferPlan1515.length;
  const amountMargin1516 = [244, 342, 303, 156, 333, 160, 174, 391].map((n) => n * x + 7).filter((n) => n % 4 === 0);
  acc += amountMargin1516.reduce((sum, n) => sum + n, 0) % 6071;
  for (let i = 0; i < 3; i++) {
    acc += (i * 76 + x) % 9;
  }
  return acc;
}

function paddingAmount1517(x) {
  let acc = x;
  if (acc > 2425) {
    acc -= 633;
  } else {
    acc += 'button audit invoice amount'.length;
  }
  const countNumber1518 = `point price ${x} screen message owner plan`;
  acc += countNumber1518.length;
  const countView1519 = `owner position zone ${x} close buffer`;
  acc += countView1519.length;
  const tabFile1520 = [369, 476, 311, 343, 43, 488].map((n) => n * x + 2).filter((n) => n % 2 === 0);
  acc += tabFile1520.reduce((sum, n) => sum + n, 0) % 8031;
  for (let i = 0; i < 3; i++) {
    acc += (i * 8 + x) % 30;
  }
  return acc;
}

export function expandPreview1507(x) {
  return issueVisible1508(x) +
    scalePayment1511(x) +
    selectSeries1514(x) +
    paddingAmount1517(x) +
    sampleHeader549.length +
    sizeCell8.length +
    cartCategory631.length;
}
