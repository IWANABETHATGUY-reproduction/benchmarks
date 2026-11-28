import { part5 } from './part5.js';
import { shared192 } from '../../shared1/shared192.js';
import { shared701 } from '../../shared7/shared701.js';
import { shared768 } from '../../shared7/shared768.js';
export function part4(x) { return part5(x) + shared192(x) + shared701(x) + shared768(x); }
