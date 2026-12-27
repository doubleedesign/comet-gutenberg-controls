import { EMPTY_OBJECT } from '../../utils/empty.dist.js';
import { DISABLED_TRANSITIONS_STYLE } from './constants.dist.js';

function getDisabledMountTransitionStyles(transitionStatus) {
  return transitionStatus === 'starting' ? DISABLED_TRANSITIONS_STYLE : EMPTY_OBJECT;
}

export { getDisabledMountTransitionStyles };
//# sourceMappingURL=getDisabledMountTransitionStyles.dist.js.map
