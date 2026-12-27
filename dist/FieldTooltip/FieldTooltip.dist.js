import icon_default from '../vendor/@wordpress/icons/build-module/icon/index.dist.js';
import help_default from '../vendor/@wordpress/icons/build-module/library/help.dist.js';
import { Root } from '../vendor/@wordpress/ui/build-module/popover/root.dist.js';
import { Trigger } from '../vendor/@wordpress/ui/build-module/popover/trigger.dist.js';
import { Popup } from '../vendor/@wordpress/ui/build-module/popover/popup.dist.js';
import { Portal } from '../vendor/@wordpress/ui/build-module/popover/portal.dist.js';
import { Arrow } from '../vendor/@wordpress/ui/build-module/popover/arrow.dist.js';
import { Description } from '../vendor/@wordpress/ui/build-module/popover/description.dist.js';

const { useState } = wp.element;const FieldTooltip = ({ tooltip }) => {
    const [container, setContainer] = useState(null);
    if (!tooltip) {
        return null;
    }
    return (wp.element.createElement("span", { className: "comet-field-tooltip", ref: setContainer },
        wp.element.createElement(Root, null,
            wp.element.createElement(Trigger, { openOnHover: true, delay: 200, closeDelay: 200, "aria-label": "More information" },
                wp.element.createElement(icon_default, { icon: help_default, size: 20 })),
            wp.element.createElement(Popup, { portal: wp.element.createElement(Portal, { container: container }), role: "tooltip" },
                wp.element.createElement(Arrow, null),
                wp.element.createElement(Description, null, tooltip)))));
};

export { FieldTooltip };
//# sourceMappingURL=FieldTooltip.dist.js.map
