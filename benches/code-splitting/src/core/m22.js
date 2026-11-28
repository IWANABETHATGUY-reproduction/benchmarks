class LayoutDocument389 {
  constructor(x) {
    this.x = x;
  }
  featureValue() {
    const x = this.x;
    let acc = x;
    switch (x % 5) {
    case 0: acc += 94; break;
    case 1: acc -= 28; break;
    default: acc = (acc ^ 174) >>> 0;
  }
    const windowPending390 = `range height route ${x} hidden rate`;
  acc += windowPending390.length;
    const progressBorder391 = { title: 'dialog popup', amount: 'caption', size: 26, enabled: true };
  acc += progressBorder391.title.length + (progressBorder391.enabled ? progressBorder391.size : 1);
    acc += this.streamToken();
    acc += this.accountAudit();
    return acc;
  }
  streamToken() {
    const x = this.x;
    let acc = x;
    for (let i = 0; i < 4; i++) {
    acc += (i * 47 + x) % 31;
  }
    const ticketTemplate392 = (x * 70 + 795) % 413;
  acc += ticketTemplate392 > 19 ? ticketTemplate392 - 32 : ticketTemplate392;
    if (acc > 684) {
    acc -= 318;
  } else {
    acc += 'editor sort tag rule'.length;
  }
    return acc;
  }
  accountAudit() {
    const x = this.x;
    let acc = x;
    if (acc > 629) {
    acc -= 405;
  } else {
    acc += 'email period'.length;
  }
    for (let i = 0; i < 3; i++) {
    acc += (i * 65 + x) % 9;
  }
    const modeInput393 = (x * 50 + 440) % 329;
  acc += modeInput393 > 125 ? modeInput393 - 16 : modeInput393;
    return acc;
  }
}

function marginRow394(x) {
  let acc = x;
  for (let i = 0; i < 2; i++) {
    acc += (i * 33 + x) % 26;
  }
  return acc;
}

export function focusTrack388(x) {
  return new LayoutDocument389(x).featureValue() +
    marginRow394(x);
}
