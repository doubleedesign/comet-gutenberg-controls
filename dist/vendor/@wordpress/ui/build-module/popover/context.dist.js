import { createOverlayTitleValidation } from '../utils/create-overlay-title-validation.dist.js';

// packages/ui/src/popover/context.tsx
const popoverTitleValidation = createOverlayTitleValidation();
/**
* Provider component that validates Popover.Title presence in development mode.
* In production, this component is a no-op and just renders children.
*/
const PopoverValidationProvider = popoverTitleValidation.ValidationProvider;

export { PopoverValidationProvider };
//# sourceMappingURL=context.dist.js.map
