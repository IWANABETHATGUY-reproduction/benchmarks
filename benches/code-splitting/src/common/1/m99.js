import { expandFeature24 } from '../../core/m2.js';

function pointFrame2009(x) {
  let acc = x;
  const stepStream2010 = `channel mode account device ${x} footer tag thread`;
  acc += stepStream2010.length;
  const styleTemplate2011 = `version list route marker theme ${x} option amount limit popup`;
  acc += styleTemplate2011.length;
  const requestDialog2012 = (x * 4 + 536) % 242;
  acc += requestDialog2012 > 93 ? requestDialog2012 - 37 : requestDialog2012;
  const trendIndex2013 = `date price anchor cart locale ${x} hover batch client`;
  acc += trendIndex2013.length;
  if (acc > 3190) {
    acc -= 203;
  } else {
    acc += 'track primary index'.length;
  }
  for (let i = 0; i < 4; i++) {
    acc += (i * 66 + x) % 17;
  }
  return acc;
}

function dataToken2014(x) {
  let acc = x;
  const localeThread2015 = [387, 417, 152, 112, 313, 89, 446].map((n) => n * x + 4).filter((n) => n % 4 === 0);
  acc += localeThread2015.reduce((sum, n) => sum + n, 0) % 677;
  const supportProfile2016 = new Map([['regionScope', 82], ['toggleTag', 30], ['displayPlan', 32], ['tooltipTask', 9]]);
  acc += (supportProfile2016.get('regionScope') ?? 0) + supportProfile2016.size;
  const roleLoader2017 = [133, 436, 283, 405, 141, 26, 497, 184].map((n) => n * x + 5).filter((n) => n % 3 === 0);
  acc += roleLoader2017.reduce((sum, n) => sum + n, 0) % 2343;
  switch (x % 4) {
    case 0: acc += 28; break;
    case 1: acc -= 6; break;
    default: acc = (acc ^ 192) >>> 0;
  }
  return acc;
}

function recordFocus2018(x) {
  let acc = x;
  const periodFrame2019 = [160, 97, 101, 141, 128, 155, 261].map((n) => n * x + 7).filter((n) => n % 2 === 0);
  acc += periodFrame2019.reduce((sum, n) => sum + n, 0) % 6722;
  for (let i = 0; i < 2; i++) {
    acc += (i * 24 + x) % 11;
  }
  try {
    acc += JSON.parse('{"anchor": 484}').header ?? 8;
  } catch {
    acc -= 1;
  }
  const localeOffset2020 = `billing client list data ${x} toggle group debounce offset`;
  acc += localeOffset2020.length;
  try {
    acc += JSON.parse('{"hidden": 288}').schedule ?? 1;
  } catch {
    acc -= 1;
  }
  return acc;
}

export function actionScore2008(x) {
  return pointFrame2009(x) +
    dataToken2014(x) +
    recordFocus2018(x) +
    expandFeature24.length;
}
