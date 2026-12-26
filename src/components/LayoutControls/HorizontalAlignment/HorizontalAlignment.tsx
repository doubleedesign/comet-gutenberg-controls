/* global wp */
import { FieldTooltip } from '../../FieldTooltip/FieldTooltip';
import { ToggleGroup } from '../../ToggleGroup/ToggleGroup';
import { Icon, justifyLeft, justifyCenter, justifyRight  } from '@wordpress/icons';

export const HorizontalAlignment = ({ attributes, setAttributes }) => {
	if (!attributes?.hAlign) {
		return null;
	}

	if (attributes.layout && attributes.layout === 'list') {
		return null;
	}

	return (
		<ToggleGroup
			label={
				<>
					Horizontal Alignment
					<FieldTooltip
						tooltip={'How to align the content if it does not take up the full width of the container'}
					/>
				</>
			}
			aria-label="Horizontal alignment"
			onChange={(value) => setAttributes({ hAlign: value })}
			value={attributes.hAlign}
			options={[
				{ label: <Icon icon={justifyLeft} />, value: 'start', ariaLabel: 'Left' },
				{ label: <Icon icon={justifyCenter} />, value: 'center', ariaLabel: 'Center' },
				{ label: <Icon icon={justifyRight} />, value: 'end', ariaLabel: 'Right' }
			]}
		/>
	);
};
