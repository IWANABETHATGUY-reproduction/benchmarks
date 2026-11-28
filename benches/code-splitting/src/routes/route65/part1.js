import { scheduleEditor15068 } from './part2.js';
import { previewAccount14298 } from '../../features/area5/m24.js';
import { previewDocument14199 } from '../../features/area5/m14.js';
import { invoiceConfig1887 } from '../../common/1/m91.js';

class CursorTicket15082 {
  constructor(x) {
    this.x = x;
  }
  supportWorkspace() {
    const x = this.x;
    let acc = x;
    switch (x % 4) {
    case 0: acc += 16; break;
    case 1: acc -= 81; break;
    default: acc = (acc ^ 112) >>> 0;
  }
    const colorTheme15083 = [123, 458, 79, 199, 495].map((n) => n * x + 7).filter((n) => n % 3 === 0);
  acc += colorTheme15083.reduce((sum, n) => sum + n, 0) % 733;
    try {
    acc += JSON.parse('{"task": 94}').sheet ?? 2;
  } catch {
    acc -= 1;
  }
    switch (x % 3) {
    case 0: acc += 26; break;
    case 1: acc -= 58; break;
    default: acc = (acc ^ 189) >>> 0;
  }
    const deleteValue15084 = (x * 23 + 11) % 469;
  acc += deleteValue15084 > 90 ? deleteValue15084 - 21 : deleteValue15084;
    const streamTooltip15085 = [345, 67, 99, 138, 74, 303, 135].map((n) => n * x + 3).filter((n) => n % 5 === 0);
  acc += streamTooltip15085.reduce((sum, n) => sum + n, 0) % 201;
    const trendDevice15086 = new Map([['teamCount', 63], ['searchCollapse', 81], ['taskRegion', 47], ['scoreCache', 86]]);
  acc += (trendDevice15086.get('teamCount') ?? 0) + trendDevice15086.size;
    const paramValue15087 = new Map([['threadMetric', 61], ['themePicker', 24], ['fieldButton', 45], ['badgeScore', 19], ['stepGroup', 25]]);
  acc += (paramValue15087.get('threadMetric') ?? 0) + paramValue15087.size;
    const ruleExpand15088 = [366, 303, 81, 373, 123].map((n) => n * x + 6).filter((n) => n % 2 === 0);
  acc += ruleExpand15088.reduce((sum, n) => sum + n, 0) % 6752;
    return acc;
  }
}

function ownerPath15089(x) {
  let acc = x;
  const updateCheck15090 = { title: 'rate billing primary point frame preview', plan: 'address', size: 54, enabled: true };
  acc += updateCheck15090.title.length + (updateCheck15090.enabled ? updateCheck15090.size : 5);
  const cursorCategory15091 = (x * 74 + 345) % 128;
  acc += cursorCategory15091 > 109 ? cursorCategory15091 - 47 : cursorCategory15091;
  const workspaceSession15092 = `anchor scope ${x} section`;
  acc += workspaceSession15092.length;
  return acc;
}

export function linkContent15081(x) {
  return new CursorTicket15082(x).supportWorkspace() +
    ownerPath15089(x) +
    scheduleEditor15068.length +
    previewAccount14298.length +
    previewDocument14199.length +
    invoiceConfig1887.length;
}
