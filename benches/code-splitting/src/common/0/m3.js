import { deviceAction238 } from '../../core/m14.js';

function roleBilling654(x) {
  let acc = x;
  const codePrice655 = `tab sheet ${x} delete file track token billing`;
  acc += codePrice655.length;
  const calendarSize656 = new Map([['flagUpload', 42], ['collapseWindow', 76], ['badgeParent', 65], ['drawerLink', 32]]);
  acc += (calendarSize656.get('flagUpload') ?? 0) + calendarSize656.size;
  const shareModel657 = [402, 242, 185, 225, 41, 42].map((n) => n * x + 9).filter((n) => n % 5 === 0);
  acc += shareModel657.reduce((sum, n) => sum + n, 0) % 759;
  if (acc > 308) {
    acc -= 444;
  } else {
    acc += 'track task'.length;
  }
  for (let i = 0; i < 3; i++) {
    acc += (i * 43 + x) % 15;
  }
  return acc;
}

export function buttonUpdate653(x) {
  return roleBilling654(x) +
    deviceAction238.length;
}
