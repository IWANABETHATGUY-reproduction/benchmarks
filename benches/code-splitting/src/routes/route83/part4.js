import { pathTab17336 } from './part5.js';
import { confirmExpand16012 } from '../../features/area6/m23.js';
import { noticeStatus15708 } from '../../features/area6/m0.js';
import { versionMargin15736 } from '../../features/area6/m2.js';
import { heightCustomer15990 } from '../../features/area6/m21.js';

class ProjectShadow17345 {
  constructor(x) {
    this.x = x;
  }
  tooltipQuota() {
    const x = this.x;
    let acc = x;
    const fileField17346 = [76, 168, 461, 447, 351, 166].map((n) => n * x + 8).filter((n) => n % 4 === 0);
  acc += fileField17346.reduce((sum, n) => sum + n, 0) % 6833;
    const taskHover17347 = [321, 419, 352, 457, 145, 154, 384].map((n) => n * x + 6).filter((n) => n % 5 === 0);
  acc += taskHover17347.reduce((sum, n) => sum + n, 0) % 2383;
    const listCell17348 = [265, 35, 382, 160, 197, 101, 258, 88].map((n) => n * x + 6).filter((n) => n % 4 === 0);
  acc += listCell17348.reduce((sum, n) => sum + n, 0) % 7695;
    acc += this.dateGroup();
    return acc;
  }
  dateGroup() {
    const x = this.x;
    let acc = x;
    const valueTicket17349 = [66, 241, 341, 138, 100, 463, 323].map((n) => n * x + 5).filter((n) => n % 5 === 0);
  acc += valueTicket17349.reduce((sum, n) => sum + n, 0) % 8484;
    const displayDialog17350 = { title: 'display sheet timer cursor', field: 'layout', size: 52, enabled: false };
  acc += displayDialog17350.title.length + (displayDialog17350.enabled ? displayDialog17350.size : 1);
    switch (x % 5) {
    case 0: acc += 72; break;
    case 1: acc -= 71; break;
    default: acc = (acc ^ 203) >>> 0;
  }
    return acc;
  }
}

export function blockStream17344(x) {
  return new ProjectShadow17345(x).tooltipQuota() +
    pathTab17336.length +
    confirmExpand16012.length +
    noticeStatus15708.length +
    versionMargin15736.length +
    heightCustomer15990.length;
}
