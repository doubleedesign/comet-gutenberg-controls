import { ToggleGroup, ToggleGroupProps } from './ToggleGroup';
import type { StoryObj, Meta } from '@storybook/react-webpack5';
import { useState } from '@wordpress/element';
import { action } from 'storybook/actions';
import { Icon, playlist, capturePhoto, pin, brush  } from '@wordpress/icons';

type Story = StoryObj<ToggleGroupProps>;

const meta: Meta<ToggleGroupProps> = {
	title: 'Internals/ToggleGroup',
	component: ToggleGroup,
	args: {
		label: 'Example toggle group',
		value: 'option-1',
		options: [
			{ label: 'Option 1', value: 'option-1' },
			{ label: 'Option 2', value: 'option-2' },
			{ label: 'Option 3', value: 'option-3' }
		]
	},
	render: function Wrapper(args) {
		const [value, setValue] = useState<string|undefined>('option-1');
		const onChange = (newValue?: string) => {
			setValue(newValue);
			action('onChange')(newValue);
		};

		return <ToggleGroup {...args} value={value} onChange={onChange}/>;
	}
};
export default meta;

export const Basic: Story = { };

export const Icons: Story = {
	args: {
		options: [
			{ label: <Icon icon={playlist} />, value: 'option-1' },
			{ label: <Icon icon={capturePhoto} />, value: 'option-2' },
			{ label: <Icon icon={pin} />, value: 'option-3' },
			{ label: <Icon icon={brush} />, value: 'option-4' }
		]
	}
};