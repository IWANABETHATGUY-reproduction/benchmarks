import { part5 } from './part5.js';
import { shared128 } from '../../shared1/shared128.js';
import { shared114 } from '../../shared1/shared114.js';
import { shared77 } from '../../shared0/shared77.js';
export function part4(x) { return part5(x) + shared128(x) + shared114(x) + shared77(x); }
