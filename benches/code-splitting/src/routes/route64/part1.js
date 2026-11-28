import { filterSearch15017 } from './part2.js';
import { toggleStep14000 } from '../../features/area5/m0.js';
import { calendarOffset14066 } from '../../features/area5/m5.js';
import { domainCustomer819 } from '../../common/0/m15.js';

function branchBuffer15042(x) {
  let acc = x;
  if (acc > 2954) {
    acc -= 438;
  } else {
    acc += 'record'.length;
  }
  if (acc > 1508) {
    acc -= 569;
  } else {
    acc += 'scale summary handle pixel'.length;
  }
  try {
    acc += JSON.parse('{"item": 139}').cursor ?? 5;
  } catch {
    acc -= 1;
  }
  for (let i = 0; i < 3; i++) {
    acc += (i * 74 + x) % 7;
  }
  return acc;
}

export function configTheme15041(x) {
  return branchBuffer15042(x) +
    filterSearch15017.length +
    toggleStep14000.length +
    calendarOffset14066.length +
    domainCustomer819.length;
}
