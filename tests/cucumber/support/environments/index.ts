import { devConfig } from './dev.js';
import { prodConfig } from './prod.js';

export type Environment = 'dev' | 'prod';

const environments = {
  dev: devConfig,
  prod: prodConfig,
};

export function getEnvironmentConfig() {
  const env = (process.env.TEST_ENV || 'dev') as Environment;
  const config = environments[env];
  if (!config) {
    throw new Error(`Unknown environment: ${env}. Use 'dev' or 'prod'.`);
  }
  return config;
}
