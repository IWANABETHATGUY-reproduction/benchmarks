import { part5 } from './part5.js';
import { shared256 } from '../../shared2/shared256.js';
import { shared380 } from '../../shared3/shared380.js';
import { shared129 } from '../../shared1/shared129.js';
export function part4(x) { return part5(x) + shared256(x) + shared380(x) + shared129(x); }
