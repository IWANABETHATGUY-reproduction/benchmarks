import { part2 } from './part2.js';
import { shared519 } from '../../shared5/shared519.js';
import { shared792 } from '../../shared7/shared792.js';
import { shared748 } from '../../shared7/shared748.js';
export function part1(x) { return part2(x) + shared519(x) + shared792(x) + shared748(x); }
