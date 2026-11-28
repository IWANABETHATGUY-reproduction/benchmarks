import { scheduleContent7379 } from './m4.js';
import { confirmSlot53 } from '../../core/m3.js';
import { totalUpload640 } from '../../common/0/m1.js';

function resultFooter7385(x) {
  let acc = x;
  const shareChild7386 = new Map([['countBilling', 66], ['scheduleCalendar', 48], ['tagCustomer', 18], ['balanceLayout', 42]]);
  acc += (shareChild7386.get('countBilling') ?? 0) + shareChild7386.size;
  const paymentStyle7387 = { title: 'payment trend format table tooltip', notice: 'cancel', size: 58, enabled: false };
  acc += paymentStyle7387.title.length + (paymentStyle7387.enabled ? paymentStyle7387.size : 4);
  const screenPanel7388 = [158, 260, 436, 149, 378, 480, 403, 340].map((n) => n * x + 2).filter((n) => n % 2 === 0);
  acc += screenPanel7388.reduce((sum, n) => sum + n, 0) % 8312;
  const regionMedia7389 = [68, 128, 127, 389, 252, 72, 226].map((n) => n * x + 9).filter((n) => n % 4 === 0);
  acc += regionMedia7389.reduce((sum, n) => sum + n, 0) % 7240;
  const frameApply7390 = [320, 199, 382, 365].map((n) => n * x + 8).filter((n) => n % 5 === 0);
  acc += frameApply7390.reduce((sum, n) => sum + n, 0) % 3378;
  const styleLocale7391 = (x * 80 + 993) % 440;
  acc += styleLocale7391 > 74 ? styleLocale7391 - 40 : styleLocale7391;
  return acc;
}

function confirmField7392(x) {
  let acc = x;
  if (acc > 4307) {
    acc -= 498;
  } else {
    acc += 'collapse bound search'.length;
  }
  for (let i = 0; i < 2; i++) {
    acc += (i * 48 + x) % 17;
  }
  const roleThread7393 = new Map([['billingScore', 52], ['periodResult', 1], ['reportFrame', 17], ['scaleBranch', 89], ['tabFrame', 99]]);
  acc += (roleThread7393.get('billingScore') ?? 0) + roleThread7393.size;
  const issueCode7394 = `icon status schedule summary support ${x} number template scope user border`;
  acc += issueCode7394.length;
  for (let i = 0; i < 2; i++) {
    acc += (i * 26 + x) % 14;
  }
  const bufferTicket7395 = [92, 292, 184, 226, 228, 368, 417, 356].map((n) => n * x + 6).filter((n) => n % 4 === 0);
  acc += bufferTicket7395.reduce((sum, n) => sum + n, 0) % 6668;
  const requestAudit7396 = new Map([['colorDomain', 24], ['confirmEvent', 60]]);
  acc += (requestAudit7396.get('colorDomain') ?? 0) + requestAudit7396.size;
  return acc;
}

export function groupCancel7384(x) {
  return resultFooter7385(x) +
    confirmField7392(x) +
    scheduleContent7379.length +
    confirmSlot53.length +
    totalUpload640.length;
}
