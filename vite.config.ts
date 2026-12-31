import { readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import { defineConfig, loadEnv, type Plugin } from 'vite';
import type { IncomingMessage, ServerResponse } from 'node:http';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

import contactHandler from './api/contact.ts';
import applyHandler from './api/apply.ts';

function collectMediaAssets(rootDir: string, currentDir: string): string[] {
  let entries: string[];
  try {
    entries = readdirSync(currentDir);
  } catch {
    return [];
  }

  const assets: string[] = [];
  for (const entry of entries) {
    const fullPath = join(currentDir, entry);
    let stats;
    try {
      stats = statSync(fullPath);
    } catch {
      continue;
    }
    if (stats.isDirectory()) {
      assets.push(...collectMediaAssets(rootDir, fullPath));
    } else if (!entry.endsWith('.txt') && !entry.endsWith('.md')) {
      const rel = relative(rootDir, fullPath).replace(/\\/g, '/');
      assets.push(`/${rel}`);
    }
  }
  return assets;
}

type ApiHandler = (
  req: IncomingMessage & { body?: unknown },
  res: {
    status(code: number): unknown;
    setHeader(name: string, value: string): void;
    json(body: unknown): void;
  }
) => Promise<void>;

function mountApiRoute(
  middlewares: { use: (route: string, fn: (req: IncomingMessage, res: ServerResponse) => void) => void },
  route: string,
  handler: ApiHandler
) {
  middlewares.use(route, (request, response) => {
    const apiResponse = {
      status(code: number) {
        response.statusCode = code;
        return this;
      },
      setHeader(name: string, value: string) {
        response.setHeader(name, value);
      },
      json(body: unknown) {
        response.setHeader('Content-Type', 'application/json');
        response.end(JSON.stringify(body));
      },
    };

    if (request.method !== 'POST') {
      void handler(request, apiResponse);
      return;
    }

    const chunks: Buffer[] = [];
    let bodySize = 0;
    let tooLarge = false;
    request.on('data', (chunk: Buffer) => {
      bodySize += chunk.length;
      if (bodySize > 16 * 1024) {
        tooLarge = true;
      } else {
        chunks.push(chunk);
      }
    });
    request.on('end', () => {
      if (tooLarge) {
        response.statusCode = 413;
        response.setHeader('Content-Type', 'application/json');
        response.end(JSON.stringify({ error: 'Request is too large.' }));
        return;
      }

      let body: unknown;
      try {
        body = JSON.parse(Buffer.concat(chunks).toString('utf8'));
      } catch {
        response.statusCode = 400;
        response.setHeader('Content-Type', 'application/json');
        response.end(JSON.stringify({ error: 'Expected a JSON request body.' }));
        return;
      }

      void handler(Object.assign(request, { body }), apiResponse);
    });
  });
}

function localApiPlugin(): Plugin {
  return {
    name: 'local-api',
    configureServer(server) {
      Object.assign(process.env, loadEnv(server.config.mode, process.cwd(), ''));
      mountApiRoute(server.middlewares, '/api/contact', contactHandler as ApiHandler);
      mountApiRoute(server.middlewares, '/api/apply', applyHandler as ApiHandler);
    },
  };
}

export default defineConfig({
  base: '/',
  define: {
    __AVAILABLE_MEDIA__: JSON.stringify(
      collectMediaAssets(
        join(process.cwd(), 'public'),
        join(process.cwd(), 'public', 'media-assets')
      )
    ),
  },
  plugins: [react(), tailwindcss(), localApiPlugin()],
  server: { host: '127.0.0.1', port: 5173 },
});
