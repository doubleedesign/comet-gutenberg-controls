import { DirectionProvider } from '../utils/direction-provider.dist.js';
import { useCloseOnFrameFocus } from '../utils/use-close-on-frame-focus.dist.js';
import { jsx } from 'react/jsx-runtime';
import { PopoverRoot } from '../../../../@base-ui/react/popover/root/PopoverRoot.dist.js';

// packages/ui/src/popover/root.tsx
/**
* An accessible popup anchored to a trigger element.
*
* Popover renders ARIA-compliant floating content that appears next to its
* trigger. It can contain interactive content such as form controls, menus,
* and rich descriptions.
*
* Compose the compound components to build a popover:
*
* - `Popover.Root` — provides open state and context to all sub-components.
* - `Popover.Trigger` — the button that toggles the popup.
* - `Popover.Popup` — the floating container. Portals by default or via
*   `portal={ <Popover.Portal /> }`, and is positioned by default or via
*   `positioner={ <Popover.Positioner /> }`.
* - `Popover.Positioner` — controls placement, alignment, offset, collision
*   behavior, and anchor for the floating content.
* - `Popover.Arrow` — an optional arrow pointing toward the anchor.
* - `Popover.Title` — **required** heading that labels the popover for
*   accessibility (can be visually hidden).
* - `Popover.Description` — optional paragraph linked via `aria-describedby`.
* - `Popover.Close` — a button that closes the popover when clicked.
*   **Required** when `modal` is `true` or `'trap-focus'` so that focus
*   can cycle correctly and the user can dismiss the popover.
*/
function Root(props) {
	const frameFocusProps = useCloseOnFrameFocus(props);
	return /* @__PURE__ */ jsx(DirectionProvider, { children: /* @__PURE__ */ jsx(PopoverRoot, {
		...props,
		...frameFocusProps
	}) });
}

export { Root };
//# sourceMappingURL=root.dist.js.map
