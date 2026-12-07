export const PATHS = {
  home: '/',
  about: '/about',
  contact: '/contact',
  apps: '/apps',
  blog: '/blog',
  blogDetail: '/blog/:slug',
  notFound: '*',
} as const;

export type AppPath = (typeof PATHS)[keyof typeof PATHS];
