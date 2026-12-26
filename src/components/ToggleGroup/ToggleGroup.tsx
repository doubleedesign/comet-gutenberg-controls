import { __experimentalToggleGroupControl } from '@wordpress/components';
import {
	ToggleGroupControlOptionProps,
	ToggleGroupControlProps
	// @ts-ignore
} from '@wordpress/components/src/toggle-group-control/types';
import { ToggleGroupOption } from './ToggleGroupOption/ToggleGroupOption';
import { type ReactNode } from 'react';

export type ToggleGroupProps = ToggleGroupControlProps & {
	label: string | ReactNode;
	options: ToggleGroupControlOptionProps[];
};

export function ToggleGroup({ label, value, onChange, options, ...rest }: ToggleGroupProps) {
	const ToggleGroupControl = __experimentalToggleGroupControl;

	return (
		<ToggleGroupControl
			className="comet-toggle-group"
			isBlock
			label={label}
			onChange={onChange}
			value={value}
			{...rest}
		>
			{options.map((option) => (<ToggleGroupOption key={option.value} {...option} />))}
		</ToggleGroupControl>
	);
}
