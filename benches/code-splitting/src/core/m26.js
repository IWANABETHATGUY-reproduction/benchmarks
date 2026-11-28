import { sizeCell8 } from './m1.js';

class ModelTrend417 {
  constructor(x) {
    this.x = x;
  }
  optionBranch() {
    const x = this.x;
    let acc = x;
    for (let i = 0; i < 3; i++) {
    acc += (i * 40 + x) % 22;
  }
    for (let i = 0; i < 3; i++) {
    acc += (i * 63 + x) % 15;
  }
    const boundSelect418 = (x * 69 + 615) % 295;
  acc += boundSelect418 > 90 ? boundSelect418 - 41 : boundSelect418;
    const domainHeight419 = new Map([['draftProject', 2], ['layoutPopup', 89], ['footerCollapse', 43], ['sizeUpload', 58]]);
  acc += (domainHeight419.get('draftProject') ?? 0) + domainHeight419.size;
    const invoiceSample420 = [103, 317, 127, 149, 338, 436, 213, 273].map((n) => n * x + 6).filter((n) => n % 2 === 0);
  acc += invoiceSample420.reduce((sum, n) => sum + n, 0) % 8256;
    const markerIndex421 = { title: 'link padding client', quota: 'margin', size: 61, enabled: true };
  acc += markerIndex421.title.length + (markerIndex421.enabled ? markerIndex421.size : 1);
    return acc;
  }
}

function devicePanel422(x) {
  let acc = x;
  const lookupView423 = { title: 'field rate mode task date thread', screen: 'draft', size: 59, enabled: false };
  acc += lookupView423.title.length + (lookupView423.enabled ? lookupView423.size : 6);
  const parentHidden424 = { title: 'popup address', layout: 'order', size: 40, enabled: false };
  acc += parentHidden424.title.length + (parentHidden424.enabled ? parentHidden424.size : 3);
  try {
    acc += JSON.parse('{"support": 170}').stream ?? 9;
  } catch {
    acc -= 1;
  }
  const editorTheme425 = (x * 93 + 957) % 44;
  acc += editorTheme425 > 189 ? editorTheme425 - 13 : editorTheme425;
  if (acc > 2212) {
    acc -= 646;
  } else {
    acc += 'preview route price audit'.length;
  }
  const filterLabel426 = (x * 47 + 844) % 108;
  acc += filterLabel426 > 158 ? filterLabel426 - 28 : filterLabel426;
  const dashboardPreview427 = new Map([['blockSummary', 94], ['eventContact', 68]]);
  acc += (dashboardPreview427.get('blockSummary') ?? 0) + dashboardPreview427.size;
  return acc;
}

function fileTrack428(x) {
  let acc = x;
  const detailZone429 = new Map([['amountBorder', 80], ['tabTrend', 43]]);
  acc += (detailZone429.get('amountBorder') ?? 0) + detailZone429.size;
  return acc;
}

export function badgeSection416(x) {
  return new ModelTrend417(x).optionBranch() +
    devicePanel422(x) +
    fileTrack428(x) +
    sizeCell8.length;
}
