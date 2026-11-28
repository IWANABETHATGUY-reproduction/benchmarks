import { part3 } from './part3.js';
import { shared123 } from '../../shared1/shared123.js';
import { shared437 } from '../../shared4/shared437.js';
import { shared435 } from '../../shared4/shared435.js';
export function part2(x) { return part3(x) + shared123(x) + shared437(x) + shared435(x); }
