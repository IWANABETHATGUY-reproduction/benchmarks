import { part3 } from './part3.js';
import { shared256 } from '../../shared2/shared256.js';
import { shared247 } from '../../shared2/shared247.js';
import { shared664 } from '../../shared6/shared664.js';
export function part2(x) { return part3(x) + shared256(x) + shared247(x) + shared664(x); }
