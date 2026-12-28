import icon_default from '../vendor/@wordpress/icons/build-module/icon/index.dist.js';
import help_default from '../vendor/@wordpress/icons/build-module/library/help.dist.js';

const { useRef, useState, useCallback } = wp.element;// TODO Maybe replace this with the "interest invoker" method when Firefox supports it.
// https://developer.mozilla.org/en-US/docs/Web/API/Popover_API/Using_interest_invokers
const FieldTooltip = ({ tooltip }) => {
    const triggerRef = useRef(null);
    const popoverRef = useRef(null);
    const contentRef = useRef(null);
    const [id] = useState(() => crypto.randomUUID());
    if (!tooltip) {
        return null;
    }
    const showTooltip = () => {
        if (!popoverRef.current)
            return;
        popoverRef.current.showPopover();
    };
    const hideTooltip = () => {
        if (!popoverRef.current)
            return;
        // Workaround for exit transition not working in Firefox
        popoverRef.current.setAttribute('aria-busy', 'true');
        setTimeout(() => {
            if (!popoverRef.current)
                return;
            popoverRef.current.hidePopover();
            popoverRef.current.removeAttribute('aria-busy');
        }, 400);
    };
    const toggleTooltip = useCallback((event) => {
        event.stopPropagation();
        if (!popoverRef.current)
            return;
        if (!contentRef.current)
            return;
        if (event.type === 'mouseenter' || event.type === 'keydown' && event.key === 'Enter') {
            event.preventDefault();
            showTooltip();
        }
        if (event.type === 'mouseleave' || event.type === 'keydown' && event.key === 'Escape') {
            event.preventDefault();
            hideTooltip();
        }
        if (event.type === 'focus') {
            event.preventDefault();
            showTooltip();
        }
        if (event.type === 'blur') {
            event.preventDefault();
            hideTooltip();
        }
        const tooltipFinalCss = window.getComputedStyle(popoverRef.current);
        const tooltipOnTop = tooltipFinalCss.positionArea === 'top' || tooltipFinalCss.positionArea === 'span-all top';
        contentRef.current.setAttribute('data-tooltip-position', tooltipOnTop ? 'top' : 'bottom');
    }, []);
    return (wp.element.createElement("span", { className: "comet-field-tooltip", 
        // Note: These events are on the span not the button so that you can hover over the tooltip content
        // without it disappearing because your mouse left the button.
        onMouseLeave: toggleTooltip },
        wp.element.createElement("button", { ref: triggerRef, popovertarget: id, popovertargetaction: "toggle", "aria-label": "More information", onMouseEnter: toggleTooltip, onFocus: toggleTooltip, onBlur: toggleTooltip, onKeyDown: toggleTooltip },
            wp.element.createElement(icon_default, { icon: help_default, size: 20 })),
        wp.element.createElement("div", { ref: popoverRef, id: id, role: "tooltip", popover: "auto", className: "comet-field-tooltip__content" },
            wp.element.createElement("div", { ref: contentRef, className: "comet-field-tooltip__content__inner" }, tooltip))));
};

export { FieldTooltip };
//# sourceMappingURL=FieldTooltip.dist.js.map
