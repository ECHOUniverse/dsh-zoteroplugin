/**
 * Test harness for the host half: a mock `(req, res)` pair, a stub WebServer
 * that dispatches like the installed one, and a wiring helper that mounts the
 * real route table against a fake Zotero server.
 *
 * The dispatcher mirrors DSH 0.2.3 `WebServer.handle()`:
 *
 *   route match -> auth policy (default `required`)
 *     -> source fence (Host, `sec-fetch-site`, same-authority `Origin`) => 403
 *     -> `anonymous`  => handler(req, res, undefined)
 *     -> no admission authority => 503
 *     -> no credential => 401
 *     -> handler(req, res, peer)
 *
 * Admission happens BEFORE the handler, exactly as in the runtime; the fence
 * deliberately lives here and not in the product handlers, so a regression
 * that reintroduces a self-built fence cannot hide behind a permissive stub.
 */
import type { ConnectionFace, PeerFace, WebAuthRequest, WebServerFace } from '../../src/host/services.ts'
import { registerRoutes } from '../../src/host/routes.ts'
import { ZoteroSession } from '../../src/host/session.ts'
import type { startFakeZotero } from './fake-zotero.ts'

/** node:http-like response sink capturing everything the handlers touch. */
export class MockResponse {
  statusCode = 200
  headers = new Map<string, string | string[]>()
  chunks: (string | Buffer)[] = []
  writableEnded = false
  private readonly listeners = new Map<string, ((...args: unknown[]) => void)[]>()

  setHeader(name: string, value: string | string[]): void {
    this.headers.set(String(name).toLowerCase(), value)
  }

  getHeader(name: string): string | string[] | undefined {
    return this.headers.get(String(name).toLowerCase())
  }

  write(chunk: string | Buffer): boolean {
    this.chunks.push(chunk)
    return true
  }

  end(body?: string | Buffer): void {
    if (body !== undefined) this.chunks.push(body)
    this.writableEnded = true
  }

  once(event: string, listener: (...args: unknown[]) => void): void {
    const list = this.listeners.get(event) ?? []
    list.push(listener)
    this.listeners.set(event, list)
  }

  /** Simulate the peer closing the connection (SSE cleanup path). */
  emitClose(): void {
    for (const listener of this.listeners.get('close') ?? []) listener()
  }

  get body(): string {
    return Buffer.concat(this.chunks.map((chunk) => (Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk)))).toString('utf8')
  }

  json(): unknown {
    return JSON.parse(this.body) as unknown
  }

  get contentType(): string {
    return String(this.headers.get('content-type') ?? '')
  }

  get status(): number {
    return this.statusCode
  }
}

/** node:http-like request stub: async-iterable body, headers, url, method. */
export interface MockRequestOptions {
  url: string
  method?: string
  headers?: Record<string, string>
  body?: string | Buffer
}

export function mockRequest(options: MockRequestOptions): AsyncIterable<Buffer> & MockRequestOptions & { headers: Record<string, string>; resume(): void } {
  const chunks = options.body !== undefined ? [Buffer.isBuffer(options.body) ? options.body : Buffer.from(options.body)] : []
  const request = {
    url: options.url,
    method: options.method ?? 'GET',
    headers: { host: '127.0.0.1:3080', ...options.headers },
    resume(): void {},
    async *[Symbol.asyncIterator](): Generator<Buffer> {
      for (const chunk of chunks) yield chunk
    },
  }
  return request
}

/**
 * Presence marker for the composition's admission authority. The plugin never
 * calls this service — the WebServer asks it for admission — so the stub only
 * needs to exist. See `mountRoutes` for the dispatch it stands behind.
 */
export function fakeConnection(): ConnectionFace {
  return {}
}

/** One route as the product registered it (the official `WebRoute` shape). */
export interface StubRoute {
  kind: 'exact' | 'prefix'
  path: string
  /** Called with the harness mocks; the runtime passes node:http objects. */
  handler: (req: ReturnType<typeof mockRequest>, res: MockResponse, peer?: PeerFace) => Promise<void> | void
  auth?: string | ((request: WebAuthRequest) => string)
}

/** webServer stub capturing the registered routes. */
export interface StubWebServer extends WebServerFace {
  routes: StubRoute[]
}

