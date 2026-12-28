import type { Config } from './types';

declare global {
	let comet: Config;

	interface Window {
		comet: Config;
	}
}

import 'react';

declare module 'react' {
	interface ButtonHTMLAttributes<T> extends HTMLAttributes<T> {
		popovertarget?: string;
		popovertargetaction?: 'hide' | 'show' | 'toggle';
	}
	interface HTMLAttributes<T> {
		popover?: 'auto' | 'manual' | boolean;
	}
}