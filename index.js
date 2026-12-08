/*
 * slideUp, slideDown and slideToggle for plain DOM elements.
 *
 * 1.1.0 keeps the 1.0.x calls as they were: the same three exports, the same
 * arguments, the same defaults. What is new:
 *   - each call returns a Promise (true when the slide finished, false when
 *     another slide on the same element took over);
 *   - a second call on an element that is still sliding takes over from where
 *     it is, so a quick double click no longer leaves the element hidden;
 *   - slideDown gives the element its own padding and margin back;
 *   - an optional last argument, { reducedMotion: 'respect' }, makes the slide
 *     instant for a visitor who asked for reduced motion.
 */

const running = new WeakMap();
const SIDES = ['padding-top', 'padding-bottom', 'margin-top', 'margin-bottom'];
const TRANSITION = ['transition-duration', 'transition-property'];

const prefersReduced = () =>
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const time = (duration, options) => {
    const ms = Number(duration);
    if (options && options.reducedMotion === 'respect' && prefersReduced()) return 0;
    return Number.isFinite(ms) && ms > 0 ? ms : 0;
};

const clear = (target, properties) => properties.forEach((property) => target.style.removeProperty(property));

// Stop the slide that is running on this element, if any. Answers its direction.
const takeOver = (target) => {
    const current = running.get(target);
    if (!current) return null;
    window.clearTimeout(current.timer);
    running.delete(target);
    current.resolve(false);
    return current.direction;
};

const run = (target, direction, ms, done) =>
    new Promise((resolve) => {
        const timer = window.setTimeout(() => {
            running.delete(target);
            done();
            resolve(true);
        }, ms);
        running.set(target, { timer, direction, resolve });
    });

const slideUp = (target, duration = 500, options) => {
    const ms = time(duration, options);
    takeOver(target);
    target.style.transitionProperty = 'height, margin, padding';
    target.style.transitionDuration = `${ms}ms`;
    target.style.boxSizing = 'border-box';
    target.style.height = `${target.offsetHeight}px`;
    target.offsetHeight;
    target.style.overflow = 'hidden';
    target.style.height = 0;
    target.style.paddingTop = 0;
    target.style.paddingBottom = 0;
    target.style.marginTop = 0;
    target.style.marginBottom = 0;
    return run(target, 'up', ms, () => {
        target.style.display = 'none';
        clear(target, ['height', ...SIDES, 'overflow', ...TRANSITION]);
    });
};

const slideDown = (target, duration = 500, displayMode = 'block', options) => {
    const ms = time(duration, options);
    const interrupted = takeOver(target) !== null;

    // Where the slide starts: closed, or wherever the slide it takes over had got to.
    const computed = window.getComputedStyle(target);
    const from = interrupted
        ? { height: `${target.offsetHeight}px`, sides: SIDES.map((side) => computed.getPropertyValue(side)) }
        : { height: '0px', sides: SIDES.map(() => '0px') };

    // The element's own size, measured with nothing of ours on it.
    clear(target, ['height', ...SIDES, ...TRANSITION]);
    let display = window.getComputedStyle(target).display;
    if (display === 'none') display = displayMode;
    target.style.display = display;
    const height = target.offsetHeight;

    target.style.overflow = 'hidden';
    target.style.height = from.height;
    SIDES.forEach((side, i) => target.style.setProperty(side, from.sides[i]));
    target.offsetHeight;
    target.style.boxSizing = 'border-box';
    target.style.transitionProperty = 'height, margin, padding';
    target.style.transitionDuration = `${ms}ms`;
    target.style.height = `${height}px`;
    clear(target, SIDES);
    return run(target, 'down', ms, () => {
        clear(target, ['height', 'overflow', ...TRANSITION]);
    });
};

const slideToggle = (target, duration = 500, displayMode = 'block', options) => {
    const current = running.get(target);
    const closed = current ? current.direction === 'up' : window.getComputedStyle(target).display === 'none';
    if (closed) {
        return slideDown(target, duration, displayMode, options);
    } else {
        return slideUp(target, duration, options);
    }
};

export { slideUp, slideDown, slideToggle };
