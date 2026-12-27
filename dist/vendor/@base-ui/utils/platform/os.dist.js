import { lowerPlatform, lowerUserAgent, maxTouchPoints } from './shared.dist.js';

// iPadOS 13+ reports `MacIntel` for `navigator.platform`; disambiguated via
// `maxTouchPoints` so iPad is classified as iOS, not macOS.
// https://github.com/mui/base-ui/issues/1309
/** iPhone, iPad (including iPadOS 13+ reporting as macOS), iPod. */
const ios = /^i(os$|p)/.test(lowerPlatform) || lowerPlatform === 'macintel' && maxTouchPoints > 1;

/** Android phones, tablets, and embedded Android browsers. */
const ANDROID_STRING = 'android';
const android = lowerPlatform === ANDROID_STRING || lowerUserAgent.includes(ANDROID_STRING);

/** macOS desktop. Excludes iPadOS, which reports as `MacIntel`. */
const mac = !ios && lowerPlatform.startsWith('mac');

/** Windows desktop. */
lowerPlatform.startsWith('win');

/** Any Apple OS (`mac || ios`). */
const apple = mac || ios;

export { android, apple, ios, mac };
//# sourceMappingURL=os.dist.js.map
