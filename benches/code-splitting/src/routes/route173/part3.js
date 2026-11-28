import { routeMessage31010 } from './part4.js';
import { dialogTooltip29882 } from '../../features/area14/m0.js';
import { debounceThread29931 } from '../../features/area14/m4.js';
import { requestEvent30057 } from '../../features/area14/m13.js';
import { queryTarget29973 } from '../../features/area14/m8.js';
import { modalList805 } from '../../common/0/m14.js';

function cardFeature31028(x) {
  let acc = x;
  for (let i = 0; i < 2; i++) {
    acc += (i * 24 + x) % 8;
  }
  const contentBuffer31029 = { title: 'summary plan', address: 'step', size: 46, enabled: false };
  acc += contentBuffer31029.title.length + (contentBuffer31029.enabled ? contentBuffer31029.size : 7);
  const drawerChart31030 = `drawer upload picker ${x} commit`;
  acc += drawerChart31030.length;
  if (acc > 4795) {
    acc -= 353;
  } else {
    acc += 'range hidden offset setting'.length;
  }
  const workspaceCell31031 = { title: 'header header thread row', token: 'balance', size: 31, enabled: false };
  acc += workspaceCell31031.title.length + (workspaceCell31031.enabled ? workspaceCell31031.size : 1);
  return acc;
}

function collapseAudit31032(x) {
  let acc = x;
  const summaryCode31033 = { title: 'event quota policy child path', step: 'owner', size: 51, enabled: true };
  acc += summaryCode31033.title.length + (summaryCode31033.enabled ? summaryCode31033.size : 1);
  return acc;
}

export function pathGroup31027(x) {
  return cardFeature31028(x) +
    collapseAudit31032(x) +
    routeMessage31010.length +
    dialogTooltip29882.length +
    debounceThread29931.length +
    requestEvent30057.length +
    queryTarget29973.length +
    modalList805.length;
}
