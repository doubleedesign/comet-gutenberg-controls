import { ToggleGroup } from '../../ToggleGroup/ToggleGroup.dist.js';
import icon_default from '../../node_modules/.pnpm/@wordpress_icons@21.2.1_@ty_30e5c96aacf363ba1ce3e30c8f873327/node_modules/@wordpress/icons/build-module/icon/index.dist.js';
import justify_bottom_default from '../../node_modules/.pnpm/@wordpress_icons@21.2.1_@ty_30e5c96aacf363ba1ce3e30c8f873327/node_modules/@wordpress/icons/build-module/library/justify-bottom.dist.js';
import justify_center_vertical_default from '../../node_modules/.pnpm/@wordpress_icons@21.2.1_@ty_30e5c96aacf363ba1ce3e30c8f873327/node_modules/@wordpress/icons/build-module/library/justify-center-vertical.dist.js';
import justify_top_default from '../../node_modules/.pnpm/@wordpress_icons@21.2.1_@ty_30e5c96aacf363ba1ce3e30c8f873327/node_modules/@wordpress/icons/build-module/library/justify-top.dist.js';

/* global wp */
const VerticalAlignment = ({ attributes, setAttributes }) => {
    // TODO: Use component defaults from comet JS object (which are set using the PHP global Config object). They should take precedence over block.json
    if (!attributes?.vAlign) {
        return null;
    }
    // We generally do not expect a component to support both "group layout" (grid or list) and vertical alignment
    if (attributes?.layout) {
        return null;
    }
    return (wp.element.createElement(ToggleGroup, { label: "Vertical alignment", onChange: (value) => setAttributes({ vAlign: value }), value: attributes.vAlign, options: [
            {
                label: wp.element.createElement(icon_default, { icon: justify_top_default }),
                value: 'start',
                ariaLabel: 'Top'
            },
            {
                label: wp.element.createElement(icon_default, { icon: justify_center_vertical_default }),
                value: 'center',
                ariaLabel: 'Middle'
            },
            {
                label: wp.element.createElement(icon_default, { icon: justify_bottom_default }),
                value: 'end',
                ariaLabel: 'Bottom'
            }
        ] }));
};

export { VerticalAlignment };
//# sourceMappingURL=VerticalAlignment.dist.js.map
