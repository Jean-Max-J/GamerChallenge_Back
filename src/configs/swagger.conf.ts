import { dirname, resolve } from 'path';
import { fileURLToPath } from 'url';

export function buildSwaggerConfig() {
  return {
    info: {
      version: '1.0.0',
      title: 'GamerChallenges',
      description: 'Les challenges :D',
    },
    servers: [
      { url: `http://localhost:${process.env.PORT || 3000}/`, description: 'Local server' },
    ],
    baseDir: resolve(dirname(fileURLToPath(import.meta.url)), '..'), // points to src/
    swaggerUIPath: '/docs',
    filesPattern: './routes/**/*.ts', // matches all route files in src/routes/
  };
}
