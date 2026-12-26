import { ToggleSwitch, ToggleSwitchProps } from './ToggleSwitch';
import type { StoryObj, Meta } from '@storybook/react-webpack5';
import { useState } from '@wordpress/element';
import { action } from 'storybook/actions';

type Story = StoryObj<ToggleSwitchProps>;

const meta: Meta<ToggleSwitchProps> = {
	title: 'Internals/ToggleSwitch',
	component: ToggleSwitch,
	args: {
		checked: false,
		label: 'Toggle switch',
		onChange: (value) => console.log('onChange:', value),
	},
	render: function Wrapper(args) {
		const [isChecked, setIsChecked] = useState<boolean>(args.checked);
		const onChange = (newValue: boolean) => {
			setIsChecked(newValue);
			action('onChange')(newValue);
		};

		return <ToggleSwitch {...args} checked={isChecked} onChange={onChange}/>;
	}
};
export default meta;

export const Basic: Story = { };

export const WithTooltip: Story = {
	args: {
		tooltip: 'This is a tooltip for the toggle switch',
	}
};