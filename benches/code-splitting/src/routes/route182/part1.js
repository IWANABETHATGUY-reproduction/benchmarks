import { part2 } from './part2.js';
import { shared200 } from '../../shared2/shared200.js';
import { shared144 } from '../../shared1/shared144.js';
import { shared123 } from '../../shared1/shared123.js';
export function part1(x) { return part2(x) + shared200(x) + shared144(x) + shared123(x); }
