import '@wordpress/element';
import { jsx, Fragment } from 'react/jsx-runtime';

/**
* Creates development-only title validation helpers for overlay primitives.
*/
function createOverlayTitleValidation(componentName) {
	function useValidationContextProd() {
		return null;
	}
	const useValidationContext = useValidationContextProd;
	function ValidationProviderProd({ children }) {
		return /* @__PURE__ */ jsx(Fragment, { children });
	}
	return {
		ValidationProvider: ValidationProviderProd,
		useValidationContext
	};
}

export { createOverlayTitleValidation };
//# sourceMappingURL=create-overlay-title-validation.dist.js.map
