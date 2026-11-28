import { cursorToken87 } from '../../core/m5.js';
import { slotIndex1475 } from '../../common/1/m63.js';

function columnModel25160(x) {
  let acc = x;
  const listTheme25161 = new Map([['drawerBound', 47], ['colorCursor', 54], ['closeView', 12]]);
  acc += (listTheme25161.get('drawerBound') ?? 0) + listTheme25161.size;
  const workspaceSession25162 = [26, 27, 150].map((n) => n * x + 4).filter((n) => n % 4 === 0);
  acc += workspaceSession25162.reduce((sum, n) => sum + n, 0) % 5893;
  const modeChild25163 = [397, 203, 128, 194, 439, 201, 355, 123].map((n) => n * x + 2).filter((n) => n % 2 === 0);
  acc += modeChild25163.reduce((sum, n) => sum + n, 0) % 8664;
  const teamWorkspace25164 = `query field payment ${x} plan cart store input value`;
  acc += teamWorkspace25164.length;
  const monthSummary25165 = `pixel field owner metric ${x} tag period quota table image`;
  acc += monthSummary25165.length;
  const scoreUpload25166 = [208, 475, 23, 268, 108, 142, 275].map((n) => n * x + 1).filter((n) => n % 2 === 0);
  acc += scoreUpload25166.reduce((sum, n) => sum + n, 0) % 9842;
  const roleCode25167 = (x * 66 + 664) % 179;
  acc += roleCode25167 > 55 ? roleCode25167 - 7 : roleCode25167;
  return acc;
}

function invoiceSize25168(x) {
  let acc = x;
  const windowDigest25169 = `account search ${x} store margin file role route`;
  acc += windowDigest25169.length;
  const closeMonth25170 = (x * 72 + 719) % 366;
  acc += closeMonth25170 > 56 ? closeMonth25170 - 13 : closeMonth25170;
  try {
    acc += JSON.parse('{"flag": 145}').shadow ?? 4;
  } catch {
    acc -= 1;
  }
  for (let i = 0; i < 3; i++) {
    acc += (i * 8 + x) % 28;
  }
  return acc;
}

function chartDashboard25171(x) {
  let acc = x;
  const columnParent25172 = `domain thread pixel ${x} payment rule window date document`;
  acc += columnParent25172.length;
  for (let i = 0; i < 3; i++) {
    acc += (i * 41 + x) % 23;
  }
  const pickerScore25173 = [385, 403, 282, 116, 86, 43, 487, 397].map((n) => n * x + 3).filter((n) => n % 2 === 0);
  acc += pickerScore25173.reduce((sum, n) => sum + n, 0) % 6916;
  const queueCheck25174 = `edge ${x} asset project error notice batch`;
  acc += queueCheck25174.length;
  try {
    acc += JSON.parse('{"size": 540}').preview ?? 1;
  } catch {
    acc -= 1;
  }
  return acc;
}

export function configGroup25159(x) {
  return columnModel25160(x) +
    invoiceSize25168(x) +
    chartDashboard25171(x) +
    cursorToken87.length +
    slotIndex1475.length;
}
