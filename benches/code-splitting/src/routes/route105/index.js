import { summaryOffset21041 } from './part0.js';
import { issueSheet520 } from '../../core/m33.js';

function scheduleDashboard21054(x) {
  let acc = x;
  const linkRange21055 = `source delete ${x} scope digest`;
  acc += linkRange21055.length;
  const tabMedia21056 = [433, 270, 157].map((n) => n * x + 6).filter((n) => n % 2 === 0);
  acc += tabMedia21056.reduce((sum, n) => sum + n, 0) % 218;
  try {
    acc += JSON.parse('{"version": 564}').target ?? 3;
  } catch {
    acc -= 1;
  }
  if (acc > 1638) {
    acc -= 68;
  } else {
    acc += 'block step link'.length;
  }
  const shareBranch21057 = [19, 134, 419, 389].map((n) => n * x + 3).filter((n) => n % 2 === 0);
  acc += shareBranch21057.reduce((sum, n) => sum + n, 0) % 8184;
  return acc;
}

export function recordLoader21053(x) {
  return scheduleDashboard21054(x) +
    summaryOffset21041.length +
    issueSheet520.length;
}

export default function render(x) {
  return recordLoader21053(x);
}
