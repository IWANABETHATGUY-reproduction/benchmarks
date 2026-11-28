import { part4 } from './part4.js';
import { shared256 } from '../../shared2/shared256.js';
import { shared111 } from '../../shared1/shared111.js';
import { shared530 } from '../../shared5/shared530.js';
export function part3(x) { return part4(x) + shared256(x) + shared111(x) + shared530(x); }
