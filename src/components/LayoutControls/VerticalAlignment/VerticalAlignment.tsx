/* global wp */
import { ToggleGroup } from '../../ToggleGroup/ToggleGroup';
import { Icon, justifyTop, justifyBottom, justifyCenterVertical } from '@wordpress/icons';

export const VerticalAlignment = ({ attributes, setAttributes }) => {
	// TODO: Use component defaults from comet JS object (which are set using the PHP global Config object). They should take precedence over block.json
	if (!attributes?.vAlign) {
		return null;
	}
	// We generally do not expect a component to support both "group layout" (grid or list) and vertical alignment
	if (attributes?.layout) {
		return null;
	}

	return (
		<ToggleGroup
			label="Vertical alignment"
			onChange={(value) => setAttributes({ vAlign: value })}
			value={attributes.vAlign}
			options={[
				{
					label: <Icon icon={justifyTop} />,
					value: 'start',
					ariaLabel: 'Top'
				},
				{
					label: <Icon icon={justifyCenterVertical} />,
					value: 'center',
					ariaLabel: 'Middle'
				},
				{
					label: <Icon icon={justifyBottom} />,
					value: 'end',
					ariaLabel: 'Bottom'
				}
			]}
		/>
	);
};
