import { expandFeature24 } from '../../core/m2.js';

function numberOrder5420(x) {
  let acc = x;
  if (acc > 1931) {
    acc -= 820;
  } else {
    acc += 'picker edge delta buffer'.length;
  }
  const dashboardSlot5421 = `limit scale title image token ${x} route check collapse audit`;
  acc += dashboardSlot5421.length;
  const routeEvent5422 = [480, 172, 305, 173, 13, 101].map((n) => n * x + 6).filter((n) => n % 3 === 0);
  acc += routeEvent5422.reduce((sum, n) => sum + n, 0) % 2007;
  for (let i = 0; i < 3; i++) {
    acc += (i * 43 + x) % 21;
  }
  return acc;
}

function selectCache5423(x) {
  let acc = x;
  for (let i = 0; i < 4; i++) {
    acc += (i * 38 + x) % 26;
  }
  const limitReview5424 = (x * 91 + 593) % 104;
  acc += limitReview5424 > 55 ? limitReview5424 - 29 : limitReview5424;
  return acc;
}

export function searchMedia5419(x) {
  return numberOrder5420(x) +
    selectCache5423(x) +
    expandFeature24.length;
}
