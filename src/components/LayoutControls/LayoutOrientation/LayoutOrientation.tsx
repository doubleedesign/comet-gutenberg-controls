/* global wp */
import { ToggleGroup } from '../../ToggleGroup/ToggleGroup';
import { Icon, arrowRight, arrowDown } from '@wordpress/icons';

export const LayoutOrientation = ({ attributes, setAttributes }) => {
	if (!attributes?.orientation) {
		return null;
	}
	// We generally do not expect a component to support both "group layout" (grid or list) and orientation
	if (attributes?.layout) {
		return null;
	}

	return (
		<ToggleGroup
			label="Orientation"
			onChange={(value) => setAttributes({ orientation: value })}
			value={attributes.orientation}
			options={[
				{ label: <Icon icon={arrowRight}/>, ariaLabel: 'Horizontal', value: 'horizontal' },
				{ label: <Icon icon={arrowDown}/>, ariaLabel: 'Vertical', value: 'vertical' }
			]}
		/>
	);
};
