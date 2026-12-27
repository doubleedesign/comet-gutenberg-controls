import { useStableCallback } from '../../utils/useStableCallback.dist.js';

/**
 * Returns a stable setter for an optional id in a store, which also accepts an updater function.
 */
function useStoreIdSetter(store, key) {
  return useStableCallback(action => {
    const id = typeof action === 'function' ? action(store.state[key]) : action;
    store.set(key, id);
  });
}

export { useStoreIdSetter };
//# sourceMappingURL=useStoreIdSetter.dist.js.map
