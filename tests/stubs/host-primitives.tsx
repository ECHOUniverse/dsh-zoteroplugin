/**
 * Stub of `@deepseek-ai/dsh-client-ui-primitives`, the host package the
 * plugin's icon adapter talks to.
 *
 * It mirrors the host surface the adapter uses — the Regular outline icons
 * and `FileTypeIcon` — and marks every rendered element with a
 * `data-host-icon` / `data-host-file-type` attribute so the adapter test
 * can prove which path was taken.
 *
 * @module @hanxu131/dsh-zotero/tests/stubs/host-primitives
 */

import React from 'react'

/** Props the host icon components accept. */
interface HostIconProps {
  size?: number
  className?: string
  strokeWidth?: number
  'aria-hidden'?: boolean | 'true' | 'false'
}

/** One stub icon: the host's shape, with a marker the test can assert on. */
function stubIcon(name: string) {
  return function HostStubIcon(props: HostIconProps): JSX.Element {
    const size = props.size ?? 16
    return (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width={size}
        height={size}
        viewBox="0 0 16 16"
        fill="none"
        stroke="currentColor"
        strokeWidth={1}
        strokeLinecap="round"
        strokeLinejoin="round"
        className={props.className}
        data-host-icon={name}
        aria-hidden="true"
        focusable="false"
      >
        <path vectorEffect="non-scaling-stroke" d="M4 4 h8 v8 h-8 z" stroke="currentColor" />
      </svg>
    )
  }
}

export const IconSearchOutlineRegular = stubIcon('search')
export const IconChevronLeftOutlineRegular = stubIcon('chevronLeft')
export const IconChevronDownOutlineRegular = stubIcon('chevronDown')
export const IconChevronRightOutlineRegular = stubIcon('chevronRight')
export const IconChevronsUpDownOutlineRegular = stubIcon('sort')
export const IconFolderOpenOutlineRegular = stubIcon('folder')
export const IconCheckOutlineRegular = stubIcon('check')
export const IconCloseOutlineRegular = stubIcon('x')
export const IconPlusOutlineRegular = stubIcon('plus')
export const IconRefreshOutlineRegular = stubIcon('refresh')
export const IconWarningTriangleOutlineRegular = stubIcon('alert')
export const IconSettingsOutlineRegular = stubIcon('settings')
export const IconSaveOutlineRegular = stubIcon('save')
export const IconTrashOutlineRegular = stubIcon('trash')

/** The host's file-type icon. */
export function FileTypeIcon(props: { path?: string; kind?: string; size?: number; className?: string }): JSX.Element {
  const size = props.size ?? 16
  const kind = props.kind ?? (String(props.path ?? '').toLowerCase().endsWith('.pdf') ? 'pdf' : 'file')
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      className={props.className}
      data-host-file-type={kind}
      aria-hidden="true"
      focusable="false"
    >
      <rect x="2.5" y="1.5" width="11" height="13" rx="1.5" stroke="currentColor" />
    </svg>
  )
}
