import { Icon, help } from '@wordpress/icons';
import { useRef, useState, useCallback } from '@wordpress/element';
import type { MouseEvent, KeyboardEvent, FocusEvent } from 'react';

type TriggerEvent = MouseEvent|KeyboardEvent|FocusEvent;

// TODO Maybe replace this with the "interest invoker" method when Firefox supports it.
// https://developer.mozilla.org/en-US/docs/Web/API/Popover_API/Using_interest_invokers
export const FieldTooltip = ({ tooltip }) => {
	const triggerRef = useRef<HTMLButtonElement>(null);
	const popoverRef = useRef<HTMLDivElement>(null);
	const contentRef = useRef<HTMLDivElement>(null);
	const [id] = useState(() => crypto.randomUUID());
	if (!tooltip) {
		return null;
	}

	const showTooltip = () => {
		if(!popoverRef.current) return;
		popoverRef.current.showPopover();
	};

	const hideTooltip = () => {
		if (!popoverRef.current) return;
		// Workaround for exit transition not working in Firefox
		popoverRef.current.setAttribute('aria-busy', 'true');

		setTimeout(() => {
			if (!popoverRef.current) return;
			popoverRef.current.hidePopover();
			popoverRef.current.removeAttribute('aria-busy');
		}, 400);
	};

	const toggleTooltip = useCallback((event: TriggerEvent) => {
		event.stopPropagation();
		if(!popoverRef.current) return;
		if(!contentRef.current) return;

		if(event.type === 'mouseenter' || event.type === 'keydown' && (event as KeyboardEvent).key === 'Enter') {
			event.preventDefault();
			showTooltip();
		}

		if(event.type === 'mouseleave' || event.type === 'keydown' && (event as KeyboardEvent).key === 'Escape') {
			event.preventDefault();
			hideTooltip();
		}

		if(event.type === 'focus') {
			event.preventDefault();
			showTooltip();
		}

		if(event.type === 'blur') {
			event.preventDefault();
			hideTooltip();
		}

		const tooltipFinalCss = window.getComputedStyle(popoverRef.current);
		const tooltipOnTop = tooltipFinalCss.positionArea === 'top' || tooltipFinalCss.positionArea === 'span-all top';
		contentRef.current.setAttribute('data-tooltip-position', tooltipOnTop ? 'top' : 'bottom');
	}, []);

	return (
		<span
			className="comet-field-tooltip"
			// Note: These events are on the span not the button so that you can hover over the tooltip content
			// without it disappearing because your mouse left the button.
			onMouseLeave={toggleTooltip}
		>
			<button
				ref={triggerRef}
				popovertarget={id}
				popovertargetaction="toggle"
				aria-label="More information"
				onMouseEnter={toggleTooltip}
				onFocus={toggleTooltip}
				onBlur={toggleTooltip}
				onKeyDown={toggleTooltip}
			>
				<Icon icon={help} size={20} />
			</button>
			<div
				ref={popoverRef}
				id={id}
				role="tooltip"
				popover="auto"
				className="comet-field-tooltip__content"
			>
				<div
					ref={contentRef}
					className="comet-field-tooltip__content__inner"
				>
					{tooltip}
				</div>
			</div>
		</span>
	);
};
