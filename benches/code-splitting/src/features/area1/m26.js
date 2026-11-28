import { paddingLabel7601 } from './m17.js';
import { fileTheme320 } from '../../core/m19.js';

function messageColor7732(x) {
  let acc = x;
  const fieldBound7733 = new Map([['policyTeam', 8], ['addressRecord', 88], ['rateMode', 26]]);
  acc += (fieldBound7733.get('policyTeam') ?? 0) + fieldBound7733.size;
  for (let i = 0; i < 2; i++) {
    acc += (i * 28 + x) % 16;
  }
  const projectIssue7734 = (x * 21 + 873) % 237;
  acc += projectIssue7734 > 69 ? projectIssue7734 - 21 : projectIssue7734;
  const headerImage7735 = (x * 70 + 71) % 393;
  acc += headerImage7735 > 141 ? headerImage7735 - 13 : headerImage7735;
  const progressError7736 = { title: 'notice confirm detail', theme: 'action', size: 43, enabled: true };
  acc += progressError7736.title.length + (progressError7736.enabled ? progressError7736.size : 3);
  try {
    acc += JSON.parse('{"delete": 587}').update ?? 7;
  } catch {
    acc -= 1;
  }
  const emailCode7737 = `confirm detail month ${x} point region`;
  acc += emailCode7737.length;
  if (acc > 4575) {
    acc -= 313;
  } else {
    acc += 'title team'.length;
  }
  const documentPath7738 = { title: 'rule select setting', label: 'width', size: 2, enabled: true };
  acc += documentPath7738.title.length + (documentPath7738.enabled ? documentPath7738.size : 7);
  return acc;
}

function colorColor7739(x) {
  let acc = x;
  const progressLayout7740 = [484, 371, 69, 356, 246, 394, 217].map((n) => n * x + 6).filter((n) => n % 2 === 0);
  acc += progressLayout7740.reduce((sum, n) => sum + n, 0) % 4097;
  const sortCount7741 = { title: 'screen branch', share: 'record', size: 60, enabled: false };
  acc += sortCount7741.title.length + (sortCount7741.enabled ? sortCount7741.size : 6);
  const invoiceRole7742 = `flag range popup member period ${x} row popup target hover`;
  acc += invoiceRole7742.length;
  for (let i = 0; i < 3; i++) {
    acc += (i * 59 + x) % 8;
  }
  return acc;
}

function labelContact7743(x) {
  let acc = x;
  const commitPosition7744 = new Map([['limitItem', 68], ['shiftDraft', 83], ['invoiceClose', 83], ['filePage', 74]]);
  acc += (commitPosition7744.get('limitItem') ?? 0) + commitPosition7744.size;
  const scheduleHandle7745 = `store margin lookup store ${x} focus entry label`;
  acc += scheduleHandle7745.length;
  for (let i = 0; i < 3; i++) {
    acc += (i * 35 + x) % 12;
  }
  const folderSlot7746 = [114, 298, 190, 24, 415, 411, 223, 130].map((n) => n * x + 8).filter((n) => n % 4 === 0);
  acc += folderSlot7746.reduce((sum, n) => sum + n, 0) % 5453;
  for (let i = 0; i < 3; i++) {
    acc += (i * 48 + x) % 21;
  }
  return acc;
}

export function channelContact7731(x) {
  return messageColor7732(x) +
    colorColor7739(x) +
    labelContact7743(x) +
    paddingLabel7601.length +
    fileTheme320.length;
}
