import { defineConfig, loadEnv, type Plugin } from 'vite';
import type { IncomingMessage, ServerResponse } from 'node:http';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

import contactHandler from './api/contact.ts';
import applyHandler from './api/apply.ts';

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
  plugins: [react(), tailwindcss(), localApiPlugin()],
  server: { host: '127.0.0.1', port: 5173 },
});
