import { getComputedStyle } from '../../../../@floating-ui/utils/dist/floating-ui.utils.dom.dist.js';

function isHiddenByStyles(styles) {
  return styles.visibility === 'hidden' || styles.visibility === 'collapse';
}
function isElementVisible(element, styles = element ? getComputedStyle(element) : null) {
  if (!element || !element.isConnected || !styles || isHiddenByStyles(styles)) {
    return false;
  }
  if (typeof element.checkVisibility === 'function') {
    return element.checkVisibility();
  }
  return styles.display !== 'none' && styles.display !== 'contents';
}

export { isElementVisible, isHiddenByStyles };
//# sourceMappingURL=listIndex.dist.js.map
