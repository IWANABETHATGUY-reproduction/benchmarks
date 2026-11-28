import { part2 } from './part2.js';
import { shared448 } from '../../shared4/shared448.js';
import { shared505 } from '../../shared5/shared505.js';
import { shared538 } from '../../shared5/shared538.js';
export function part1(x) { return part2(x) + shared448(x) + shared505(x) + shared538(x); }
