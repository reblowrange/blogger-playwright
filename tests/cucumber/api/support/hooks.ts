import { Before, After } from '@cucumber/cucumber';
import { BloggerWorld } from './world.js';
import { config } from '../../support/config.js';

Before(async function (this: BloggerWorld) {
  await this.createApiContext();
});

After(async function (this: BloggerWorld) {
  // Clean up any blogs created during the scenario
  if (this.authApiContext) {
    for (const id of this.blogIds) {
      await this.authApiContext.delete(config.endpoints.blogById(id)).catch(() => {});
    }
  }
  await this.cleanup();
});
