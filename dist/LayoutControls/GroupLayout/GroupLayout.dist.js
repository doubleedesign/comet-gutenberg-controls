import { ToggleGroup } from '../../ToggleGroup/ToggleGroup.dist.js';
import { Icon, postList, grid } from '@wordpress/icons';

const GroupLayout = ({ attributes, setAttributes }) => {
    // TODO: Use component defaults from comet JS object (which are set using the PHP global Config object). They should take precedence over block.json
    if (!attributes?.layout) {
        return null;
    }
    return (wp.element.createElement(ToggleGroup, { label: "Group layout", help: "Note: Items may stack on small viewports regardless of the layout selection.", onChange: (value) => setAttributes({ layout: value }), value: attributes.layout, options: [
            {
                label: wp.element.createElement(Icon, { icon: postList }),
                ariaLabel: 'List',
                value: 'list'
            },
            {
                label: wp.element.createElement(Icon, { icon: grid }),
                ariaLabel: 'Grid',
                value: 'grid'
            }
        ] }));
};

export { GroupLayout };
//# sourceMappingURL=GroupLayout.dist.js.map
