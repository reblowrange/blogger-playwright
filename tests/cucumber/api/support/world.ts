import { World, IWorldOptions, setWorldConstructor } from '@cucumber/cucumber';
import { APIRequestContext, request } from '@playwright/test';
import { config } from '../../support/config.js';

export interface ApiResponse {
  status: number;
  body: any;
  headers: Record<string, string>;
}

export class BloggerWorld extends World {
  baseURL: string;

  // API contexts
  public apiContext!: APIRequestContext;
  public authApiContext!: APIRequestContext;

  // Shared state across steps
  public response!: ApiResponse;
  public accessToken: string = '';
  public refreshToken: string = '';

  // User context
  public testUser = {
    firstName: '',
    lastName: '',
    email: '',
    username: '',
    password: '',
    roles: '',
  };

  // Entity IDs for cross-step references
  public blogId: number = 0;
  public commentId: number = 0;
  public blogIds: number[] = [];
  public commentIds: number[] = [];

  // Generic data store for dynamic step data
  public storedData: Record<string, any> = {};

  constructor(options: IWorldOptions) {
    super(options);
    this.baseURL = config.baseURL;
  }

  /** Create an unauthenticated API context */
  async createApiContext(): Promise<void> {
    this.apiContext = await request.newContext({
      baseURL: this.baseURL,
      extraHTTPHeaders: { ...config.defaultHeaders },
    });
  }

  /** Create an authenticated API context with the current access token */
  async createAuthApiContext(): Promise<void> {
    if (!this.accessToken) {
      throw new Error('No access token available. Sign up or sign in first.');
    }
    this.authApiContext = await request.newContext({
      baseURL: this.baseURL,
      extraHTTPHeaders: {
        ...config.defaultHeaders,
        Authorization: `Bearer ${this.accessToken}`,
      },
    });
  }

  /** Register a new user and store the token */
  async registerUser(): Promise<void> {
    const res = await this.apiContext.post(config.endpoints.signUp, { data: this.testUser });
    const body = await res.json();
    this.response = { status: res.status(), body, headers: res.headers() };
    if (res.status() === 200 && body.access_token) {
      this.accessToken = body.access_token;
      await this.createAuthApiContext();
    }
  }

  /** Sign in an existing user and store the token */
  async signIn(username: string, password: string): Promise<void> {
    const res = await this.apiContext.post(config.endpoints.signIn, {
      data: { username, password },
    });
    const body = await res.json();
    this.response = { status: res.status(), body, headers: res.headers() };
    if (res.status() === 200 && body.access_token) {
      this.accessToken = body.access_token;
      await this.createAuthApiContext();
    }
  }

  /** Pick the right context — authenticated if available, else unauthenticated */
  get api(): APIRequestContext {
    return this.authApiContext || this.apiContext;
  }

  /** Cleanup all contexts */
  async cleanup(): Promise<void> {
    if (this.authApiContext) await this.authApiContext.dispose();
    if (this.apiContext) await this.apiContext.dispose();
  }

  /** Generate a unique suffix for test data */
  uniqueId(): string {
    return `${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
  }
}

setWorldConstructor(BloggerWorld);
