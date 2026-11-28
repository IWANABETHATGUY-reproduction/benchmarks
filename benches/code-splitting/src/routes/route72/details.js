import { configItem15803 } from '../../features/area6/m9.js';

function roleCollapse16308(x) {
  let acc = x;
  const digestDevice16309 = [289, 165, 287].map((n) => n * x + 4).filter((n) => n % 2 === 0);
  acc += digestDevice16309.reduce((sum, n) => sum + n, 0) % 2619;
  switch (x % 5) {
    case 0: acc += 80; break;
    case 1: acc -= 90; break;
    default: acc = (acc ^ 149) >>> 0;
  }
  const anchorAddress16310 = [474, 432, 98, 66, 318, 442, 49].map((n) => n * x + 3).filter((n) => n % 4 === 0);
  acc += anchorAddress16310.reduce((sum, n) => sum + n, 0) % 9606;
  return acc;
}

export function accountOption16307(x) {
  return roleCollapse16308(x) +
    configItem15803.length;
}
