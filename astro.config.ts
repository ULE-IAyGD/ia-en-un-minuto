import { defineConfig } from 'astro/config';
import { project } from './src/config/project';

export default defineConfig({
  site: project.site,
  base: project.base,
  output: 'static',
  trailingSlash: 'always',
});
