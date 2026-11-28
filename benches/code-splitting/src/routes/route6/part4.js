import { userMonth6822 } from './part5.js';
import { storeBound5632 } from '../../features/area0/m17.js';
import { featureHistory5386 } from '../../features/area0/m0.js';
import { totalUpload640 } from '../../common/0/m1.js';

function sessionNotice6832(x) {
  let acc = x;
  if (acc > 3997) {
    acc -= 853;
  } else {
    acc += 'asset role detail tag'.length;
  }
  const sessionProgress6833 = (x * 14 + 487) % 455;
  acc += sessionProgress6833 > 189 ? sessionProgress6833 - 15 : sessionProgress6833;
  try {
    acc += JSON.parse('{"issue": 117}').device ?? 2;
  } catch {
    acc -= 1;
  }
  const tokenDisplay6834 = [189, 334, 296, 128, 266, 237].map((n) => n * x + 2).filter((n) => n % 2 === 0);
  acc += tokenDisplay6834.reduce((sum, n) => sum + n, 0) % 2238;
  const colorOrder6835 = (x * 50 + 411) % 437;
  acc += colorOrder6835 > 100 ? colorOrder6835 - 26 : colorOrder6835;
  const streamTheme6836 = `collapse screen ${x} column locale tag`;
  acc += streamTheme6836.length;
  try {
    acc += JSON.parse('{"balance": 727}').footer ?? 9;
  } catch {
    acc -= 1;
  }
  const windowTemplate6837 = (x * 68 + 598) % 233;
  acc += windowTemplate6837 > 191 ? windowTemplate6837 - 22 : windowTemplate6837;
  const shiftStyle6838 = `price display draft ${x} input window export payment`;
  acc += shiftStyle6838.length;
  return acc;
}

function pendingCount6839(x) {
  let acc = x;
  const dateHidden6840 = [218, 345, 428, 306].map((n) => n * x + 6).filter((n) => n % 3 === 0);
  acc += dateHidden6840.reduce((sum, n) => sum + n, 0) % 8088;
  const previewProfile6841 = new Map([['spanDetail', 53], ['errorCursor', 69]]);
  acc += (previewProfile6841.get('spanDetail') ?? 0) + previewProfile6841.size;
  const pendingPath6842 = [178, 133, 293, 116, 90, 361].map((n) => n * x + 9).filter((n) => n % 5 === 0);
  acc += pendingPath6842.reduce((sum, n) => sum + n, 0) % 3374;
  return acc;
}

export function pickerEditor6831(x) {
  return sessionNotice6832(x) +
    pendingCount6839(x) +
    userMonth6822.length +
    storeBound5632.length +
    featureHistory5386.length +
    totalUpload640.length;
}
