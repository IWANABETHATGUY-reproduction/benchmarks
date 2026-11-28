import { countComment139 } from '../../core/m9.js';

function calendarTag7979(x) {
  let acc = x;
  const totalEntry7980 = (x * 75 + 644) % 195;
  acc += totalEntry7980 > 175 ? totalEntry7980 - 9 : totalEntry7980;
  switch (x % 3) {
    case 0: acc += 60; break;
    case 1: acc -= 9; break;
    default: acc = (acc ^ 107) >>> 0;
  }
  try {
    acc += JSON.parse('{"quota": 502}').folder ?? 1;
  } catch {
    acc -= 1;
  }
  const filterVersion7981 = `trend month range ${x} domain audit buffer visible`;
  acc += filterVersion7981.length;
  const workspaceRange7982 = new Map([['bannerSelect', 49], ['labelComment', 81], ['versionMessage', 31], ['styleTrack', 70]]);
  acc += (workspaceRange7982.get('bannerSelect') ?? 0) + workspaceRange7982.size;
  if (acc > 1745) {
    acc -= 412;
  } else {
    acc += 'dialog lookup history code'.length;
  }
  return acc;
}

function rangeSchedule7983(x) {
  let acc = x;
  switch (x % 4) {
    case 0: acc += 44; break;
    case 1: acc -= 56; break;
    default: acc = (acc ^ 84) >>> 0;
  }
  const stepParent7984 = { title: 'limit team', document: 'bound', size: 12, enabled: true };
  acc += stepParent7984.title.length + (stepParent7984.enabled ? stepParent7984.size : 6);
  const teamConfig7985 = [294, 107, 486, 356, 243, 344].map((n) => n * x + 6).filter((n) => n % 2 === 0);
  acc += teamConfig7985.reduce((sum, n) => sum + n, 0) % 6827;
  const hoverTrend7986 = `query pending scope row hidden ${x} number workspace digest store member`;
  acc += hoverTrend7986.length;
  return acc;
}

export function amountSection7978(x) {
  return calendarTag7979(x) +
    rangeSchedule7983(x) +
    countComment139.length;
}
