import { NOOP } from '../../../../utils/empty.dist.js';

let rafId = 0;
function enqueueFocus(el, options) {
  const {
    preventScroll,
    sync,
    shouldFocus
  } = options;
  cancelAnimationFrame(rafId);
  function exec() {
    if (shouldFocus && !shouldFocus()) {
      return;
    }
    el?.focus({
      preventScroll
    });
  }
  if (sync) {
    exec();
    return NOOP;
  }
  const currentRafId = requestAnimationFrame(exec);
  rafId = currentRafId;
  return () => {
    if (rafId === currentRafId) {
      cancelAnimationFrame(currentRafId);
      rafId = 0;
    }
  };
}

export { enqueueFocus };
//# sourceMappingURL=enqueueFocus.dist.js.map
