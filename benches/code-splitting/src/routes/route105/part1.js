import { part2 } from './part2.js';
import { shared625 } from '../../shared6/shared625.js';
import { shared545 } from '../../shared5/shared545.js';
import { shared441 } from '../../shared4/shared441.js';
export function part1(x) { return part2(x) + shared625(x) + shared545(x) + shared441(x); }
