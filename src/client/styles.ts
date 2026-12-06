/**
 * Stylesheet for the right-sidebar tab, injected once per application.
 *
 * Follows the DSH host: every color/radius/font reads a `--dsw-*` alias
 * variable (theme + host style variables propagate); only the radius and the
 * font tokens carry a fallback, because the host always publishes the colors.
 * Layout is a flex column that works at right-pane width (~280px) and in
 * fullscreen; controls keep the host's own focus ring and full keyboard
 * reachability.
 *
 * @module @hanxu131/dsh-zotero/client/styles
 */

export const CSS = String.raw`
.dshZot {
  display: flex;
  flex-direction: column;
  height: 100%;
  min-height: 0;
  font: var(--dsw-font-xs-13, 13px/20px var(--dsw-font-family, inherit));
  color: var(--dsw-alias-label-primary);
  background: var(--dsw-alias-bg-base);
  /* Anchor for the narrow/wide pane container queries below. Inline-size
     containment only: the flex column's own layout is unchanged. Hosts
     without container query support keep the full-width layout. */
  container-type: inline-size;
  container-name: zot;
}
.dshZot * { box-sizing: border-box; }

/* The host paints the focus ring (ui-theme focus.css): only the colour and
   the width are declared here, so the host keeps its own ring geometry. */
.dshZot :focus-visible {
  outline-color: var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary));
  outline-width: var(--dsw-focus-ring-width, 2px);
}

/* Buttons are reset here; the shared button syntax lives in the .dshZotBtn
   rules below and outranks this reset (two classes beat class + type). */
.dshZot button { font: inherit; color: inherit; background: none; border: none; cursor: pointer; }
.dshZot button:disabled { cursor: default; opacity: 0.45; }
.dshZotIcon { flex: none; vertical-align: -2px; }

/* --- buttons ------------------------------------------------------- */
/* One syntax for every button in the tab. The rules are scoped with
   ".dshZot " so they outrank the generic button reset above. */
.dshZot .dshZotBtn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  height: 28px;
  padding: 0 10px;
  border: none;
  border-radius: var(--dsw-radius-sm, 8px);
  background: transparent;
  color: var(--dsw-alias-label-primary);
  font: var(--dsw-font-xs-13, 13px/20px var(--dsw-font-family, inherit));
  white-space: nowrap;
  transition: background-color 120ms ease, color 120ms ease;
}
@media (hover: hover) {
  .dshZot .dshZotBtn:hover:not(:disabled) { background: var(--dsw-alias-interactive-bg-hover); }
}
.dshZot .dshZotBtn:active:not(:disabled) { background: var(--dsw-alias-interactive-bg-active); }
.dshZot .dshZotBtn:disabled { opacity: 0.45; cursor: default; }

/* Selected / expanded: the stronger tint, primary text. The host marks its
   current rows the same way (tint only); a brand-coloured label on the tint
   only reaches 3.8:1 at 13px, so the label stays primary. */
.dshZot .dshZotBtn.dshZotActive,
.dshZot .dshZotBtn[aria-pressed='true'],
.dshZot .dshZotBtn[aria-expanded='true'] {
  background: var(--dsw-alias-interactive-bg-active);
  color: var(--dsw-alias-label-primary);
}
@media (hover: hover) {
  .dshZot .dshZotBtn.dshZotActive:hover:not(:disabled),
  .dshZot .dshZotBtn[aria-pressed='true']:hover:not(:disabled),
  .dshZot .dshZotBtn[aria-expanded='true']:hover:not(:disabled) { background: var(--dsw-alias-interactive-bg-active); }
}

/* Busy: the icon spins while the action runs. */
.dshZot .dshZotBtn[aria-busy='true'] .dshZotIcon { animation: dshZotSpin 900ms linear infinite; }
@keyframes dshZotSpin { to { transform: rotate(360deg); } }

/* Primary: the one filled button. Its hover/active rules come after the
   generic ones so they win at equal specificity. */
.dshZot .dshZotPrimary {
  background: var(--dsw-alias-button-primary-fill);
  color: var(--dsw-alias-label-primary-foreground);
}
@media (hover: hover) {
  .dshZot .dshZotPrimary:hover:not(:disabled) { background: var(--dsw-alias-button-primary-hover); }
}
.dshZot .dshZotPrimary:active:not(:disabled) { background: var(--dsw-alias-button-primary-hover); }

/* Retry: the error state's escape hatch. A hairline border keeps it readable
   on the error tint; the hover tint comes from the shared button rule. */
.dshZot .dshZotBtn.dshZotRetry {
  border: 0.5px solid var(--dsw-alias-border-l4);
  background: var(--dsw-alias-bg-layer-1);
}
@media (hover: hover) {
  .dshZot .dshZotBtn.dshZotRetry:hover:not(:disabled) { background: var(--dsw-alias-interactive-bg-hover); }
}

/* Ghost: no fill of its own, the shared hover tint still applies. */
.dshZot .dshZotGhost { background: transparent; border-color: transparent; }

/* Icon-only: a square cell with a 16px glyph. */
.dshZot .dshZotIconOnly { width: 28px; height: 28px; padding: 0; }
.dshZot .dshZotIconOnly .dshZotIcon { width: 16px; height: 16px; }

/* Text link: no cell, an underlined label. */
.dshZot .dshZotLink {
  height: auto;
  padding: 0;
  background: transparent;
  color: var(--dsw-alias-label-secondary);
  font: var(--dsw-font-xs-13, 13px/20px var(--dsw-font-family, inherit));
  text-decoration: underline;
}

/* --- bars ---------------------------------------------------------- */
.dshZotBar {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 6px 10px;
  border-bottom: 0.5px solid var(--dsw-alias-border-l3);
  flex: none;
  min-height: 36px;
  flex-wrap: wrap;
}
.dshZotBack {
  display: inline-flex;
  align-items: center;
  gap: 2px;
  padding: 4px 6px 4px 2px;
  border-radius: var(--dsw-radius-sm, 8px);
  font: var(--dsw-font-xs-13, 13px/20px var(--dsw-font-family, inherit));
  color: var(--dsw-alias-label-secondary);
}
@media (hover: hover) {
  .dshZot .dshZotBack:hover { background: var(--dsw-alias-interactive-bg-hover); }
}
.dshZotBarTitle {
  font: var(--dsw-font-xs-13, 13px/20px var(--dsw-font-family, inherit));
  color: var(--dsw-alias-label-secondary);
  min-width: 0;
}
.dshZotStrong {
  font: var(--dsw-font-s-strong-14, 500 14px/22px var(--dsw-font-family, inherit));
  color: var(--dsw-alias-label-primary);
}
.dshZotGrow { flex: 1 1 0; min-width: 0; }
.dshZotCount {
  font: var(--dsw-font-xxs-12, 12px/18px var(--dsw-font-family, inherit));
  color: var(--dsw-alias-label-secondary);
  white-space: nowrap;
}

/* --- search -------------------------------------------------------- */
/* The search row only separates: the shared .dshZotField container owns
   the surface, the border and the focus colour (host search-box shape). */
.dshZotSearch {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 10px 6px;
  border-bottom: 0.5px solid var(--dsw-alias-border-l3);
  flex: none;
}
.dshZotSearch .dshZotField { flex: 1 1 auto; min-width: 0; color: var(--dsw-alias-label-secondary); }
.dshZotSearch .dshZotField > .dshZotIcon { flex: none; color: var(--dsw-alias-label-secondary); }
.dshZotSearch input[type="search"]::placeholder { color: var(--dsw-alias-label-secondary); }
.dshZotSearch input[type="search"]::-webkit-search-cancel-button { display: none; }
/* The toggle reuses the shared checkbox box; only the label is local. */
.dshZotToggle {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font: var(--dsw-font-xs-13, 13px/20px var(--dsw-font-family, inherit));
  color: var(--dsw-alias-label-secondary);
  white-space: nowrap;
  cursor: pointer;
}
.dshZotToggle.checked { color: var(--dsw-alias-label-primary); }
.dshZotToggle .dshZotCheck { margin-top: 0; }

/* The shared field container: the inner control is transparent, the
   container owns the border and the focus colour (host search-box shape). */
.dshZotField {
  display: flex;
  align-items: center;
  gap: 6px;
  height: 32px;
  padding: 0 8px;
  background: var(--dsw-alias-bg-layer-1);
  border: 0.5px solid var(--dsw-alias-border-l4);
  border-radius: var(--dsw-radius-md, 12px);
}
.dshZotField:focus-within { border-color: var(--dsw-alias-state-business-primary); }
.dshZotField input {
  flex: 1 1 auto;
  min-width: 0;
  height: 100%;
  padding: 0;
  background: transparent;
  border: none;
  outline: none;
  color: var(--dsw-alias-label-primary);
  font: var(--dsw-font-xs-13, 13px/20px var(--dsw-font-family, inherit));
}
.dshZotField input::placeholder { color: var(--dsw-alias-label-secondary); }
.dshZotField input::-webkit-search-cancel-button { display: none; }

/* Touch devices: 16px keeps iOS from zooming the page when the field
   takes focus (same rule as the host search box). */
@media (pointer: coarse) {
  .dshZotField input { font-size: 16px; }
}

/* --- menus --------------------------------------------------------- */
.dshZotMenuAnchor { position: relative; display: inline-flex; }
.dshZotScopeBtn { max-width: 100%; }
/* Host menu surface: the same fill, blur, radius, elevation and scrollbar
   geometry as the host menu (values verified against the host skin). */
.dshZotMenu {
  position: absolute;
  top: calc(100% + 4px);
  left: 0;
  z-index: 20;
  min-width: 220px;
  max-width: min(320px, calc(100% - 16px));
  max-height: 60vh;
  overflow: auto;
  background: var(--dsw-specific-menu);
  backdrop-filter: var(--dsw-menu-backdrop-filter);
  border: 0;
  border-radius: var(--dsw-radius-lg, 16px);
  --dsw-elevation-stroke-color: var(--dsw-alias-border-l1);
  box-shadow: var(--dsw-elevation-prominent);
  --dsh-scrollbar-thumb: var(--dsw-alias-scrollbar-bg-l2);
  --dsh-scrollbar-thumb-hover: var(--dsw-alias-scrollbar-hover-l2);
  --dsh-scrollbar-width: 6px;
  --dsh-scrollbar-thumb-border: 2px;
  --dsh-scrollbar-track-margin: 12px;
  padding: 4px;
}
.dshZotMenu.right { left: auto; right: 0; }
.dshZotMenuLabel {
  min-height: 23px;
  padding: 5px 8px 2px;
  font-size: 11px;
  font-weight: 500;
  line-height: 16px;
  color: var(--dsw-alias-label-secondary);
}
.dshZotMenuSep { height: 1px; margin: 4px 2px; background: var(--dsw-alias-border-l1); }
.dshZotMenuRow {
  display: flex;
  align-items: center;
  gap: 4px;
  min-height: 34px;
  padding: 0 4px 0 0;
  border-radius: var(--dsw-radius-md, 12px);
}
@media (hover: hover) {
  .dshZotMenuRow:hover { background: var(--dsw-alias-interactive-bg-hover); }
}
.dshZotMenuRow.current { background: var(--dsw-alias-interactive-bg-active); }
.dshZotTwisty { width: 18px; height: 24px; display: inline-flex; align-items: center; justify-content: center; flex: none; color: var(--dsw-alias-label-secondary); }
.dshZotMenuPick {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  flex: 1 1 auto;
  min-width: 0;
  min-height: 34px;
  padding: 6px 8px;
  font: var(--dsw-font-xs-13, 13px/20px var(--dsw-font-family, inherit));
  color: var(--dsw-alias-label-primary);
  text-align: left;
  border-radius: var(--dsw-radius-md, 12px);
}
.dshZotMenuName { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.dshZotMenuCheck { width: 14px; display: inline-flex; flex: none; }
.dshZotMenuCount {
  font: var(--dsw-font-xxs-12, 12px/18px var(--dsw-font-family, inherit));
  color: var(--dsw-alias-label-secondary);
  margin-left: auto;
}

/* --- item list ------------------------------------------------------ */
.dshZotScroll {
  flex: 1 1 0;
  min-height: 0;
  overflow-y: auto;
  overscroll-behavior: contain;
  /* Scrollbar geometry only: the host skin paints the thumb, and declaring
     scrollbar-width/scrollbar-color here would disable its WebKit rules. */
  --dsh-scrollbar-width: 6px;
  --dsh-scrollbar-thumb-border: 2px;
  --dsh-scrollbar-track-margin: 12px;
}
/* Rows sit tight against each other: the row radius plus the hover tint
   are the separator, no rules between them. */
.dshZotList {
  list-style: none;
  margin: 0;
  padding: 4px 6px 8px;
  display: flex;
  flex-direction: column;
  gap: 1px;
}
.dshZotRow {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  padding: 5px 10px;
  border-radius: var(--dsw-radius-md, 12px);
}
@media (hover: hover) {
  .dshZotRow:hover { background: var(--dsw-alias-interactive-bg-hover); }
  .dshZotRow.selected:hover { background: var(--dsw-alias-interactive-bg-active); }
}
.dshZotRow.selected { background: var(--dsw-alias-interactive-bg-active); }
/* One box for <input type="checkbox"> and <button role="checkbox">. */
.dshZot .dshZotCheck {
  flex: none;
  width: 16px;
  height: 16px;
  margin-top: 2px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0;
  border: 1px solid var(--dsw-alias-border-l4);
  border-radius: var(--dsw-radius-xs, 4px);
  background: transparent;
  color: var(--dsw-alias-label-primary-foreground);
}
.dshZot .dshZotCheck[aria-checked='true'],
.dshZot .dshZotCheck:checked {
  background: var(--dsw-alias-brand-primary);
  border-color: var(--dsw-alias-brand-primary);
}
@media (hover: hover) {
  .dshZot .dshZotCheck:hover:not([aria-checked='true']):not(:checked) {
    border-color: var(--dsw-alias-border-selected);
  }
}
.dshZot .dshZotCheck:disabled { opacity: 0.45; }
.dshZot .dshZotCheck .dshZotIcon { width: 12px; height: 12px; }
input.dshZotCheck[type="checkbox"] { appearance: none; -webkit-appearance: none; margin: 0; }
/* The row checkbox stays 16px wide; the ::before overlay grows the hit
   area past 24px without changing the drawing. */
.dshZotRow > .dshZotCheck { position: relative; margin-top: 3px; }
.dshZotRow > .dshZotCheck::before { content: ''; position: absolute; inset: -6px -4px; }
.dshZotRowMain {
  display: flex;
  flex-direction: column;
  gap: 2px;
  flex: 1 1 0;
  min-width: 0;
  padding: 0;
  text-align: left;
  border-radius: var(--dsw-radius-sm, 8px);
}
.dshZotRowTitle {
  font: var(--dsw-font-s-strong-14, 500 14px/22px var(--dsw-font-family, inherit));
  color: var(--dsw-alias-label-primary);
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  text-wrap: pretty;
}
.dshZotRowMeta {
  display: flex;
  gap: 6px;
  min-width: 0;
  font: var(--dsw-font-xxs-12, 12px/18px var(--dsw-font-family, inherit));
  color: var(--dsw-alias-label-secondary);
}
.dshZotRowType { flex: none; }
.dshZotRowMetaText { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
/* The PDF entry is a plain icon button (host file-type glyph when present). */
.dshZot .dshZotPdfChip {
  flex: none;
  align-self: flex-start;
  margin-top: -3px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  padding: 0;
  border: 0;
  border-radius: var(--dsw-radius-sm, 8px);
  background: transparent;
  color: var(--dsw-alias-label-secondary);
}
@media (hover: hover) {
  .dshZot .dshZotPdfChip:hover { background: var(--dsw-alias-interactive-bg-hover); color: var(--dsw-alias-label-primary); }
}
.dshZotMore { display: flex; justify-content: center; padding: 8px 0 12px; }

/* --- selection bar --------------------------------------------------- */
.dshZotSelectionBar {
  flex: none;
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 8px 10px;
  border-top: 0.5px solid var(--dsw-alias-border-l3);
  background: var(--dsw-alias-bg-base);
  /* Sticks to the bottom of the scroll area: the multi-select actions stay
     reachable while the list scrolls behind them. */
  position: sticky;
  bottom: 0;
  z-index: 2;
}
.dshZotSelectionRow { display: flex; align-items: center; gap: 6px; }

/* --- ask box --------------------------------------------------------- */
.dshZotAskBox { display: flex; flex-direction: column; gap: 6px; }
.dshZotAskBox textarea {
  width: 100%;
  min-height: 56px;
  padding: 6px 8px;
  border: 0.5px solid var(--dsw-alias-border-l4);
  border-radius: var(--dsw-radius-md, 12px);
  background: var(--dsw-alias-bg-layer-1);
  color: var(--dsw-alias-label-primary);
  font: var(--dsw-font-xs-13, 13px/20px var(--dsw-font-family, inherit));
  outline: none;
  resize: vertical;
}
.dshZotAskBox textarea:focus-visible {
  outline: none;
  border-color: var(--dsw-alias-state-business-primary);
}
.dshZotAskBox textarea::placeholder { color: var(--dsw-alias-label-secondary); }
.dshZotAskActions { display: flex; justify-content: flex-end; gap: 6px; }

/* --- empty / toast ---------------------------------------------------- */
.dshZotEmpty {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  padding: 32px 16px;
  font: var(--dsw-font-xs-13, 13px/20px var(--dsw-font-family, inherit));
  color: var(--dsw-alias-label-secondary);
  text-align: center;
}
/* The error box carries the message, not a caption: it fills the column and
   reads left-aligned so the raw error text stays legible. */
.dshZotEmpty .dshZotErrorBox { align-self: stretch; text-align: left; }
/* An overlay surface: the host's prominent elevation with the l1 hairline. */
.dshZotToast {
  position: absolute;
  left: 50%;
  bottom: 14px;
  transform: translateX(-50%);
  display: inline-flex;
  align-items: center;
  gap: 6px;
  max-width: 88%;
  padding: 6px 12px;
  border: none;
  border-radius: var(--dsw-radius-md, 12px);
  background: var(--dsw-alias-bg-overlay);
  color: var(--dsw-alias-label-primary);
  font: var(--dsw-font-xs-13, 13px/20px var(--dsw-font-family, inherit));
  --dsw-elevation-stroke-color: var(--dsw-alias-border-l1);
  box-shadow: var(--dsw-elevation-prominent);
  cursor: pointer;
  z-index: 30;
}
.dshZotToast.error { color: color-mix(in srgb, var(--dsw-alias-state-error-primary) 70%, var(--dsw-alias-label-primary)); }

/* --- detail ------------------------------------------------------------ */
.dshZotDetail { padding: 12px 14px 20px; display: flex; flex-direction: column; gap: 16px; }
.dshZotDetailTitle { margin: 0; font: var(--dsw-font-base-strong-16, 500 16px/24px var(--dsw-font-family, inherit)); color: var(--dsw-alias-label-primary); text-wrap: pretty; overflow-wrap: anywhere; }
.dshZotCreators { margin: 0; font: var(--dsw-font-xs-13, 13px/20px var(--dsw-font-family, inherit)); color: var(--dsw-alias-label-secondary); }
.dshZotActions { display: flex; gap: 6px; flex-wrap: wrap; }
.dshZotSection { border-top: 0.5px solid var(--dsw-alias-border-l2); padding-top: 12px; }
.dshZotSectionHead { display: flex; align-items: baseline; gap: 6px; margin: 0 0 8px; font: var(--dsw-font-xxs-strong-12, 500 12px/18px var(--dsw-font-family, inherit)); color: var(--dsw-alias-label-secondary); }
.dshZotAbstract { margin: 0; font: var(--dsw-font-xs-13, 13px/20px var(--dsw-font-family, inherit)); color: var(--dsw-alias-label-primary); white-space: pre-line; overflow-wrap: anywhere; }
.dshZotAbstract.clamped { overflow: hidden; display: -webkit-box; -webkit-line-clamp: 6; -webkit-box-orient: vertical; }
.dshZotFields { display: grid; grid-template-columns: repeat(auto-fill, minmax(260px, 1fr)); gap: 10px 16px; margin: 0; }
.dshZotFieldRow { display: flex; flex-direction: column; gap: 2px; min-width: 0; }
.dshZotFieldRow dt { font: var(--dsw-font-xxs-12, 12px/18px var(--dsw-font-family, inherit)); color: var(--dsw-alias-label-secondary); }
.dshZotFieldRow dd { margin: 0; font: var(--dsw-font-xs-13, 13px/20px var(--dsw-font-family, inherit)); color: var(--dsw-alias-label-primary); overflow-wrap: break-word; }
.dshZotChips { display: flex; flex-wrap: wrap; gap: 6px; }
.dshZotChip { display: inline-flex; align-items: center; gap: 4px; height: 24px; padding: 0 10px; border: 0.5px solid var(--dsw-alias-border-l2); border-radius: 999px; background: var(--dsw-alias-interactive-bg-hover); color: var(--dsw-alias-label-secondary); font: var(--dsw-font-xxs-12, 12px/18px var(--dsw-font-family, inherit)); }
@media (hover: hover) {
  /* The resting fill is the hover tint, so hovering steps up to the active tint. */
  .dshZotChip:hover:not(:disabled) { background: var(--dsw-alias-interactive-bg-active); }
}
.dshZotNote { border: 0.5px solid var(--dsw-alias-border-l3); border-radius: var(--dsw-radius-md, 12px); background: var(--dsw-alias-bg-layer-1); padding: 10px 12px; font: var(--dsw-font-xs-13, 13px/20px var(--dsw-font-family, inherit)); color: var(--dsw-alias-label-primary); }
.dshZotNote.clamped .dshZotNoteBody { overflow: hidden; display: -webkit-box; -webkit-line-clamp: 4; -webkit-box-orient: vertical; }
.dshZotNoteBody img { display: none; }
.dshZotNoteBody p { margin: 0 0 6px; }
.dshZotNoteBody p:last-child { margin-bottom: 0; }
.dshZotNoteBody a { color: var(--dsw-alias-link); }
.dshZotAttachments { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 2px; }
.dshZotAttachment { display: flex; align-items: center; gap: 8px; width: 100%; padding: 6px 8px; border-radius: var(--dsw-radius-md, 12px); text-align: left; color: inherit; }
@media (hover: hover) {
  .dshZotAttachment:hover:not(:disabled) { background: var(--dsw-alias-interactive-bg-hover); }
}
.dshZotAttachmentTitle { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font: var(--dsw-font-xs-13, 13px/20px var(--dsw-font-family, inherit)); }
.dshZotAttachmentKind { flex: none; font: var(--dsw-font-xxs-12, 12px/18px var(--dsw-font-family, inherit)); color: var(--dsw-alias-label-secondary); }

/* Annotation rows: ONE definition shared by the detail page and the reader
   sidebar (200px wide), so the quote/comment type scale never drifts. */
.dshZotAnnotations { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 2px; }
.dshZotAnnotation { display: flex; gap: 8px; width: 100%; padding: 6px 8px; border-radius: var(--dsw-radius-md, 12px); text-align: left; }
@media (hover: hover) {
  .dshZotAnnotation:hover:not(:disabled) { background: var(--dsw-alias-interactive-bg-hover); }
}
.dshZotSwatch { flex: none; width: 10px; height: 10px; border-radius: 3px; margin-top: 4px; border: 1px solid var(--dsw-alias-border-l2); }
.dshZotAnnotationBody { display: flex; flex-direction: column; gap: 2px; min-width: 0; }
.dshZotAnnotationQuote { font: var(--dsw-font-xxs-12, 12px/18px var(--dsw-font-family, inherit)); color: var(--dsw-alias-label-primary); display: -webkit-box; -webkit-line-clamp: 3; -webkit-box-orient: vertical; overflow: hidden; }
.dshZotAnnotationComment { font: var(--dsw-font-xxs-12, 12px/18px var(--dsw-font-family, inherit)); color: var(--dsw-alias-label-secondary); display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
.dshZotAnnotationPage { font: var(--dsw-font-xxs-12, 12px/18px var(--dsw-font-family, inherit)); color: var(--dsw-alias-label-secondary); }

/* --- setup / status ----------------------------------------------------- */
.dshZotSetup { flex: 1 1 auto; min-height: 0; overflow-y: auto; padding: 16px 14px 20px; display: flex; flex-direction: column; gap: 12px; }
.dshZotSetupHead { display: flex; align-items: center; gap: 10px; }
.dshZotSetupIcon { flex: none; width: 32px; height: 32px; display: flex; align-items: center; justify-content: center; border-radius: var(--dsw-radius-md, 12px); border: 0.5px solid var(--dsw-alias-border-l3); background: var(--dsw-alias-bg-layer-1); color: var(--dsw-alias-label-secondary); }
.dshZotSetupTitle { font: var(--dsw-font-s-strong-14, 500 14px/22px var(--dsw-font-family, inherit)); color: var(--dsw-alias-label-primary); }
/* The status line under the title: lamp + 12px secondary label. */
.dshZotSetupStatus { display: flex; align-items: center; gap: 6px; margin-top: 2px; font: var(--dsw-font-xxs-12, 12px/18px var(--dsw-font-family, inherit)); color: var(--dsw-alias-label-secondary); }
.dshZotSetupLead { margin: 0; font: var(--dsw-font-xs-13, 13px/20px var(--dsw-font-family, inherit)); color: var(--dsw-alias-label-secondary); }
.dshZotSetupCard { border: 0.5px solid var(--dsw-alias-settings-card-stroke); border-radius: var(--dsw-radius-xl, 20px); background: var(--dsw-alias-settings-card-fill); padding: 12px 16px; display: flex; flex-direction: column; gap: 8px; }
.dshZotSteps { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 8px; counter-reset: dshzot-step; }
.dshZotSteps li { display: flex; gap: 8px; font: var(--dsw-font-xs-13, 13px/20px var(--dsw-font-family, inherit)); color: var(--dsw-alias-label-primary); }
.dshZotSteps li::before { counter-increment: dshzot-step; content: counter(dshzot-step); flex: none; width: 18px; height: 18px; display: inline-flex; align-items: center; justify-content: center; border-radius: 999px; background: var(--dsw-alias-interactive-bg-active); color: var(--dsw-alias-label-secondary); font: var(--dsw-font-xxs-strong-12, 500 12px/18px var(--dsw-font-family, inherit)); margin-top: 1px; }
.dshZotSetupMeta { margin: 0; font: var(--dsw-font-xxs-12, 12px/18px var(--dsw-font-family, inherit)); color: var(--dsw-alias-label-secondary); overflow-wrap: anywhere; }
.dshZotSetupMeta code { font-family: var(--dsh-font-family-code-default, ui-monospace, monospace); font-size: 12px; }
.dshZotErrorBox {
  margin: 0;
  padding: 8px 10px;
  border: 0.5px solid color-mix(in srgb, var(--dsw-alias-state-error-primary) 30%, transparent);
  border-radius: var(--dsw-radius-md, 12px);
  background: color-mix(in srgb, var(--dsw-alias-state-error-primary) 10%, transparent);
  /* Pure error red is 3.8:1 on this tint at 13px; pulled toward the primary
     label colour it stays red and clears 4.5:1 in both themes. */
  color: color-mix(in srgb, var(--dsw-alias-state-error-primary) 70%, var(--dsw-alias-label-primary));
  font: var(--dsw-font-xs-13, 13px/20px var(--dsw-font-family, inherit));
  overflow-wrap: anywhere;
  white-space: pre-wrap;
}
/* The raw error text under the summary: 12px, secondary label, left-aligned. */
.dshZotErrorDetail {
  margin: 0;
  font: var(--dsw-font-xxs-12, 12px/18px var(--dsw-font-family, inherit));
  color: var(--dsw-alias-label-secondary);
  text-align: left;
  overflow-wrap: anywhere;
}
.dshZotLamp { flex: none; width: 8px; height: 8px; border-radius: 999px; background: var(--dsw-alias-state-idle-primary); }
.dshZotLamp.ok { background: var(--dsw-alias-state-success-primary); }
.dshZotLamp.bad { background: var(--dsw-alias-state-error-primary); }
.dshZotLamp.warn { background: var(--dsw-alias-state-warn-primary); }

/* --- connection indicator: top-bar pill + guidance strip ------------------ */
/* The tone resolves to a host state token on a scoped custom property; the
   pill and the strip stay on the neutral layer surface, only the dot carries
   the state colour (light and dark themes both come from the host palette). */
.dshZotStatus.ok { --dshZotState: var(--dsw-alias-state-success-primary); }
.dshZotStatus.warn { --dshZotState: var(--dsw-alias-state-warn-primary); }
.dshZotStatus.bad { --dshZotState: var(--dsw-alias-state-error-primary); }
.dshZotStripWrap.warn { --dshZotState: var(--dsw-alias-state-warn-primary); }
.dshZotStripWrap.bad { --dshZotState: var(--dsw-alias-state-error-primary); }

/* Pill: dot + 12px label. ".dshZot .dshZotStatus" outranks the generic
   ".dshZot button" reset so the fill and the radius survive. */
.dshZot .dshZotStatus {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  flex: none;
  height: 22px;
  padding: 0 8px 0 6px;
  border: 0;
  border-radius: 999px;
  background: var(--dsw-alias-bg-layer-1);
  color: var(--dsw-alias-label-secondary);
  font: var(--dsw-font-xxs-12, 12px/18px var(--dsw-font-family, inherit));
  white-space: nowrap;
}
@media (hover: hover) {
  .dshZot .dshZotStatus:hover { background: var(--dsw-alias-interactive-bg-hover); color: var(--dsw-alias-label-primary); }
}
.dshZotStatusDot {
  flex: none;
  width: 6px;
  height: 6px;
  border-radius: 999px;
  background: var(--dshZotState, currentColor);
}
.dshZotStatus.ok .dshZotStatusDot,
.dshZotStatusDot.ok { background: var(--dsw-alias-state-success-primary); }
.dshZotStatus.warn .dshZotStatusDot,
.dshZotStatusDot.warn { background: var(--dsw-alias-state-warn-primary); }
.dshZotStatus.bad .dshZotStatusDot,
.dshZotStatusDot.bad { background: var(--dsw-alias-state-error-primary); }
.dshZotStatusLabel { font: inherit; color: inherit; }

/* Strip: full-width row under the bar. Collapsed (height 0, out of the a11y
   tree) for ok; 160ms max-height transition, disabled under reduced motion. */
.dshZotStripWrap {
  flex: none;
  overflow: hidden;
  max-height: 0;
  opacity: 0;
  visibility: hidden;
  transition: max-height 160ms ease, opacity 140ms ease, visibility 0s linear 160ms;
}
.dshZotStripWrap.open {
  max-height: 132px;
  opacity: 1;
  visibility: visible;
  transition-delay: 0s, 0s, 0s;
}
.dshZotStrip {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 6px 10px;
  padding-left: 8px;
  background: var(--dsw-alias-bg-layer-1);
  border-bottom: 0.5px solid var(--dsw-alias-border-l3);
  /* The state colour the wrapper resolved (warn/bad) shows as a left rule;
     the 2px rule and the 8px padding keep the text on the same 10px edge. */
  border-left: 2px solid var(--dshZotState, transparent);
  font: var(--dsw-font-xxs-12, 12px/18px var(--dsw-font-family, inherit));
  color: var(--dsw-alias-label-primary);
}
.dshZotStripText {
  flex: 1 1 160px;
  min-width: 0;
  color: inherit;
}
.dshZotStripActions { display: flex; align-items: center; gap: 6px; margin-left: auto; flex: none; }
/* The strip buttons use the shared button syntax; only the width is local. */
.dshZot .dshZotStripBtn { min-width: 64px; }

/* Narrow panes drop the pill label (dot only; the native title still carries
   the full reason). Browsers without container queries keep the label. */
@container zot (max-width: 380px) {
  .dshZot .dshZotStatus { padding: 0; width: 22px; justify-content: center; background: none; border-color: transparent; }
  .dshZot .dshZotStatus .dshZotStatusLabel { display: none; }
}

@media (prefers-reduced-motion: reduce) {
  .dshZotStripWrap { transition: none; }
}

/* --- reader boundary --- */
.dshZotReader { padding: 16px 14px; display: flex; flex-direction: column; gap: 10px; }
.dshZotReaderNote { border: 0.5px dashed var(--dsw-alias-border-l3); border-radius: var(--dsw-radius-md, 12px); padding: 10px 12px; font: var(--dsw-font-xs-13, 13px/20px var(--dsw-font-family, inherit)); color: var(--dsw-alias-label-secondary); }

/* --- PDF reader (lazy chunk) --- */
.dshZotReaderFull { height: 100%; }
.dshZotReaderBody { display: flex; flex-direction: row; min-height: 0; flex: 1; }
.dshZotPager { display: inline-flex; align-items: center; gap: 4px; font: var(--dsw-font-xxs-12, 12px/18px var(--dsw-font-family, inherit)); color: var(--dsw-alias-label-secondary); }
.dshZotPager input { width: 44px; height: 24px; padding: 0 4px; text-align: center; border: 0.5px solid var(--dsw-alias-border-l4); border-radius: var(--dsw-radius-sm, 8px); background: var(--dsw-alias-bg-layer-1); color: var(--dsw-alias-label-primary); font: var(--dsw-font-xxs-12, 12px/18px var(--dsw-font-family, inherit)); font-variant-numeric: tabular-nums; outline: none; }
.dshZotPager input:focus-visible { border-color: var(--dsw-alias-state-business-primary); }
@media (pointer: coarse) { .dshZotPager input { font-size: 16px; } }
.dshZotZoom { min-width: 48px; font-variant-numeric: tabular-nums; }
.dshZotPages { position: relative; flex: 1; overflow: auto; min-width: 0; }
.dshZotPageStack { display: flex; flex-direction: column; align-items: center; gap: 12px; min-width: min-content; margin: 0 auto; padding-left: 12px; padding-right: 12px; }
.dshZotPage { position: relative; flex: none; background: #fff; --dsw-elevation-stroke-color: var(--dsw-alias-border-l2); box-shadow: var(--dsw-elevation-panel); }
.dshZotPage canvas { position: absolute; inset: 0; display: block; }
.dshZotPage canvas.dshZotPending { visibility: hidden; }
/* pdf.js text layer (class names on the container are ours; inner spans are pdf.js's) */
.dshZotTextLayer {
  position: absolute; text-align: initial; inset: 0; overflow: clip; opacity: 1; line-height: 1;
  -webkit-text-size-adjust: none; text-size-adjust: none; forced-color-adjust: none; transform-origin: 0 0;
  caret-color: CanvasText; z-index: 2;
  --min-font-size: 1;
  --text-scale-factor: calc(var(--total-scale-factor) * var(--min-font-size));
  --min-font-size-inv: calc(1 / var(--min-font-size));
}
.dshZotTextLayer :is(span, br) { color: transparent; position: absolute; white-space: pre; cursor: text; transform-origin: 0% 0%; user-select: text; }
.dshZotTextLayer > :not(.markedContent),
.dshZotTextLayer .markedContent span:not(.markedContent) {
  z-index: 1; --font-height: 0;
  font-size: calc(var(--text-scale-factor) * var(--font-height));
  --scale-x: 1; --rotate: 0deg;
  transform: rotate(var(--rotate)) scaleX(var(--scale-x)) scale(var(--min-font-size-inv));
}
.dshZotPage.dshZotOverMark .dshZotTextLayer :is(span, br) { cursor: pointer; }
.dshZotTextLayer .markedContent { display: contents; }
.dshZotTextLayer span[role="img"] { user-select: none; cursor: default; }
.dshZotTextLayer ::selection { background: rgba(0, 100, 255, 0.28); color: transparent; }
.dshZotTextLayer br::selection { background: transparent; }
.dshZotTextLayer .endOfContent { display: block; position: absolute; inset: 100% 0 0; z-index: 0; cursor: default; user-select: none; }
.dshZotMarks { position: absolute; inset: 0; z-index: 1; pointer-events: none; }
.dshZotMark {
  position: absolute; border: 0; padding: 0; margin: 0; pointer-events: none; mix-blend-mode: multiply;
  background: color-mix(in srgb, var(--mark) 45%, transparent); border-radius: 1px; cursor: pointer;
}
.dshZotMark_underline { background: none; border-bottom: 2px solid var(--mark); mix-blend-mode: normal; }
.dshZotMark_image, .dshZotMark_text { background: none; outline: 2px solid var(--mark); mix-blend-mode: normal; }
.dshZotMark_note { background: var(--mark); border-radius: 3px; mix-blend-mode: normal; box-shadow: 0 1px 2px rgba(0,0,0,0.3); }
.dshZotMark_agent { background: color-mix(in srgb, var(--mark) 32%, transparent); box-shadow: inset 0 -2px 0 color-mix(in srgb, var(--mark) 85%, #000); }
.dshZotMarkFocused { animation: dshZotPulse 1.2s ease-out 2; outline: 2px solid color-mix(in srgb, var(--mark) 80%, #000); outline-offset: 1px; }
.dshZotMarkBadge { position: absolute; left: -14px; top: -2px; font: var(--dsw-font-xxxs-11, 11px/14px var(--dsw-font-family, inherit)); color: color-mix(in srgb, var(--mark) 80%, #000); mix-blend-mode: normal; }
@keyframes dshZotPulse {
  0% { box-shadow: 0 0 0 0 color-mix(in srgb, var(--mark) 70%, transparent); }
  100% { box-shadow: 0 0 0 9px color-mix(in srgb, var(--mark) 0%, transparent); }
}
.dshZotFloatTools { position: absolute; z-index: 5; display: inline-flex; align-items: center; gap: 4px; padding: 4px; border: 0; border-radius: var(--dsw-radius-lg, 16px); background: var(--dsw-specific-menu); backdrop-filter: var(--dsw-menu-backdrop-filter); --dsw-elevation-stroke-color: var(--dsw-alias-border-l1); box-shadow: var(--dsw-elevation-prominent); }
.dshZotPopover { position: absolute; z-index: 6; width: min(280px, 92vw); display: flex; flex-direction: column; gap: 8px; padding: 10px 12px; border: 0; border-radius: var(--dsw-radius-lg, 16px); background: var(--dsw-specific-menu); backdrop-filter: var(--dsw-menu-backdrop-filter); --dsw-elevation-stroke-color: var(--dsw-alias-border-l1); box-shadow: var(--dsw-elevation-prominent); font: var(--dsw-font-xs-13, 13px/20px var(--dsw-font-family, inherit)); color: var(--dsw-alias-label-primary); }
.dshZotPopoverHead { display: flex; align-items: center; gap: 6px; }
.dshZotPopoverQuote { margin: 0; max-height: 96px; overflow: auto; font: var(--dsw-font-xxs-12, 12px/18px var(--dsw-font-family, inherit)); color: var(--dsw-alias-label-secondary); }
.dshZotPopoverComment { margin: 0; font: var(--dsw-font-xxs-12, 12px/18px var(--dsw-font-family, inherit)); color: var(--dsw-alias-label-secondary); }
.dshZotPopoverActions { display: flex; gap: 6px; align-items: center; justify-content: flex-end; }
.dshZotWho { display: inline-flex; align-items: center; gap: 4px; font: var(--dsw-font-xxs-strong-12, 500 12px/18px var(--dsw-font-family, inherit)); color: var(--dsw-alias-label-secondary); }
.dshZotWhoAgent { color: var(--dsw-alias-link); }
.dshZotMuted { color: var(--dsw-alias-label-secondary); }
.dshZotSmall { font: var(--dsw-font-xxs-12, 12px/18px var(--dsw-font-family, inherit)); }
.dshZotPad { padding: 8px 10px; }
.dshZotReaderSidebar { width: 220px; flex: none; border-left: 0.5px solid var(--dsw-alias-border-l3); overflow: auto; }
.dshZotReaderSidebarHead { padding: 8px 10px; font: var(--dsw-font-xxs-strong-12, 500 12px/18px var(--dsw-font-family, inherit)); color: var(--dsw-alias-label-secondary); border-bottom: 0.5px solid var(--dsw-alias-border-l3); }
.dshZotAnnotationList { list-style: none; margin: 0; padding: 4px; display: flex; flex-direction: column; gap: 2px; }
.dshZotAnnotationRow { display: flex; gap: 6px; width: 100%; text-align: left; padding: 6px; border-radius: var(--dsw-radius-md, 12px); align-items: flex-start; }
@media (hover: hover) { .dshZotAnnotationRow:hover:not(:disabled) { background: var(--dsw-alias-interactive-bg-hover); } }
.dshZotAnnotationAgent .dshZotSwatch { outline: 1px dashed var(--dsw-alias-border-l3); }
.dshZotAnnotationFocused { background: var(--dsw-alias-interactive-bg-active); }
/* .dshZotAnnotationBody / .dshZotAnnotationQuote / .dshZotAnnotationComment are
   defined once in the detail section above and shared with this sidebar. */
.dshZotProgress { width: 200px; height: 4px; border-radius: 2px; background: var(--dsw-alias-border-l2); overflow: hidden; margin-bottom: 8px; }
.dshZotProgress > div { height: 100%; background: var(--dsw-alias-brand-primary); }
.dshZotBanner { padding: 6px 12px; font: var(--dsw-font-xxs-12, 12px/18px var(--dsw-font-family, inherit)); border-top: 0.5px solid var(--dsw-alias-border-l3); background: var(--dsw-alias-bg-layer-1); color: var(--dsw-alias-label-secondary); }
.dshZotBannerWarn { background: color-mix(in srgb, var(--dsw-alias-state-warn-primary) 10%, transparent); color: var(--dsw-alias-label-primary); }

/* App root hosts the toast; keep positioning stable in both pane sizes.
   It is a flex column so the settings page (mounted outside .dshZot) can
   still fill the pane and scroll inside .dshZotSetup. */
.dshZotRoot { position: relative; height: 100%; min-height: 0; display: flex; flex-direction: column; }

/* --- motion + container queries ---------------------------------------- */
/* Reduced motion: the busy spinner and the button tint stop moving. */
@media (prefers-reduced-motion: reduce) {
  .dshZot .dshZotBtn[aria-busy='true'] .dshZotIcon { animation: none; }
  .dshZot .dshZotBtn,
  .dshZot .dshZotBack { transition: none; }
}

/* Narrow panes tighten the base-layer padding; wide panes breathe. */
@container zot (max-width: 380px) {
  .dshZotBar { padding-left: 8px; padding-right: 8px; }
  .dshZotSearch { padding-left: 8px; padding-right: 8px; }
  .dshZotToast { max-width: 96%; }
}
@container zot (min-width: 720px) {
  /* Bar, search row and strip keep full-width surfaces; their content moves
     onto the same 880px measure as the list/detail column, so the pane has one
     left edge. The reader's toolbar stays full width with its pages. */
  .dshZotBar,
  .dshZotSearch { padding-inline: max(16px, calc((100% - 880px) / 2)); }
  .dshZotStrip { padding-left: max(14px, calc((100% - 880px) / 2 - 2px)); padding-right: max(16px, calc((100% - 880px) / 2)); }
  .dshZotReaderFull .dshZotBar { padding-inline: 16px; }
  /* The long fields (URL / DOI / extra) get two grid columns so a token is
     not broken across the column edge. Narrow panes keep one column, where a
     span would create an implicit column and break the grid. */
  .dshZotFieldRow[data-field='url'],
  .dshZotFieldRow[data-field='DOI'],
  .dshZotFieldRow[data-field='extra'] { grid-column: span 2; }
  /* Wide panes keep a readable measure instead of running the full width. The
     reader's page stack is excluded: a zoomed page is wider than any measure
     and must stay scrollable from its left edge. */
  .dshZotScroll > :not(.dshZotPageStack),
  .dshZotSetup { max-width: 880px; margin-inline: auto; }
}

/* --- library list: loading skeleton + narrow pane ------------------------ */
/* Visually hidden text for assistive technology (clipped, not display:none). */
.dshZotSrOnly {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0 0 0 0);
  clip-path: inset(50%);
  white-space: nowrap;
  border: 0;
}
.dshZotSkeletonRow { pointer-events: none; }
.dshZotSkeletonRow > .dshZotCheck { background: var(--dsw-alias-bg-skeleton); border-color: transparent; }
.dshZotSkeletonBar {
  display: block;
  flex: none;
  height: 12px;
  border-radius: var(--dsw-radius-xs, 4px);
  background: var(--dsw-alias-bg-skeleton);
  animation: dshZotSkeletonPulse 2s cubic-bezier(0.36, 0, 0.64, 1) infinite;
}
@keyframes dshZotSkeletonPulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.6; }
}
@media (prefers-reduced-motion: reduce) {
  .dshZotSkeletonBar { animation: none; }
}

/* Narrow panes: tighter rows, a smaller PDF entry and a wrappable
   selection row. */
@container zot (max-width: 380px) {
  .dshZotRow { padding: 5px 6px; }
  .dshZot .dshZotPdfChip { width: 24px; height: 24px; }
  .dshZotSelectionRow { flex-wrap: wrap; }
}

/* --- message-side Zotero context card (ADR 0004) ------------------------ */
.dshZotCtxCard {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  max-width: 100%;
  padding: 0 6px;
  vertical-align: baseline;
  border: 0;
  border-radius: var(--dsw-radius-xs, 4px);
  background: color-mix(in srgb, var(--dsw-alias-state-business-primary) 10%, transparent);
  color: var(--dsw-alias-state-business-primary);
  font: inherit;
  font-size: 12px;
  line-height: 18px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  cursor: default;
}
@media (hover: hover) {
  .dshZotCtxCard:hover { background: color-mix(in srgb, var(--dsw-alias-state-business-primary) 16%, transparent); }
}
.dshZotCtxGlyph { flex: none; width: 12px; height: 12px; color: inherit; }
.dshZotCtxTitle { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.dshZotCtxRaw { color: inherit; overflow-wrap: anywhere; white-space: pre-wrap; }
.dshZotCtxFloat {
  position: fixed;
  z-index: 60;
  display: flex;
  flex-direction: column;
  gap: 4px;
  width: max-content;
  max-width: min(340px, calc(100vw - 16px));
  padding: 8px 10px;
  border: 0;
  border-radius: var(--dsw-radius-lg, 16px);
  background: var(--dsw-specific-menu);
  backdrop-filter: var(--dsw-menu-backdrop-filter);
  --dsw-elevation-stroke-color: var(--dsw-alias-border-l1);
  box-shadow: var(--dsw-elevation-prominent);
  color: var(--dsw-alias-label-primary);
  font: inherit;
  font-size: 12px;
  line-height: 18px;
  pointer-events: none;
}
.dshZotCtxFloatHead { font-weight: 500; color: var(--dsw-alias-label-primary); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.dshZotCtxFloatList { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 3px; }
.dshZotCtxFloatRow { max-width: 320px; color: var(--dsw-alias-label-secondary); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.dshZotCtxFloatMore { font-size: 12px; color: var(--dsw-alias-label-secondary); white-space: nowrap; }
`
