/**
 * Contract of the host icon adapter (`src/client/host.ts`).
 *
 * The adapter has to work in three environments:
 *
 * 1. the real host, where the module table hands the plugin a synchronous
 *    `require` for `@deepseek-ai/dsh-client-ui-primitives`;
 * 2. the preview harness, which injects `globalThis.require`;
 * 3. anywhere else (tests, an older host), where it must degrade to the
 *    plugin's own inline icons instead of throwing.
 *
 * @module @hanxu131/dsh-zotero/tests/host-adapter
 */

import { afterEach, describe, expect, it, vi } from 'vitest'

const HOST_ID = '@deepseek-ai/dsh-client-ui-primitives'

/** The injected require: only the host package is resolvable. */
type RequireFn = (id: string) => unknown

/**
 * Load a fresh generation of the adapter and its icon module, so the
 * module-level cache in `host.ts` starts empty for every case.
 */
async function loadAdapter(): Promise<{
  host: typeof import('../src/client/host.ts')
  icons: typeof import('../src/client/icons.tsx')
  render: (element: unknown) => string
  create: (type: unknown, props: unknown) => unknown
}> {
  vi.resetModules()
  const react = await import('react')
  const server = await import('react-dom/server')
  const host = await import('../src/client/host.ts')
  const icons = await import('../src/client/icons.tsx')
  return {
    host,
    icons,
    render: (element: unknown): string => server.renderToStaticMarkup(element as never),
    create: (type: unknown, props: unknown): unknown => react.createElement(type as never, props as never),
  }
}

afterEach(() => {
  delete (globalThis as { require?: RequireFn }).require
  vi.resetModules()
})

describe('host icon adapter', () => {
  it('uses the host icons when the host module is reachable', async () => {
    const stub = await import('./stubs/host-primitives.tsx')
    ;(globalThis as { require?: RequireFn }).require = (id: string): unknown => {
      if (id === HOST_ID) return stub
      throw new Error('Cannot find module ' + id)
    }
    const { host, icons, render, create } = await loadAdapter()

    expect(host.hostPrimitivesLoaded()).toBe(true)
    expect(host.hostIcon('search')).toBeTypeOf('function')
    expect(host.hostIcon('sort')).toBeTypeOf('function')

    // The search icon is drawn by the host component.
    const hostMarkup = render(create(icons.Icon, { name: 'search' }))
    expect(hostMarkup).toContain('data-host-icon="search"')
    expect(hostMarkup).toContain('class="dshZotIcon"')

    // A name the host cannot draw falls back to the inline SVG.
    expect(host.hostIcon('message')).toBeNull()
    const fallbackMarkup = render(create(icons.Icon, { name: 'message' }))
    expect(fallbackMarkup).toContain('<svg')
    expect(fallbackMarkup).not.toContain('data-host-icon')

    // The host's file-type icon renders through the adapter.
    const fileIcon = host.HostFileTypeIcon({ path: 'paper.pdf', size: 16 })
    expect(fileIcon).not.toBeNull()
    expect(render(fileIcon)).toContain('data-host-file-type="pdf"')
  })

  it('falls back to the inline icons when the host module is missing', async () => {
    delete (globalThis as { require?: RequireFn }).require
    const { host, icons, render, create } = await loadAdapter()

    expect(host.hostPrimitivesLoaded()).toBe(false)
    expect(host.hostIcon('search')).toBeNull()
    expect(host.HostFileTypeIcon({ path: 'paper.pdf' })).toBeNull()

    const markup = render(create(icons.Icon, { name: 'search' }))
    expect(markup).toContain('<svg')
    expect(markup).not.toContain('data-host-icon')
  })

  it('falls back to the inline icons when the host require throws', async () => {
    ;(globalThis as { require?: RequireFn }).require = (): unknown => {
      throw new Error('module table is not ready')
    }
    const { host, icons, render, create } = await loadAdapter()

    expect(host.hostPrimitivesLoaded()).toBe(false)
    expect(host.hostIcon('search')).toBeNull()
    expect(host.HostFileTypeIcon({ path: 'paper.pdf' })).toBeNull()

    const markup = render(create(icons.Icon, { name: 'search' }))
    expect(markup).toContain('<svg')
    expect(markup).not.toContain('data-host-icon')
  })

  it('keeps the inline icons on the same grid and stroke as the host ones', async () => {
    delete (globalThis as { require?: RequireFn }).require
    const { icons, render, create } = await loadAdapter()

    const markup = render(create(icons.Icon, { name: 'message', size: 14 }))
    expect(markup).toContain('viewBox="0 0 16 16"')
    expect(markup).toContain('stroke-width="1"')
    expect(markup).toContain('stroke-linecap="round"')
    expect(markup).toContain('stroke-linejoin="round"')
    expect(markup).toContain('vector-effect="non-scaling-stroke"')
    expect(markup).toContain('width="14"')
  })
})
