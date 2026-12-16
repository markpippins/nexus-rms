// Angular dev-server proxy targets for nebula-ui.
//
// Each upstream target comes from an environment variable, so a host-local
// systemd drop-in or shell can point the UI at another deployment (for example
// the moleculer nebula twin :4101 on iridium) without editing this tracked
// file. Defaults keep the original localhost ports.
const nebulaTarget = process.env.NEBULA_API_TARGET || 'http://localhost:3101';
const substanceTarget = process.env.SUBSTANCE_TARGET || 'http://localhost:3115';
const eventBusTarget = process.env.UI_EVENT_BUS_TARGET || 'http://localhost:3200';

export default {
  '/api': {
    target: nebulaTarget,
    secure: false,
    changeOrigin: true,
    logLevel: 'debug',
  },
  '/substance': {
    target: substanceTarget,
    secure: false,
    changeOrigin: true,
    pathRewrite: { '^/substance': '' },
  },
  '/ui-event-bus': {
    target: eventBusTarget,
    secure: false,
    changeOrigin: true,
    pathRewrite: { '^/ui-event-bus': '' },
  },
};
