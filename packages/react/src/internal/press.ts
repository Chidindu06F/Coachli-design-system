import type { PointerEvent } from 'react';

type PointerHandler = ((e: PointerEvent<HTMLButtonElement>) => void) | undefined;
type Handlers = {
  onPointerDown?: PointerHandler;
  onPointerUp?: PointerHandler;
  onPointerLeave?: PointerHandler;
  onPointerCancel?: PointerHandler;
};

const PRESS_MS = 110;
const RELEASE_MS = 380;
const pressed = new WeakMap<HTMLElement, { anim: Animation }>();

const reducedMotion = () => typeof window !== 'undefined' && !!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

/**
 * The press every button shares: it shrinks to `amount` while held, then grows a touch past full size and
 * settles. The release always plays in full, so even a quick tap shows the whole press. Keyboard presses use
 * the CSS `:active` style instead.
 */
export function pressHandlers(amount: number, h: Handlers): Required<Handlers> {
  const down = (e: PointerEvent<HTMLButtonElement>) => {
    h.onPointerDown?.(e);
    const el = e.currentTarget;
    if (e.button !== 0 || el.disabled || reducedMotion() || typeof el.animate !== 'function') return;
    pressed.get(el)?.anim.cancel();
    const anim = el.animate([{ scale: '1' }, { scale: String(amount) }], { duration: PRESS_MS, easing: 'cubic-bezier(0.3, 0, 0.5, 1)', fill: 'forwards' });
    pressed.set(el, { anim });
  };
  const release = (handler: PointerHandler) => (e: PointerEvent<HTMLButtonElement>) => {
    handler?.(e);
    const el = e.currentTarget;
    const p = pressed.get(el);
    if (!p) return;
    pressed.delete(el);
    // Let the shrink finish first, so a quick tap still reads as a press.
    p.anim.finished
      .then(() => {
        p.anim.cancel();
        el.animate(
          [{ scale: String(amount) }, { scale: '1.04', offset: 0.45 }, { scale: '1' }],
          { duration: RELEASE_MS, easing: 'cubic-bezier(0.33, 0, 0.3, 1)' },
        );
      })
      .catch(() => {}); // a new press cancelled this one
  };
  return {
    onPointerDown: down,
    onPointerUp: release(h.onPointerUp),
    onPointerLeave: release(h.onPointerLeave),
    onPointerCancel: release(h.onPointerCancel),
  };
}
