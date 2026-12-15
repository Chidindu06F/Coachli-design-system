import { useId, useRef } from 'react';
import type { ClipboardEvent, KeyboardEvent, ReactNode } from 'react';
import { useControllable } from '../../internal/useControllable';
import { parts } from '../../internal/parts';
import type { PartsProps } from '../../internal/parts';
import styles from './VerificationCode.module.css';

/** Parts you can style with `classNames` and `styles`. */
export type VerificationCodePart = 'root' | 'digit' | 'hint';

export interface VerificationCodeProps extends PartsProps<VerificationCodePart> {
  /** Number of digits. */
  length?: number;
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  /** Called once every digit is filled. */
  onComplete?: (value: string) => void;
  /** 40 or 48px circles. Figma: Size. */
  size?: 'sm' | 'md';
  invalid?: boolean;
  /** Help text under the circles. Figma: Hint. */
  hint?: ReactNode;
  /** An error message under the circles, in red with no icon. Replaces the hint and marks the code invalid. Use it instead of an Alert. Figma: State=Error with Hint on. */
  error?: ReactNode;
  disabled?: boolean;
  /** Names the group for screen readers, like "Verification code". */
  'aria-label'?: string;
  className?: string;
}

/** One circle per digit. Typing moves to the next; pasting fills them all. Figma: Verification code. */
export function VerificationCode({
  length = 6,
  value,
  defaultValue = '',
  onValueChange,
  onComplete,
  size = 'md',
  invalid,
  hint,
  error,
  disabled,
  className,
  classNames,
  styles: partStyles,
  'aria-label': ariaLabel = 'Verification code',
}: VerificationCodeProps) {
  const part = parts<VerificationCodePart>('verification-code', { classNames, styles: partStyles });
  const [code, setCode] = useControllable(value, defaultValue, onValueChange);
  const refs = useRef<(HTMLInputElement | null)[]>([]);
  const hintId = useId();
  const message = error ?? hint;
  const isInvalid = invalid || error != null;

  const update = (next: string) => {
    const clean = next.replace(/\D/g, '').slice(0, length);
    setCode(clean);
    if (clean.length === length) onComplete?.(clean);
    refs.current[Math.min(clean.length, length - 1)]?.focus();
  };

  const onKey = (i: number) => (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !code[i] && i > 0) {
      e.preventDefault();
      update(code.slice(0, i - 1));
    } else if (e.key === 'ArrowLeft' && i > 0) refs.current[i - 1]?.focus();
    else if (e.key === 'ArrowRight' && i < length - 1) refs.current[i + 1]?.focus();
  };

  const onPaste = (e: ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault();
    update(e.clipboardData.getData('text'));
  };

  const digits = (
    <div
      role="group"
      aria-label={ariaLabel}
      aria-describedby={message ? hintId : undefined}
      {...part('root', [styles.code, styles[size], !message && className])}
    >
      {Array.from({ length }, (_, i) => (
        <input
          key={i}
          ref={(el) => {
            refs.current[i] = el;
          }}
          {...part('digit', styles.digit)}
          inputMode="numeric"
          autoComplete={i === 0 ? 'one-time-code' : 'off'}
          maxLength={1}
          aria-label={`Digit ${i + 1}`}
          aria-invalid={isInvalid || undefined}
          disabled={disabled}
          value={code[i] ?? ''}
          onChange={(e) => {
            const d = e.target.value.replace(/\D/g, '').slice(-1);
            if (!d) return update(code.slice(0, i) + code.slice(i + 1));
            update((code.slice(0, i) + d + code.slice(i + 1)).slice(0, length));
          }}
          onKeyDown={onKey(i)}
          onPaste={onPaste}
          onFocus={(e) => e.target.select()}
        />
      ))}
    </div>
  );

  if (!message) return digits;
  return (
    <div className={[styles.withHint, className].filter(Boolean).join(' ')}>
      {digits}
      <span id={hintId} {...part('hint', [styles.hint, error != null && styles.error])}>
        {message}
      </span>
    </div>
  );
}
