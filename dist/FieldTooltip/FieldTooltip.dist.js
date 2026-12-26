import icon_default from '../node_modules/.pnpm/@wordpress_icons@21.2.1_@ty_30e5c96aacf363ba1ce3e30c8f873327/node_modules/@wordpress/icons/build-module/icon/index.dist.js';
import help_default from '../node_modules/.pnpm/@wordpress_icons@21.2.1_@ty_30e5c96aacf363ba1ce3e30c8f873327/node_modules/@wordpress/icons/build-module/library/help.dist.js';
import { Root } from '../node_modules/.pnpm/@wordpress_ui@0.29.1_@date-_8e763d9a4e6f8491d177132e44565eb8/node_modules/@wordpress/ui/build-module/popover/root.dist.js';
import { Trigger } from '../node_modules/.pnpm/@wordpress_ui@0.29.1_@date-_8e763d9a4e6f8491d177132e44565eb8/node_modules/@wordpress/ui/build-module/popover/trigger.dist.js';
import { Popup } from '../node_modules/.pnpm/@wordpress_ui@0.29.1_@date-_8e763d9a4e6f8491d177132e44565eb8/node_modules/@wordpress/ui/build-module/popover/popup.dist.js';
import { Portal } from '../node_modules/.pnpm/@wordpress_ui@0.29.1_@date-_8e763d9a4e6f8491d177132e44565eb8/node_modules/@wordpress/ui/build-module/popover/portal.dist.js';
import { Arrow } from '../node_modules/.pnpm/@wordpress_ui@0.29.1_@date-_8e763d9a4e6f8491d177132e44565eb8/node_modules/@wordpress/ui/build-module/popover/arrow.dist.js';
import { Description } from '../node_modules/.pnpm/@wordpress_ui@0.29.1_@date-_8e763d9a4e6f8491d177132e44565eb8/node_modules/@wordpress/ui/build-module/popover/description.dist.js';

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
