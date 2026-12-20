import { defineConfig } from 'astro/config';

// The profile repository is a project site, rather than a username.github.io repository.
export default defineConfig({
  site: 'https://rafflesiakhan.github.io',
  base: '/RafflesiaKhan',
  output: 'static',
  trailingSlash: 'always',
});