export function stubWebServer(): StubWebServer {
  const routes: StubRoute[] = []
  return {
    routes,
    register(route) {
      if (routes.some((entry) => entry.kind === route.kind && entry.path === route.path)) {
        // The official WebServer throws on a duplicate (kind, path).
        throw new Error(`duplicate route ${route.kind} ${route.path}`)
      }
      const captured = route as unknown as StubRoute
      routes.push(captured)
      // Mirror the real webServer: the disposer removes the route.
      return () => {
        const index = routes.indexOf(captured)
        if (index >= 0) routes.splice(index, 1)
      }
    },
  }
}

/** Exact match first, then the longest matching prefix (official order). */
export function matchRoute(routes: StubRoute[], pathname: string): StubRoute | undefined {
  const exact = routes.find((route) => route.kind === 'exact' && route.path === pathname)
  if (exact !== undefined) return exact
  let best: StubRoute | undefined
  for (const route of routes) {
    if (route.kind !== 'prefix') continue
    if (pathname !== route.path && !pathname.startsWith(`${route.path}/`)) continue
    if (best === undefined || route.path.length > best.path.length) best = route
  }
  return best
}

/** Composition source fence: loopback Host, no cross-site fetch, same-authority Origin. */
function trustedSource(headers: Record<string, string | string[] | undefined>): boolean {
  const host = headers.host
  if (typeof host !== 'string') return false
  if (!['127.0.0.1', 'localhost', '[::1]'].includes(host.split(':')[0] ?? '')) return false
  if (String(headers['sec-fetch-site'] ?? '') === 'cross-site') return false
  const origin = headers.origin
  if (origin === undefined) return true
  try {
    return new URL(String(origin)).host === host
  } catch {
    return false
  }
}

export interface MountedRoutes {
  webServer: StubWebServer
  session: ZoteroSession
  connection: ConnectionFace
  /** Dispatch one request through route policy -> admission -> handler. */
  call(url: string, options?: Omit<MockRequestOptions, 'url'>): Promise<MockResponse>
  close(): Promise<void>
}

/** Mount the real route table against a fake Zotero under the installed dispatch order. */
export async function mountRoutes(
  zotero: Awaited<ReturnType<typeof startFakeZotero>>,
  options: {
    /** Credential outcome for a `required` route (default: admitted). */
    authenticated?: boolean
    /** Principal of the admitted Peer (default: the library owner). */
    principal?: 'owner' | 'share-viewer'
    /** Model a composition with no admission authority (the WebServer 503s `required`). */
    withConnection?: boolean
    baseUrl?: string
    /** Extra ZoteroSession options (desktop/metadata/fs seams for tests). */
    session?: Omit<ConstructorParameters<typeof ZoteroSession>[0], 'baseUrl'>
  } = {},
): Promise<MountedRoutes> {
  let currentBase = options.baseUrl ?? zotero.url
  const session = new ZoteroSession({ baseUrl: { get: () => currentBase }, ...options.session })
  const webServer = stubWebServer()
  const connection = fakeConnection()
  registerRoutes(webServer, { session })
  return {
    webServer,
    session,
    connection,
    async call(url, callOptions = {}) {
      const res = new MockResponse()
      const req = mockRequest({ url, ...callOptions })
      const target = new URL(url, 'http://dsh.invalid')
      const route = matchRoute(webServer.routes, target.pathname)
      if (route === undefined) {
        res.statusCode = 404
        res.end()
        return res
      }
      const facts: WebAuthRequest = { headers: req.headers, method: req.method, url: target, transport: 'http' }
      const rule = route.auth
      const policy = typeof rule === 'function' ? rule(facts) : (rule ?? 'required')
      if (policy === 'deny') {
        res.statusCode = 403
        res.end()
        return res
      }
      if (!trustedSource(req.headers)) {
        res.statusCode = 403
        res.end()
        return res
      }
      if (policy === 'anonymous') {
        await route.handler(req, res, undefined)
        return res
      }
      // No admission authority in this composition: the WebServer cannot admit
      // a `required` route and answers 503 before any handler code runs.
      if (options.withConnection === false) {
        res.statusCode = 503
        res.end()
        return res
      }
      if (options.authenticated === false) {
        res.statusCode = 401
        res.end()
        return res
      }
      const peer: PeerFace = { principal: { kind: options.principal ?? 'owner' }, signal: new AbortController().signal }
      await route.handler(req, res, peer)
      return res
    },
    close: async () => {
      session.dispose()
      currentBase = ''
    },
  }
}
