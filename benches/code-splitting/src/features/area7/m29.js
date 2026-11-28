import { paymentParent557 } from '../../core/m36.js';

function invoiceToggle18012(x) {
  let acc = x;
  const loaderSample18013 = new Map([['footerProject', 60], ['badgeEntry', 48]]);
  acc += (loaderSample18013.get('footerProject') ?? 0) + loaderSample18013.size;
  const imageFooter18014 = (x * 42 + 24) % 436;
  acc += imageFooter18014 > 137 ? imageFooter18014 - 1 : imageFooter18014;
  if (acc > 953) {
    acc -= 977;
  } else {
    acc += 'editor buffer context'.length;
  }
  if (acc > 1055) {
    acc -= 498;
  } else {
    acc += 'shift offset shadow member'.length;
  }
  if (acc > 1990) {
    acc -= 941;
  } else {
    acc += 'detail'.length;
  }
  return acc;
}

function optionBatch18015(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"row": 580}').owner ?? 1;
  } catch {
    acc -= 1;
  }
  const menuInput18016 = `share header page cluster ${x} contact`;
  acc += menuInput18016.length;
  const drawerPosition18017 = { title: 'cart option', loader: 'export', size: 39, enabled: true };
  acc += drawerPosition18017.title.length + (drawerPosition18017.enabled ? drawerPosition18017.size : 4);
  const dashboardMedia18018 = { title: 'invoice cart', width: 'upload', size: 45, enabled: false };
  acc += dashboardMedia18018.title.length + (dashboardMedia18018.enabled ? dashboardMedia18018.size : 4);
  return acc;
}

export function storeAmount18011(x) {
  return invoiceToggle18012(x) +
    optionBatch18015(x) +
    paymentParent557.length;
}
