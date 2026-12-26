import { render, screen } from '@testing-library/react';
import { mockCometConfig } from '../../mocks/mock-comet-config';
import { ToggleSwitch } from './ToggleSwitch';

const mockSetAttributes = vi.fn();
const defaultProps = {
	name: 'comet/demo-block',
	attributes: {},
	setAttributes: mockSetAttributes
};

describe('ToggleSwitch', () => {
	beforeEach(() => {
		mockCometConfig();
	});

	afterEach(() => {
		// @ts-expect-error TS2551: Property comet does not exist on type Window & typeof globalThis.
		delete window.comet;
	});

	it('should render', () => {
		render(<ToggleSwitch {...defaultProps} />);

		const instance = screen.getByRole('label', { name: /ToggleSwitch/i });

		expect(instance).toBeVisible();
	});
});
