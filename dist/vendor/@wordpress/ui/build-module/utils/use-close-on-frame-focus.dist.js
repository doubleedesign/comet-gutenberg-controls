import { useRef, useState, useEffect } from '@wordpress/element';

// packages/ui/src/utils/use-close-on-frame-focus.ts
/**
* Closes an open popup when focus moves into an iframe, such as the editor
* canvas. Presses inside an iframe never reach Base UI's outside press
* listeners: https://github.com/mui/base-ui/issues/5410.
*
* Spread the returned props onto the Base UI root.
*
* @param props              Root props.
* @param props.actionsRef   Consumer actions ref, if any.
* @param props.defaultOpen  Initial open state when uncontrolled.
* @param props.onOpenChange Consumer open change handler.
* @param props.open         Open state when controlled.
*/
function useCloseOnFrameFocus({ actionsRef, defaultOpen, onOpenChange, open }) {
	const ownActionsRef = useRef(null);
	const resolvedActionsRef = actionsRef ?? ownActionsRef;
	const [uncontrolledOpen, setUncontrolledOpen] = useState(defaultOpen ?? false);
	const isOpen = open ?? uncontrolledOpen;
	useEffect(() => {
		if (!isOpen) return;
		function closeOnFrameFocus() {
			if (document.hasFocus()) resolvedActionsRef.current?.close();
		}
		window.addEventListener("blur", closeOnFrameFocus);
		return () => window.removeEventListener("blur", closeOnFrameFocus);
	}, [isOpen, resolvedActionsRef]);
	return {
		actionsRef: resolvedActionsRef,
		onOpenChange(nextOpen, eventDetails) {
			onOpenChange?.(nextOpen, eventDetails);
			if (!eventDetails.isCanceled) setUncontrolledOpen(nextOpen);
		}
	};
}

export { useCloseOnFrameFocus };
//# sourceMappingURL=use-close-on-frame-focus.dist.js.map
