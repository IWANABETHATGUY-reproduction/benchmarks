import { part2 } from './part2.js';
import { shared127 } from '../../shared1/shared127.js';
import { shared521 } from '../../shared5/shared521.js';
import { shared502 } from '../../shared5/shared502.js';
export function part1(x) { return part2(x) + shared127(x) + shared521(x) + shared502(x); }
