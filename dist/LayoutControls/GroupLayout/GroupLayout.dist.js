import { ToggleGroup } from '../../ToggleGroup/ToggleGroup.dist.js';
import icon_default from '../../node_modules/.pnpm/@wordpress_icons@21.2.1_@ty_30e5c96aacf363ba1ce3e30c8f873327/node_modules/@wordpress/icons/build-module/icon/index.dist.js';
import grid_default from '../../node_modules/.pnpm/@wordpress_icons@21.2.1_@ty_30e5c96aacf363ba1ce3e30c8f873327/node_modules/@wordpress/icons/build-module/library/grid.dist.js';
import post_list_default from '../../node_modules/.pnpm/@wordpress_icons@21.2.1_@ty_30e5c96aacf363ba1ce3e30c8f873327/node_modules/@wordpress/icons/build-module/library/post-list.dist.js';

const GroupLayout = ({ attributes, setAttributes }) => {
    // TODO: Use component defaults from comet JS object (which are set using the PHP global Config object). They should take precedence over block.json
    if (!attributes?.layout) {
        return null;
    }
    return (wp.element.createElement(ToggleGroup, { label: "Group layout", help: "Note: Items may stack on small viewports regardless of the layout selection.", onChange: (value) => setAttributes({ layout: value }), value: attributes.layout, options: [
            {
                label: wp.element.createElement(icon_default, { icon: post_list_default }),
                ariaLabel: 'List',
                value: 'list'
            },
            {
                label: wp.element.createElement(icon_default, { icon: grid_default }),
                ariaLabel: 'Grid',
                value: 'grid'
            }
        ] }));
};

export { GroupLayout };
//# sourceMappingURL=GroupLayout.dist.js.map
