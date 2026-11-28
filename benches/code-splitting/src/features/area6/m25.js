import { startOfWeek as dfStartOfWeek, format as dfFormat, addDays as dfAddDays } from 'date-fns';
import { pageSelect15850 } from './m13.js';
import { noticeStatus15708 } from './m0.js';
import { sizeCell8 } from '../../core/m1.js';

function summaryCategory16021(x) {
  let acc = x;
  const styleScope16022 = { title: 'chart edge close stream', frame: 'anchor', size: 51, enabled: true };
  acc += styleScope16022.title.length + (styleScope16022.enabled ? styleScope16022.size : 3);
  const updateMonth16023 = [457, 474, 272, 461].map((n) => n * x + 4).filter((n) => n % 2 === 0);
  acc += updateMonth16023.reduce((sum, n) => sum + n, 0) % 8441;
  const settingUpdate16024 = [133, 482, 140].map((n) => n * x + 5).filter((n) => n % 5 === 0);
  acc += settingUpdate16024.reduce((sum, n) => sum + n, 0) % 5138;
  return acc;
}

export function themeApply16020(x) {
  return summaryCategory16021(x) +
    dfStartOfWeek.length +
    dfFormat.length +
    dfAddDays.length +
    pageSelect15850.length +
    noticeStatus15708.length +
    sizeCell8.length;
}
