import { FieldTooltip } from '../../FieldTooltip/FieldTooltip.dist.js';
import { ToggleGroup } from '../../ToggleGroup/ToggleGroup.dist.js';
import icon_default from '../../node_modules/.pnpm/@wordpress_icons@21.2.1_@ty_30e5c96aacf363ba1ce3e30c8f873327/node_modules/@wordpress/icons/build-module/icon/index.dist.js';
import justify_center_default from '../../node_modules/.pnpm/@wordpress_icons@21.2.1_@ty_30e5c96aacf363ba1ce3e30c8f873327/node_modules/@wordpress/icons/build-module/library/justify-center.dist.js';
import justify_left_default from '../../node_modules/.pnpm/@wordpress_icons@21.2.1_@ty_30e5c96aacf363ba1ce3e30c8f873327/node_modules/@wordpress/icons/build-module/library/justify-left.dist.js';
import justify_right_default from '../../node_modules/.pnpm/@wordpress_icons@21.2.1_@ty_30e5c96aacf363ba1ce3e30c8f873327/node_modules/@wordpress/icons/build-module/library/justify-right.dist.js';

/* global wp */
const HorizontalAlignment = ({ attributes, setAttributes }) => {
    if (!attributes?.hAlign) {
        return null;
    }
    if (attributes.layout && attributes.layout === 'list') {
        return null;
    }
    return (wp.element.createElement(ToggleGroup, { label: wp.element.createElement(wp.element.Fragment, null,
            "Horizontal Alignment",
            wp.element.createElement(FieldTooltip, { tooltip: 'How to align the content if it does not take up the full width of the container' })), "aria-label": "Horizontal alignment", onChange: (value) => setAttributes({ hAlign: value }), value: attributes.hAlign, options: [
            { label: wp.element.createElement(icon_default, { icon: justify_left_default }), value: 'start', ariaLabel: 'Left' },
            { label: wp.element.createElement(icon_default, { icon: justify_center_default }), value: 'center', ariaLabel: 'Center' },
            { label: wp.element.createElement(icon_default, { icon: justify_right_default }), value: 'end', ariaLabel: 'Right' }
        ] }));
};

export { HorizontalAlignment };
//# sourceMappingURL=HorizontalAlignment.dist.js.map
