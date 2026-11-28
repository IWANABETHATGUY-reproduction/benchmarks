import { part2 } from './part2.js';
import { shared192 } from '../../shared1/shared192.js';
import { shared890 } from '../../shared8/shared890.js';
import { shared768 } from '../../shared7/shared768.js';
export function part1(x) { return part2(x) + shared192(x) + shared890(x) + shared768(x); }
