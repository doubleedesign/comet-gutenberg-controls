import { __module as withSelector } from '../../../_virtual/with-selector2.dist.js';
import { __require as requireWithSelector_production } from '../cjs/use-sync-external-store-shim/with-selector.production.dist.js';

var hasRequiredWithSelector;

function requireWithSelector () {
	if (hasRequiredWithSelector) return withSelector.exports;
	hasRequiredWithSelector = 1;

	{
	  withSelector.exports = requireWithSelector_production();
	}
	return withSelector.exports;
}

export { requireWithSelector as __require };
//# sourceMappingURL=with-selector.dist.js.map
