import { World, IWorldOptions, setWorldConstructor } from '@cucumber/cucumber';
import { Browser, BrowserContext, Page, chromium } from '@playwright/test';
import { config } from '../../support/config.js';

export class BloggerUIWorld extends World {
  public browser!: Browser;
  public context!: BrowserContext;
  public page!: Page;
  public baseURL: string;

  // Auth state
  public accessToken: string = '';
  public isLoggedIn: boolean = false;

  // Test user
  public testUser = {
    firstName: '',
    lastName: '',
    email: '',
    username: '',
    password: '',
  };

  // Stored data for cross-step references
  public storedData: Record<string, any> = {};

  constructor(options: IWorldOptions) {
    super(options);
    this.baseURL = config.uiBaseURL;
  }

  async launchBrowser(): Promise<void> {
    this.browser = await chromium.launch({
      headless: process.env.HEADLESS !== 'false',
    });
    this.context = await this.browser.newContext({
      baseURL: this.baseURL,
      viewport: { width: 1280, height: 720 },
    });
    this.page = await this.context.newPage();
  }

  async closeBrowser(): Promise<void> {
    if (this.page) await this.page.close();
    if (this.context) await this.context.close();
    if (this.browser) await this.browser.close();
  }

  async navigateTo(path: string): Promise<void> {
    await this.page.goto(path, { waitUntil: 'networkidle' });
  }
}

setWorldConstructor(BloggerUIWorld);
