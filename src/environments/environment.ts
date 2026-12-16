export const environment = {
  production: false,
  // LAC single-config resolution (thread 83d2fd5c): ONE url rule for every
  // build mode — NEBULA_API_URL wins when set; otherwise the relative /api
  // base, which works through proxy.conf.js (dev) and same-origin proxies
  // (deployed). No absolute localhost default here: targets come from env.
  apiUrl: (() => {
    try {
      // @ts-ignore
      return (typeof process !== 'undefined' && process.env && process.env['NEBULA_API_URL']) || '/api';
    } catch {
      return '/api';
    }
  })(),
  // Substance target: NEBULA_SUBSTANCE_URL wins when set; default is the
  // relative proxy path that proxy.conf.js forwards to SUBSTANCE_TARGET.
  substanceUrl: (() => {
    try {
      // @ts-ignore
      return (typeof process !== 'undefined' && process.env && process.env['NEBULA_SUBSTANCE_URL']) || '/substance';
    } catch {
      return '/substance';
    }
  })(),
  // Event bus target: NEBULA_EVENT_BUS_URL wins when set; default is the
  // relative proxy path that proxy.conf.js forwards to UI_EVENT_BUS_TARGET.
  uiEventBusUrl: (() => {
    try {
      // @ts-ignore
      return (typeof process !== 'undefined' && process.env && process.env['NEBULA_EVENT_BUS_URL']) || '/ui-event-bus';
    } catch {
      return '/ui-event-bus';
    }
  })(),
  // Try to auto-detect API key from global scope (polyfill) or default to empty.
  API_KEY: (() => {
    try {
      // @ts-ignore
      return (typeof process !== 'undefined' && process.env && process.env['API_KEY']) || '';
    } catch {
      return '';
    }
  })()
};
