import { lowerUserAgent } from './shared.dist.js';

/** Running in jsdom or HappyDOM (used by unit tests). */
const jsdom = /jsdom|happydom/.test(lowerUserAgent);

export { jsdom };
//# sourceMappingURL=env.dist.js.map
