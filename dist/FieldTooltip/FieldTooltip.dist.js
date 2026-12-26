import { Popover } from '@wordpress/ui';
import { Icon, help } from '@wordpress/icons';

const { useState } = wp.element;const FieldTooltip = ({ tooltip }) => {
    const [container, setContainer] = useState(null);
    if (!tooltip) {
        return null;
    }
    return (wp.element.createElement("span", { className: "comet-field-tooltip", ref: setContainer },
        wp.element.createElement(Popover.Root, null,
            wp.element.createElement(Popover.Trigger, { openOnHover: true, delay: 200, closeDelay: 200, "aria-label": "More information" },
                wp.element.createElement(Icon, { icon: help, size: 20 })),
            wp.element.createElement(Popover.Popup, { portal: wp.element.createElement(Popover.Portal, { container: container }), role: "tooltip" },
                wp.element.createElement(Popover.Arrow, null),
                wp.element.createElement(Popover.Description, null, tooltip)))));
};

export { FieldTooltip };
//# sourceMappingURL=FieldTooltip.dist.js.map
