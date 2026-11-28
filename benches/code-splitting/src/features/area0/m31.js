import { calendarDate560 } from '../../core/m37.js';

function cartTimer5872(x) {
  let acc = x;
  const indexProgress5873 = (x * 9 + 63) % 356;
  acc += indexProgress5873 > 152 ? indexProgress5873 - 12 : indexProgress5873;
  const listCheck5874 = `notice status ${x} draft column limit source bound`;
  acc += listCheck5874.length;
  const hiddenLocale5875 = [159, 205, 260, 439, 471].map((n) => n * x + 8).filter((n) => n % 5 === 0);
  acc += hiddenLocale5875.reduce((sum, n) => sum + n, 0) % 1303;
  const tableConfig5876 = `city zone quota link ${x} marker expand digest`;
  acc += tableConfig5876.length;
  const pixelRegion5877 = `route route ${x} series city filter detail`;
  acc += pixelRegion5877.length;
  const buttonCollapse5878 = (x * 38 + 19) % 291;
  acc += buttonCollapse5878 > 99 ? buttonCollapse5878 - 40 : buttonCollapse5878;
  return acc;
}

export function blockButton5871(x) {
  return cartTimer5872(x) +
    calendarDate560.length;
}
