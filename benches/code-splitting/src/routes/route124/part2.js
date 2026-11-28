import { part3 } from './part3.js';
import { shared625 } from '../../shared6/shared625.js';
import { shared400 } from '../../shared4/shared400.js';
import { shared220 } from '../../shared2/shared220.js';
export function part2(x) { return part3(x) + shared625(x) + shared400(x) + shared220(x); }
