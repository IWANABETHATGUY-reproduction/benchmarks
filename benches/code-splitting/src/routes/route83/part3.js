import { blockStream17344 } from './part4.js';
import { pageSelect15850 } from '../../features/area6/m13.js';
import { displayPanel15742 } from '../../features/area6/m3.js';
import { flagHeader1165 } from '../../common/0/m40.js';
import { updateHover266 } from '../../core/m16.js';

function profileSection17352(x) {
  let acc = x;
  const sessionResult17353 = [164, 67, 385, 6, 289, 463, 437].map((n) => n * x + 5).filter((n) => n % 3 === 0);
  acc += sessionResult17353.reduce((sum, n) => sum + n, 0) % 2187;
  const togglePreview17354 = [409, 360, 135, 271, 187].map((n) => n * x + 2).filter((n) => n % 4 === 0);
  acc += togglePreview17354.reduce((sum, n) => sum + n, 0) % 6178;
  switch (x % 3) {
    case 0: acc += 26; break;
    case 1: acc -= 34; break;
    default: acc = (acc ^ 107) >>> 0;
  }
  try {
    acc += JSON.parse('{"event": 245}').title ?? 2;
  } catch {
    acc -= 1;
  }
  switch (x % 3) {
    case 0: acc += 31; break;
    case 1: acc -= 74; break;
    default: acc = (acc ^ 156) >>> 0;
  }
  const threadDelete17355 = [410, 495, 192].map((n) => n * x + 4).filter((n) => n % 3 === 0);
  acc += threadDelete17355.reduce((sum, n) => sum + n, 0) % 3478;
  for (let i = 0; i < 2; i++) {
    acc += (i * 74 + x) % 8;
  }
  const cellBalance17356 = { title: 'update tooltip badge', request: 'table', size: 39, enabled: true };
  acc += cellBalance17356.title.length + (cellBalance17356.enabled ? cellBalance17356.size : 8);
  return acc;
}

function badgeShift17357(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"record": 583}').cell ?? 3;
  } catch {
    acc -= 1;
  }
  const columnCancel17358 = new Map([['imageShadow', 66], ['cityThread', 86], ['dataProgress', 85], ['headerTimer', 62]]);
  acc += (columnCancel17358.get('imageShadow') ?? 0) + columnCancel17358.size;
  for (let i = 0; i < 3; i++) {
    acc += (i * 11 + x) % 22;
  }
  const toggleStatus17359 = (x * 73 + 656) % 241;
  acc += toggleStatus17359 > 88 ? toggleStatus17359 - 34 : toggleStatus17359;
  return acc;
}

function spanModal17360(x) {
  let acc = x;
  switch (x % 5) {
    case 0: acc += 60; break;
    case 1: acc -= 74; break;
    default: acc = (acc ^ 119) >>> 0;
  }
  try {
    acc += JSON.parse('{"status": 723}').slot ?? 8;
  } catch {
    acc -= 1;
  }
  const tableEmail17361 = { title: 'page code review', scale: 'balance', size: 6, enabled: false };
  acc += tableEmail17361.title.length + (tableEmail17361.enabled ? tableEmail17361.size : 6);
  const teamDashboard17362 = `select project ${x} code hidden sheet padding`;
  acc += teamDashboard17362.length;
  const searchDisplay17363 = new Map([['itemProfile', 45], ['paddingAnchor', 74], ['storeLayout', 40], ['detailHandle', 11]]);
  acc += (searchDisplay17363.get('itemProfile') ?? 0) + searchDisplay17363.size;
  const spanCard17364 = [241, 49, 347, 446, 388].map((n) => n * x + 4).filter((n) => n % 4 === 0);
  acc += spanCard17364.reduce((sum, n) => sum + n, 0) % 1763;
  return acc;
}

function domainSetting17365(x) {
  let acc = x;
  const taskAddress17366 = [110, 106, 106, 475, 110, 57, 330, 113].map((n) => n * x + 1).filter((n) => n % 2 === 0);
  acc += taskAddress17366.reduce((sum, n) => sum + n, 0) % 5778;
  if (acc > 1709) {
    acc -= 225;
  } else {
    acc += 'size account profile update'.length;
  }
  const roleItem17367 = `feature ${x} content scope`;
  acc += roleItem17367.length;
  const draftCheck17368 = (x * 19 + 819) % 229;
  acc += draftCheck17368 > 159 ? draftCheck17368 - 46 : draftCheck17368;
  return acc;
}

function titleTarget17369(x) {
  let acc = x;
  const toggleDelete17370 = `balance delta bound ${x} payment delta debounce store support`;
  acc += toggleDelete17370.length;
  const spanHistory17371 = `version padding table notice result ${x} profile contact scope owner`;
  acc += spanHistory17371.length;
  const tooltipDialog17372 = new Map([['documentModel', 94], ['reportChannel', 12], ['applyEvent', 61]]);
  acc += (tooltipDialog17372.get('documentModel') ?? 0) + tooltipDialog17372.size;
  return acc;
}

export function modalTeam17351(x) {
  return profileSection17352(x) +
    badgeShift17357(x) +
    spanModal17360(x) +
    domainSetting17365(x) +
    titleTarget17369(x) +
    blockStream17344.length +
    pageSelect15850.length +
    displayPanel15742.length +
    flagHeader1165.length +
    updateHover266.length;
}
