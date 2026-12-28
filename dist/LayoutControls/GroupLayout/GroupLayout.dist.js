import { ToggleGroup } from '../../ToggleGroup/ToggleGroup.dist.js';
import icon_default from '../../vendor/@wordpress/icons/build-module/icon/index.dist.js';
import grid_default from '../../vendor/@wordpress/icons/build-module/library/grid.dist.js';
import post_list_default from '../../vendor/@wordpress/icons/build-module/library/post-list.dist.js';
import { ToggleSwitch } from '../../ToggleSwitch/ToggleSwitch.dist.js';

const GroupLayout = ({ attributes, setAttributes }) => {
    // TODO: Use component defaults from comet JS object (which are set using the PHP global Config object). They should take precedence over block.json
    if (!attributes?.layout) {
        return null;
    }
    return (wp.element.createElement(wp.element.Fragment, null,
        wp.element.createElement(ToggleGroup, { label: "Group layout", help: "Note: Items may stack on small viewports regardless of the layout selection.", onChange: (value) => setAttributes({ layout: value }), value: attributes.layout, options: [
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
            ] }),
        'withImages' in attributes && (wp.element.createElement(ToggleSwitch, { label: "Include featured images", checked: attributes.withImages, onChange: (value) => setAttributes({ withImages: value }) }))));
};

export { GroupLayout };
//# sourceMappingURL=GroupLayout.dist.js.map
