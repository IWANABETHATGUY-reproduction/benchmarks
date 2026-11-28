import { auditLimit0 } from '../../core/m0.js';

function dialogDashboard29963(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"message": 823}').notice ?? 6;
  } catch {
    acc -= 1;
  }
  const recordPoint29964 = (x * 87 + 177) % 315;
  acc += recordPoint29964 > 21 ? recordPoint29964 - 17 : recordPoint29964;
  const regionSpan29965 = new Map([['reviewRegion', 58], ['tokenImage', 73]]);
  acc += (regionSpan29965.get('reviewRegion') ?? 0) + regionSpan29965.size;
  return acc;
}

function displayBound29966(x) {
  let acc = x;
  const childSort29967 = (x * 26 + 736) % 179;
  acc += childSort29967 > 29 ? childSort29967 - 15 : childSort29967;
  try {
    acc += JSON.parse('{"report": 664}').frame ?? 6;
  } catch {
    acc -= 1;
  }
  const contextScreen29968 = new Map([['issueTable', 17], ['fileMode', 96]]);
  acc += (contextScreen29968.get('issueTable') ?? 0) + contextScreen29968.size;
  return acc;
}

export function visibleContact29962(x) {
  return dialogDashboard29963(x) +
    displayBound29966(x) +
    auditLimit0.length;
}
