import { FieldTooltip } from './FieldTooltip';
import {  within } from 'storybook/test';

export default {
	title: 'Internals/FieldTooltip',
	component: FieldTooltip,
	globals: {
		// Set a small viewport width so we can test the tooltip positioning when it extends to the edge of the viewport
		viewport: { value: 'mobile1', isRotated: false },
	},
	args: {
		tooltip: 'The quick brown fox jumps over the lazy dog'
	},
	argTypes: {
		tooltip: {
			description: 'The text to show within the tooltip',
			control: { type: 'text' },
			table: {
				type: { summary: 'string' },
				defaultValue: { summary: '' },
			},
		}
	},
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const triggerButton = canvas.getByRole('button', { name: 'More information' });
		triggerButton.focus();
	},
};

export const Basic = {
	render: (args) => {
		return (
			// Plenty of space on both sides to centre the tooltip (the default/preferred behaviour)
			<div style={{ display: 'flex', justifyContent: 'center' }}>
				<FieldTooltip {...args} />
			</div>
		);
	}
};

export const NoSpillRight = {
	render: (args) => (
		<div style={{ display: 'flex', justifyContent: 'flex-end' }}>
			<FieldTooltip {...args} />
		</div>
	)
};

export const NoSpillLeft = {
};

export const NoSpillBottomCenter = {
	render: (args) => (
		<div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'center', height: '95dvh' }}>
			<FieldTooltip {...args} />
		</div>
	)
};

export const NoSpillBottomLeft = {
	render: (args) => (
		<div style={{ display: 'flex', alignItems: 'flex-end', height: '95dvh' }}>
			<FieldTooltip {...args} />
		</div>
	)
};

export const NoSpillBottomRight = {
	render: (args) => (
		<div style={{ display: 'flex', justifyContent: 'flex-end', alignItems: 'flex-end', height: '95dvh' }}>
			<FieldTooltip {...args} />
		</div>
	)
};