import { isHTMLElement, isElement } from '../../../../@floating-ui/utils/dist/floating-ui.utils.dom.dist.js';
import { contains, closest } from '../../../utils/shadowDom.dist.js';
import { FOCUSABLE_ATTRIBUTE, TYPEABLE_SELECTOR } from './constants.dist.js';
import { triggerDisabled } from '../../tooltip/trigger/TooltipTriggerDataAttributes.dist.js';

function isTargetInsideEnabledTrigger(target, triggerElements) {
  if (!isElement(target)) {
    return false;
  }
  const targetElement = target;
  if (triggerElements.hasElement(targetElement)) {
    return !targetElement.hasAttribute(triggerDisabled);
  }
  for (const [, trigger] of triggerElements.entries()) {
    if (contains(trigger, targetElement)) {
      return !trigger.hasAttribute(triggerDisabled);
    }
  }
  return false;
}
function isEventTargetWithin(event, node) {
  if (node == null) {
    return false;
  }
  if ('composedPath' in event) {
    return event.composedPath().includes(node);
  }

  // TS thinks `event` is of type never as it assumes all browsers support composedPath, but browsers without shadow dom don't
  const eventAgain = event;
  return eventAgain.target != null && contains(node, eventAgain.target);
}

// React also delivers events from portaled descendants outside the current target in the DOM.
function isEventFromCurrentTarget(event) {
  return event.target === event.currentTarget || isEventTargetWithin(event.nativeEvent, event.currentTarget);
}
function isRootElement(element) {
  return element.matches('html,body');
}
function isTypeableElement(element) {
  return isHTMLElement(element) && element.matches(TYPEABLE_SELECTOR);
}
function isInteractiveElement(element, boundary) {
  const interactiveElement = closest(element, `button,a[href],[role="button"],select,[tabindex]:not([tabindex="-1"]),${TYPEABLE_SELECTOR}`);
  if (!interactiveElement) {
    return false;
  }
  if (!boundary) {
    return true;
  }
  return interactiveElement !== boundary && contains(boundary, interactiveElement);
}
function isTypeableCombobox(element) {
  if (!element) {
    return false;
  }
  return element.getAttribute('role') === 'combobox' && isTypeableElement(element);
}
function getFloatingFocusElement(positionerElement) {
  if (!positionerElement) {
    return null;
  }
  // Try to find the element that has `{...getFloatingProps()}` spread on it.
  // This indicates the floating element is acting as a positioning wrapper, and
  // so focus should be managed on the child element with the event handlers and
  // aria props.
  return positionerElement.hasAttribute(FOCUSABLE_ATTRIBUTE) ? positionerElement : positionerElement.querySelector(`[${FOCUSABLE_ATTRIBUTE}]`) || positionerElement;
}

export { getFloatingFocusElement, isEventFromCurrentTarget, isEventTargetWithin, isInteractiveElement, isRootElement, isTargetInsideEnabledTrigger, isTypeableCombobox, isTypeableElement };
//# sourceMappingURL=element.dist.js.map
