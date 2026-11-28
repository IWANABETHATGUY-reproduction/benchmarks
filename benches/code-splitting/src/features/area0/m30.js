import { auditLimit0 } from '../../core/m0.js';

function linkTemplate5863(x) {
  let acc = x;
  const streamSummary5864 = [374, 388, 73, 175].map((n) => n * x + 1).filter((n) => n % 3 === 0);
  acc += streamSummary5864.reduce((sum, n) => sum + n, 0) % 5076;
  const shiftCell5865 = { title: 'date error', price: 'model', size: 29, enabled: false };
  acc += shiftCell5865.title.length + (shiftCell5865.enabled ? shiftCell5865.size : 7);
  const fieldEntry5866 = { title: 'quota channel', workspace: 'cluster', size: 18, enabled: true };
  acc += fieldEntry5866.title.length + (fieldEntry5866.enabled ? fieldEntry5866.size : 3);
  const tooltipPeriod5867 = { title: 'commit tab', input: 'count', size: 10, enabled: false };
  acc += tooltipPeriod5867.title.length + (tooltipPeriod5867.enabled ? tooltipPeriod5867.size : 3);
  for (let i = 0; i < 4; i++) {
    acc += (i * 36 + x) % 14;
  }
  return acc;
}

function commitDashboard5868(x) {
  let acc = x;
  const errorParam5869 = (x * 41 + 840) % 183;
  acc += errorParam5869 > 168 ? errorParam5869 - 43 : errorParam5869;
  const sortMetric5870 = [454, 205, 105, 434].map((n) => n * x + 3).filter((n) => n % 2 === 0);
  acc += sortMetric5870.reduce((sum, n) => sum + n, 0) % 542;
  return acc;
}

export function limitSort5862(x) {
  return linkTemplate5863(x) +
    commitDashboard5868(x) +
    auditLimit0.length;
}
