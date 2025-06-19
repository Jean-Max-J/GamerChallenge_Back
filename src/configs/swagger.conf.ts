import { dirname, resolve } from 'path';
import { fileURLToPath } from 'url';

export function buildSwaggerConfig() {
  return {
    info: {
      version: '1.0.0',
      title: 'GamerChallenges',
      description: 'Share, play, and win !',
    },
    servers: [
      { url: `http://localhost:${process.env.PORT || 3000}/`, description: 'Local server' },
    ],
    baseDir: resolve(dirname(fileURLToPath(import.meta.url)), '..'),
    swaggerUIPath: '/docs',
    filesPattern: ['routes/**/*.ts', '@types/**/*.ts'],
    exposeSwaggerUI: true,
    notRequiredAsNullable: true,
    multiple: true,
  };
}
