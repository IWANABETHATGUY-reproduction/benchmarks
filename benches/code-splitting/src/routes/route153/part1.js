import { part2 } from './part2.js';
import { shared100 } from '../../shared1/shared100.js';
import { shared389 } from '../../shared3/shared389.js';
import { shared484 } from '../../shared4/shared484.js';
export function part1(x) { return part2(x) + shared100(x) + shared389(x) + shared484(x); }
