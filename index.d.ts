export interface SlideOptions {
    /**
     * 'respect' makes the slide instant when the visitor prefers reduced motion.
     * The default, 'ignore', keeps the 1.0.x behaviour.
     */
    reducedMotion?: 'respect' | 'ignore';
}

/** Resolves true when the slide finished, false when another slide on the same element took over. */
export function slideUp(target: HTMLElement, duration?: number, options?: SlideOptions): Promise<boolean>;
export function slideDown(target: HTMLElement, duration?: number, displayMode?: string, options?: SlideOptions): Promise<boolean>;
export function slideToggle(target: HTMLElement, duration?: number, displayMode?: string, options?: SlideOptions): Promise<boolean>;
