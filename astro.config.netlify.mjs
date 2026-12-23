// Configuración para compilar en Netlify: la misma que astro.config.mjs, con el adaptador de Netlify.
// Solo la usa netlify.toml; en Vercel y en local se sigue usando astro.config.mjs.
import netlify from '@astrojs/netlify';
import baseConfig from './astro.config.mjs';

export default { ...baseConfig, adapter: netlify() };
