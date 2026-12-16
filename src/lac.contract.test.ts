// LAC contract test (architect thread 83d2fd5c, rule 5) — nebula-ui.
// Single-config-module variant: asserts the unified URL resolution —
// env wins, documented relative default, no build-mode divergence.

import { describe, it, expect, vi, beforeEach } from 'vitest';

const ENV_BACKUP = { ...process.env };

const ENV_KEYS = [
  'NEBULA_API_URL',
  'NEBULA_SUBSTANCE_URL',
  'NEBULA_EVENT_BUS_URL',
  'NEBULA_API_TARGET',
  'SUBSTANCE_TARGET',
  'UI_EVENT_BUS_TARGET',
];

function resetEnv() {
  for (const key of ENV_KEYS) delete process.env[key];
}

describe('LAC contract: nebula-ui environment resolution', () => {
  beforeEach(() => {
    vi.resetModules();
    resetEnv();
    return () => {
      process.env = { ...ENV_BACKUP };
    };
  });

  it('defaults to the relative /api base in EVERY mode (no dev/prod divergence)', async () => {
    const dev = await import('./environments/environment');
    expect(dev.environment.apiUrl).toBe('/api');
    vi.resetModules();
    const prod = await import('./environments/environment.prod');
    expect(prod.environment.apiUrl).toBe('/api');
  });

  it('honors NEBULA_API_URL override', async () => {
    process.env.NEBULA_API_URL = 'http://nebula-srv.example:3101/api';
    const mod = await import('./environments/environment');
    expect(mod.environment.apiUrl).toBe('http://nebula-srv.example:3101/api');
  });

  it('substance target is env-overridable with a relative proxy default', async () => {
    const mod = await import('./environments/environment');
    expect(mod.environment.substanceUrl).toBe('/substance');
    vi.resetModules();
    process.env.NEBULA_SUBSTANCE_URL = 'http://substance.example:3115';
    const mod2 = await import('./environments/environment');
    expect(mod2.environment.substanceUrl).toBe('http://substance.example:3115');
  });

  it('event bus target is env-overridable with a relative proxy default', async () => {
    const mod = await import('./environments/environment');
    expect(mod.environment.uiEventBusUrl).toBe('/ui-event-bus');
    vi.resetModules();
    process.env.NEBULA_EVENT_BUS_URL = 'http://bus.internal:3200';
    const mod2 = await import('./environments/environment');
    expect(mod2.environment.uiEventBusUrl).toBe('http://bus.internal:3200');
  });
});

describe('LAC contract: nebula-ui dev-server proxy targets', () => {
  beforeEach(() => {
    vi.resetModules();
    resetEnv();
    return () => {
      process.env = { ...ENV_BACKUP };
    };
  });

  it('defaults to the documented localhost targets', async () => {
    const { default: proxy } = await import('../proxy.conf.js');
    expect(proxy['/api'].target).toBe('http://localhost:3101');
    expect(proxy['/substance'].target).toBe('http://localhost:3115');
    expect(proxy['/ui-event-bus'].target).toBe('http://localhost:3200');
  });

  it('honors target environment overrides', async () => {
    process.env.NEBULA_API_TARGET = 'http://192.168.1.208:4101';
    process.env.SUBSTANCE_TARGET = 'http://192.168.1.208:4115';
    process.env.UI_EVENT_BUS_TARGET = 'http://192.168.1.208:3200';
    const { default: proxy } = await import('../proxy.conf.js');
    expect(proxy['/api'].target).toBe('http://192.168.1.208:4101');
    expect(proxy['/substance'].target).toBe('http://192.168.1.208:4115');
    expect(proxy['/ui-event-bus'].target).toBe('http://192.168.1.208:3200');
  });
});
