import { __module as shim } from '../../../_virtual/index2.dist.js';
import { __require as requireUseSyncExternalStoreShim_production } from '../cjs/use-sync-external-store-shim.production.dist.js';

var hasRequiredShim;

function requireShim () {
	if (hasRequiredShim) return shim.exports;
	hasRequiredShim = 1;

	{
	  shim.exports = requireUseSyncExternalStoreShim_production();
	}
	return shim.exports;
}

export { requireShim as __require };
//# sourceMappingURL=index.dist.js.map
