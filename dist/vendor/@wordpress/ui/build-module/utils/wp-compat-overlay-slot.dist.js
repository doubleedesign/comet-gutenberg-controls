import wp_compat_overlay_slot_module_default from './css/wp-compat-overlay-slot.module.css.dist.js';

// packages/ui/src/utils/wp-compat-overlay-slot.ts
/**
* Marker attribute on the compat overlay slot element.
*/
const WP_COMPAT_OVERLAY_SLOT_ATTRIBUTE = "data-wp-compat-overlay-slot";
function resolveOwnerDocument() {
	return typeof document === "undefined" ? null : document;
}
function isInWordPressEnvironment() {
	let topWp;
	try {
		topWp = window.top?.wp;
	} catch {}
	const wp = topWp ?? window.wp;
	return typeof wp?.components === "object" && wp.components !== null;
}
let cachedSlot = null;
function ensureSlotIsAccessible(element) {
	element.setAttribute("aria-hidden", "false");
	return element;
}
function createSlot(ownerDocument) {
	const element = ownerDocument.createElement("div");
	element.setAttribute(WP_COMPAT_OVERLAY_SLOT_ATTRIBUTE, "");
	element.classList.add(wp_compat_overlay_slot_module_default.slot);
	ownerDocument.body.appendChild(element);
	return element;
}
/**
* Returns the body-level compat overlay slot when the runtime opts in,
* lazily creating it on first call. Returns `undefined` otherwise — so the
* return value can be forwarded straight to a `container` prop, leaving the
* default portal container in effect.
*
* Two opt-in paths:
*
* - Auto-detected when `window.wp.components` is on the global — the
*   typical script-loader setup for WordPress plugins and admin screens.
* - Explicit, via `useEnableWpCompatOverlaySlot()` — for hosts that bundle
*   `@wordpress/components` (or only `@wordpress/ui`) directly rather than
*   relying on the global.
*
* The slot is a single `<div data-wp-compat-overlay-slot>` appended to the
* local document's body. Subsequent calls return the same element; if it's
* been removed it's recreated, and a slot created by another
* `@wordpress/ui` instance in the same document is adopted rather than
* duplicated.
*/
function getWpCompatOverlaySlot() {
	if (typeof window === "undefined") return;
	if (!isInWordPressEnvironment() && window.__wpUiCompatOverlaySlotEnabled !== true) return;
	const ownerDocument = resolveOwnerDocument();
	if (!ownerDocument || !ownerDocument.body) return;
	if (cachedSlot && cachedSlot.ownerDocument === ownerDocument && cachedSlot.isConnected) return ensureSlotIsAccessible(cachedSlot);
	const existing = ownerDocument.querySelector(`[${WP_COMPAT_OVERLAY_SLOT_ATTRIBUTE}]`);
	if (existing instanceof HTMLDivElement) {
		cachedSlot = ensureSlotIsAccessible(existing);
		return cachedSlot;
	}
	if (cachedSlot?.isConnected) cachedSlot.remove();
	cachedSlot = ensureSlotIsAccessible(createSlot(ownerDocument));
	return cachedSlot;
}

export { WP_COMPAT_OVERLAY_SLOT_ATTRIBUTE, getWpCompatOverlaySlot };
//# sourceMappingURL=wp-compat-overlay-slot.dist.js.map
