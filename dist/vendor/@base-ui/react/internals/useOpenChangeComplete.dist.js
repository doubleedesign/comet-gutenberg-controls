import * as React from 'react';
import { useStableCallback } from '../../utils/useStableCallback.dist.js';
import { useAnimationsFinished } from './useAnimationsFinished.dist.js';

/**
 * Calls the provided function when the CSS open/close animation or transition completes.
 */
function useOpenChangeComplete(parameters) {
  const {
    enabled = true,
    open,
    ref,
    batch,
    restartKey,
    onComplete: onCompleteParam
  } = parameters;
  const onComplete = useStableCallback(onCompleteParam);
  const runOnceAnimationsFinish = useAnimationsFinished(ref, open, batch);
  React.useEffect(() => {
    if (!enabled) {
      return undefined;
    }
    const abortController = new AbortController();
    runOnceAnimationsFinish(onComplete, abortController.signal);
    return () => {
      abortController.abort();
    };
  }, [enabled, open, onComplete, runOnceAnimationsFinish, restartKey]);
}

export { useOpenChangeComplete };
//# sourceMappingURL=useOpenChangeComplete.dist.js.map
