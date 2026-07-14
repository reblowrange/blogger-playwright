import { Before, After, setDefaultTimeout, Status } from '@cucumber/cucumber';
import { BloggerUIWorld } from './world.js';
import path from 'path';
import fs from 'fs';

// Browser operations need more time than the default 5s
setDefaultTimeout(60_000);

const screenshotsDir = path.resolve('reports', 'screenshots');

Before({ timeout: 30_000 }, async function (this: BloggerUIWorld) {
  await this.launchBrowser();
});

After({ timeout: 30_000 }, async function (this: BloggerUIWorld, scenario) {
  if (scenario.result?.status === Status.FAILED && this.page) {
    if (!fs.existsSync(screenshotsDir)) {
      fs.mkdirSync(screenshotsDir, { recursive: true });
    }

    const name = scenario.pickle.name.replace(/[^a-zA-Z0-9]/g, '_').slice(0, 100);
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
    const filePath = path.join(screenshotsDir, `${name}_${timestamp}.png`);

    const screenshot = await this.page.screenshot({ fullPage: true });
    fs.writeFileSync(filePath, screenshot);

    this.attach(screenshot, 'image/png');
  }

  await this.closeBrowser();
});
