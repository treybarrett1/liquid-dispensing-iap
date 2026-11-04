import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { randomUUID } from 'node:crypto';
import { DomainError, RunHistory } from './run-history.js';
import { SqliteHistory } from './sqlite-history.js';

const directory = dirname(fileURLToPath(import.meta.url));
const database = resolve(process.env.IAP_DB_PATH || 'data/dispenser.sqlite');
const port = Number(process.env.PORT || 5173);
const instanceId = randomUUID();

function log(event, level, fields = {}) {
  process.stdout.write(JSON.stringify({
    timestamp: new Date().toISOString(), level, event, instanceId,
    requestId: null, runId: null, operation: null, status: null, detail: null,
    ...fields,
  }) + '\n');
}

let store;
try {
  if (!Number.isInteger(port) || port < 0 || port > 65535) throw new Error('PORT must be an integer from 0 to 65535');
  store = new SqliteHistory(database);
} catch (error) {
  log('startup.failed', 'error', { database, detail: error.message });
  process.exitCode = 1;
}
const history = store && new RunHistory(store);
let recoveredCount = 0;
const files = {
  '/': ['index.html', 'text/html; charset=utf-8'],
  '/app.js': ['app.js', 'text/javascript; charset=utf-8'],
  '/style.css': ['style.css', 'text/css; charset=utf-8'],
};

function json(response, status, value) {
  response.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8' });
  response.end(JSON.stringify(value));
}

async function body(request) {
  let text = '';
  for await (const chunk of request) {
    text += chunk;
    if (Buffer.byteLength(text) > 2048) throw new DomainError('Request is too large.', 413);
  }
  try { return JSON.parse(text); } catch { throw new DomainError('Request must contain valid JSON.'); }
}

const server = createServer(async (request, response) => {
  const trace = { requestId: randomUUID(), operation: 'http', runId: null };
  response.setHeader('X-Request-Id', trace.requestId);
  response.once('finish', () => {
    const status = response.statusCode;
    const level = status >= 500 ? 'error' : status >= 400 ? 'warn' : 'info';
    log('request.finished', level, { ...trace, status });
  });
  response.setHeader('Cache-Control', 'no-store');
  response.setHeader('X-Content-Type-Options', 'nosniff');
  response.setHeader('Content-Security-Policy', "default-src 'self'; script-src 'self'; style-src 'self'; connect-src 'self'; frame-ancestors 'none'");
  const expectedHost = `127.0.0.1:${server.address().port}`;
  if (request.headers.host !== expectedHost && request.headers.host !== `localhost:${server.address().port}`) {
    return json(response, 403, { error: 'Use the local address printed by the server.' });
  }
  try {
    const url = new URL(request.url, `http://${expectedHost}`);
    const cancel = url.pathname.match(/^\/api\/runs\/([0-9a-f-]{36})\/cancel$/);
    if (request.method === 'POST') {
      if (url.pathname === '/api/runs') trace.operation = 'run.create';
      if (cancel) {
        trace.operation = 'run.cancel';
        trace.runId = cancel[1];
      }
      log('request.started', 'info', trace);
      const origin = request.headers.origin;
      if (origin && origin !== `http://${request.headers.host}`) throw new DomainError('Origin is not allowed.', 403);
      if (!request.headers['content-type']?.startsWith('application/json')) throw new DomainError('Use application/json.', 415);
    }
    if (request.method === 'GET' && url.pathname === '/api/runs') return json(response, 200, { runs: history.list() });
    if (request.method === 'GET' && url.pathname === '/api/status') {
      return json(response, 200, { instanceId, recoveredCount, storage: 'SQLite file', mode: 'Record lifecycle only; no pump or sensor control' });
    }
    if (request.method === 'POST' && (url.pathname === '/api/runs' || cancel)) {
      const record = cancel ? history.cancel(cancel[1]) : history.create(await body(request));
      trace.runId = record.runId;
      log('run.read_back', 'info', { ...trace, detail: record.status });
      return json(response, cancel ? 200 : 201, record);
    }
    if (request.method === 'GET' && files[url.pathname]) {
      const [filename, type] = files[url.pathname];
      const content = await readFile(resolve(directory, 'public', filename));
      response.writeHead(200, { 'Content-Type': type });
      return response.end(content);
    }
    json(response, 404, { error: 'Not found.' });
  } catch (error) {
    const status = error instanceof DomainError ? error.status : 500;
    log('request.failed', status >= 500 ? 'error' : 'warn', { ...trace, status, detail: error.message });
    json(response, status,
      { error: error instanceof DomainError ? error.message : 'Storage or server operation failed. The request was not reported as successful.' });
  }
});

if (store) {
  server.once('error', error => {
    log('listen.failed', 'error', { detail: error.message });
    store.close();
    process.exitCode = 1;
  });
  server.listen(port, '127.0.0.1', () => {
    try {
      recoveredCount = history.recover();
      log('ready', 'info', { url: `http://127.0.0.1:${server.address().port}`, database, recoveredCount });
    } catch (error) {
      log('recovery.failed', 'error', { database, detail: error.message });
      server.close(() => { store.close(); process.exitCode = 1; });
    }
  });
  for (const signal of ['SIGINT', 'SIGTERM']) {
    process.once(signal, () => server.close(() => { store.close(); process.exit(0); }));
  }
}
