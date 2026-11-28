import { part5 } from './part5.js';
import { shared256 } from '../../shared2/shared256.js';
import { shared981 } from '../../shared9/shared981.js';
import { shared475 } from '../../shared4/shared475.js';
export function part4(x) { return part5(x) + shared256(x) + shared981(x) + shared475(x); }
