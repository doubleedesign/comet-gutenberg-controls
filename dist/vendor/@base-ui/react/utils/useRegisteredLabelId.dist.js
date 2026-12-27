import { useIsoLayoutEffect } from '../../utils/useIsoLayoutEffect.dist.js';
import { useBaseUiId } from '../internals/useBaseUiId.dist.js';
import { resolveRenderedId } from '../internals/resolveRenderedId.dist.js';

function useRegisteredLabelId(props, setLabelId) {
  const defaultId = useBaseUiId(props.id);
  const id = resolveRenderedId(props, defaultId) || undefined;
  useIsoLayoutEffect(() => {
    // An id-less label releases only its own id, in the cleanup of its previous id.
    if (id === undefined) {
      return undefined;
    }
    setLabelId(id);
    return () => {
      setLabelId(currentId => currentId === id ? undefined : currentId);
    };
  }, [id, setLabelId]);
  return id;
}

export { useRegisteredLabelId };
//# sourceMappingURL=useRegisteredLabelId.dist.js.map
