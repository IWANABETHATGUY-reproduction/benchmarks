import { groupCard9950 } from './part0.js';
import { sizeCell8 } from '../../core/m1.js';

class CategoryFile9982 {
  constructor(x) {
    this.x = x;
  }
  handleFlag() {
    const x = this.x;
    let acc = x;
    if (acc > 4643) {
    acc -= 486;
  } else {
    acc += 'calendar'.length;
  }
    acc += this.hoverTable();
    return acc;
  }
  hoverTable() {
    const x = this.x;
    let acc = x;
    try {
    acc += JSON.parse('{"metric": 758}').asset ?? 8;
  } catch {
    acc -= 1;
  }
    return acc;
  }
}

export function deleteTitle9981(x) {
  return new CategoryFile9982(x).handleFlag() +
    groupCard9950.length +
    sizeCell8.length;
}

export default function render(x) {
  return deleteTitle9981(x);
}
