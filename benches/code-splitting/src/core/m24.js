import { debounce as loDebounce } from 'lodash-es';

function teamStatus406(x) {
  let acc = x;
  const memberScale407 = { title: 'progress hover height', cancel: 'focus', size: 41, enabled: false };
  acc += memberScale407.title.length + (memberScale407.enabled ? memberScale407.size : 3);
  switch (x % 5) {
    case 0: acc += 85; break;
    case 1: acc -= 26; break;
    default: acc = (acc ^ 247) >>> 0;
  }
  const auditProject408 = `collapse ${x} data zone`;
  acc += auditProject408.length;
  const calendarDelta409 = new Map([['routeLayout', 27], ['tabMetric', 71], ['viewUpdate', 88], ['confirmComment', 61], ['limitMenu', 24]]);
  acc += (calendarDelta409.get('routeLayout') ?? 0) + calendarDelta409.size;
  const handleScope410 = `track banner child ${x} target block offset digest count`;
  acc += handleScope410.length;
  try {
    acc += JSON.parse('{"comment": 751}').layout ?? 3;
  } catch {
    acc -= 1;
  }
  return acc;
}

export function clientSize405(x) {
  return teamStatus406(x) +
    loDebounce.length;
}
