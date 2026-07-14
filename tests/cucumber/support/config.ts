import { getEnvironmentConfig } from './environments/index.js';

const envConfig = getEnvironmentConfig();

export const config = {
  baseURL: process.env.API_BASE_URL || envConfig.apiBaseURL,
  uiBaseURL: process.env.UI_BASE_URL || envConfig.uiBaseURL,

  defaultHeaders: {
    'Content-Type': 'application/json',
  },

  endpoints: {
    signUp: '/sign-up',
    signIn: '/sign-in/username-password',
    refreshToken: '/refresh-token',
    blogs: '/api/blogs',
    blogById: (id: number) => `/api/blogs/${id}`,
    blogsByUser: (username: string) => `/api/blogs/user/${username}`,
    blogSearch: '/api/blogs/search',
    blogsPaged: '/api/blogs/paged',
    blogComments: (blogId: number) => `/api/blogs/${blogId}/comments`,
    commentById: (id: number) => `/api/comments/${id}`,
    userProfile: '/api/user/profile',
  },

  testUsers: {
    default: {
      firstName: 'Test',
      lastName: 'Blogger',
      password: 'Test@1234',
      roles: 'ROLE_BLOGGER',
    },
    registration: {
      firstName: 'Sarah',
      lastName: 'Connor',
      password: 'Secure@123',
      roles: 'ROLE_BLOGGER',
    },
    signIn: {
      firstName: 'Login',
      lastName: 'Tester',
      password: 'MyPass@456',
      roles: 'ROLE_BLOGGER',
    },
  },
};
