/**
 * Safe adapter over the DSH host's UI primitives package.
 *
 * The Harness web shell seeds `@deepseek-ai/dsh-client-ui-primitives` into the
 * client module table and hands every plugin factory a synchronous `require`
 * for it (declared as `dsh.client.external` in package.json). The plugin must
 * never hard-depend on that package: a missing, older or simply broken host
 * has to degrade to the plugin's own inline icons instead of breaking the tab.
 *
 * Everything here is lazy and defensive: the module is resolved at most once,
 * the whole resolution is wrapped in a try/catch, and a failed lookup is
 * indistinguishable from "this host has no such icon" for the callers.
 *
 * @module @hanxu131/dsh-zotero/client/host
 */

import { createElement, type ComponentType } from 'react'
import type { IconName } from './icons.tsx'

/** Module id of the host primitives package inside the DSH module table. */
export const HOST_PRIMITIVES_ID = '@deepseek-ai/dsh-client-ui-primitives'

/** Props the host icon components accept (extra props are ignored by them). */
export interface HostIconProps {
  size?: number
  className?: string
  strokeWidth?: number
  'aria-hidden'?: boolean | 'true' | 'false'
}

/** A host icon component. */
export type HostIconComponent = ComponentType<HostIconProps>

/**
 * Our icon names the host can draw, mapped to the host's exported component
 * names. Names the host has no sensible equivalent for stay self-drawn
 * (see `icons.tsx`).
 */
const HOST_ICON_EXPORTS: Partial<Record<IconName, string>> = {
  back: 'IconChevronLeftOutlineRegular',
  chevronDown: 'IconChevronDownOutlineRegular',
  chevronRight: 'IconChevronRightOutlineRegular',
  search: 'IconSearchOutlineRegular',
  sort: 'IconChevronsUpDownOutlineRegular',
  folder: 'IconFolderOpenOutlineRegular',
  check: 'IconCheckOutlineRegular',
  x: 'IconCloseOutlineRegular',
  plus: 'IconPlusOutlineRegular',
  refresh: 'IconRefreshOutlineRegular',
  alert: 'IconWarningTriangleOutlineRegular',
  settings: 'IconSettingsOutlineRegular',
  save: 'IconSaveOutlineRegular',
  trash: 'IconTrashOutlineRegular',
}

/** The `require` shape the host module table hands to plugin factories. */
type RequireFn = (id: string) => unknown

/** Whether the module was already looked up (the result is cached either way). */
let loadAttempted = false
/** Cached host module; `null` means "not available" and is never retried. */
let loadedPrimitives: Record<string, unknown> | null = null

/**
 * Resolve the host primitives module once. Returns `null` when the host module
 * is unavailable for any reason; never throws.
 */
function loadPrimitives(): Record<string, unknown> | null {
  if (loadAttempted) return loadedPrimitives
  loadAttempted = true
  try {
    // A test or the preview harness injects `globalThis.require`; the shipped
    // plugin reaches the module through the factory's own `require`.
    const injected = (globalThis as { require?: RequireFn }).require
    let mod: unknown
    if (typeof injected === 'function') {
      try {
        mod = injected(HOST_PRIMITIVES_ID)
      } catch {
        mod = undefined
      }
    }
    if (mod === undefined && typeof require === 'function') {
      // The id stays a literal so the built bundle keeps a statically
      // analyzable `require("@deepseek-ai/dsh-client-ui-primitives")` call.
      mod = require('@deepseek-ai/dsh-client-ui-primitives')
    }
    if (mod === null || typeof mod !== 'object') return null
    loadedPrimitives = mod as Record<string, unknown>
    return loadedPrimitives
  } catch {
    loadedPrimitives = null
    return null
  }
}

/**
 * The host's component for one of our icon names, or `null` when the host
 * cannot draw it (no module, no such export, or not a component).
 */
export function hostIcon(name: IconName): HostIconComponent | null {
  const exportName = HOST_ICON_EXPORTS[name]
  if (exportName === undefined) return null
  const mod = loadPrimitives()
  if (mod === null) return null
  const candidate = mod[exportName]
  if (typeof candidate !== 'function') return null
  return candidate as HostIconComponent
}

/**
 * The host's file-type icon; `null` when the host has none (the caller then
 * falls back to its own rendering).
 */
export function HostFileTypeIcon(props: { path?: string; kind?: string; size?: number; className?: string }): JSX.Element | null {
  const mod = loadPrimitives()
  if (mod === null) return null
  const candidate = mod.FileTypeIcon
  if (typeof candidate !== 'function') return null
  // Only forward defined props: the host reads `path` with an `in` check and
  // would treat an explicit `undefined` as "a path was given".
  const attrs: Record<string, unknown> = {}
  if (props.path !== undefined) attrs.path = props.path
  if (props.kind !== undefined) attrs.kind = props.kind
  if (props.size !== undefined) attrs.size = props.size
  if (props.className !== undefined) attrs.className = props.className
  return createElement(candidate as ComponentType<Record<string, unknown>>, attrs)
}

/** Diagnostics: whether the host primitives module loaded successfully. */
export function hostPrimitivesLoaded(): boolean {
  return loadPrimitives() !== null
}
