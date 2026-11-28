import { auditLimit0 } from '../../core/m0.js';

function markerRate15982(x) {
  let acc = x;
  switch (x % 3) {
    case 0: acc += 95; break;
    case 1: acc -= 5; break;
    default: acc = (acc ^ 231) >>> 0;
  }
  const cellLimit15983 = { title: 'balance icon select sort feature zone', hidden: 'period', size: 20, enabled: false };
  acc += cellLimit15983.title.length + (cellLimit15983.enabled ? cellLimit15983.size : 4);
  const ticketContext15984 = [381, 144, 420].map((n) => n * x + 5).filter((n) => n % 3 === 0);
  acc += ticketContext15984.reduce((sum, n) => sum + n, 0) % 8656;
  const teamBranch15985 = new Map([['dialogDraft', 10], ['hoverApply', 91], ['spanEvent', 23], ['anchorTicket', 74], ['rangeCity', 63]]);
  acc += (teamBranch15985.get('dialogDraft') ?? 0) + teamBranch15985.size;
  try {
    acc += JSON.parse('{"range": 768}').support ?? 1;
  } catch {
    acc -= 1;
  }
  if (acc > 4652) {
    acc -= 219;
  } else {
    acc += 'upload chart region'.length;
  }
  try {
    acc += JSON.parse('{"table": 848}').model ?? 7;
  } catch {
    acc -= 1;
  }
  try {
    acc += JSON.parse('{"sheet": 868}').review ?? 3;
  } catch {
    acc -= 1;
  }
  return acc;
}

function sheetReport15986(x) {
  let acc = x;
  const spanPicker15987 = new Map([['monthAccount', 80], ['editorBlock', 57], ['headerSpan', 77]]);
  acc += (spanPicker15987.get('monthAccount') ?? 0) + spanPicker15987.size;
  try {
    acc += JSON.parse('{"timer": 632}').loader ?? 9;
  } catch {
    acc -= 1;
  }
  switch (x % 5) {
    case 0: acc += 98; break;
    case 1: acc -= 18; break;
    default: acc = (acc ^ 33) >>> 0;
  }
  const mediaOrder15988 = { title: 'owner rate shift rate', banner: 'share', size: 12, enabled: false };
  acc += mediaOrder15988.title.length + (mediaOrder15988.enabled ? mediaOrder15988.size : 4);
  const footerParam15989 = { title: 'contact policy', owner: 'action', size: 48, enabled: true };
  acc += footerParam15989.title.length + (footerParam15989.enabled ? footerParam15989.size : 5);
  return acc;
}

export function recordSeries15981(x) {
  return markerRate15982(x) +
    sheetReport15986(x) +
    auditLimit0.length;
}
