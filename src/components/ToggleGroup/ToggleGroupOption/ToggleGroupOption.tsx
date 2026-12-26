import { __experimentalToggleGroupControlOption } from '@wordpress/components';
// @ts-ignore
import type { ToggleGroupControlOptionProps } from '@wordpress/components/src/toggle-group-control/types';
import { type ReactNode } from 'react';

export type ToggleGroupOptionProps = ToggleGroupControlOptionProps & {
	label: string | ReactNode;
};

export function ToggleGroupOption({ label, value, showTooltip, ariaLabel, ...rest }: ToggleGroupOptionProps) {
	const ToggleGroupControlOption = __experimentalToggleGroupControlOption;

	return (
		<ToggleGroupControlOption
			label={label}
			value={value}
			showTooltip={showTooltip || typeof label !== 'string'}
			aria-label={ariaLabel}
			{...rest}
		/>
	);
}
