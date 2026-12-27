import { useId } from '../../utils/useId.dist.js';

/**
 * Wraps `useId` and prefixes generated `id`s with `base-ui-`
 * @param {string | undefined} idOverride overrides the generated id when provided
 * @returns {string | undefined}
 */
function useBaseUiId(idOverride) {
  return useId(idOverride, 'base-ui');
}

export { useBaseUiId };
//# sourceMappingURL=useBaseUiId.dist.js.map
