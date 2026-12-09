import { createContext, forwardRef, useContext } from 'react';
import type { ButtonHTMLAttributes, HTMLAttributes, ReactNode } from 'react';
import { Icon } from '../../internal/Icon';
import { parts } from '../../internal/parts';
import type { PartsProps } from '../../internal/parts';
import styles from './Chip.module.css';

interface GroupContext {
  isSelected: (value: string) => boolean;
  toggle: (value: string) => void;
  disabled?: boolean;
}
const ChipGroupContext = createContext<GroupContext | null>(null);

/** Parts you can style with `classNames` and `styles`. */
export type ChipPart = 'root' | 'check' | 'label';

export interface ChipProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'onChange' | 'value'>, PartsProps<ChipPart> {
  /** Inside a ChipGroup: the value this chip adds to the group's value. */
  value?: string;
  /** On its own: whether the chip is on. Figma: Selected. */
  selected?: boolean;
  /** On its own: called with the new state when the chip is clicked. */
  onSelectedChange?: (selected: boolean) => void;
  children: ReactNode;
}

/** A choice the user clicks to turn on or off. Selected chips are light blue with a check. Figma: Chip. */
export const Chip = forwardRef<HTMLButtonElement, ChipProps>(function Chip(
  { value, selected, onSelectedChange, disabled, children, className, classNames, styles: partStyles, onClick, type = 'button', ...rest },
  ref,
) {
  const group = useContext(ChipGroupContext);
  const part = parts<ChipPart>('chip', { classNames, styles: partStyles });
  const on = group && value !== undefined ? group.isSelected(value) : !!selected;
  const off = disabled || group?.disabled;
  return (
    <button
      ref={ref}
      type={type}
      aria-pressed={on}
      disabled={off}
      {...rest}
      {...part('root', [styles.chip, on && styles.selected, className], rest.style)}
      onClick={(e) => {
        onClick?.(e);
        if (e.defaultPrevented) return;
        if (group && value !== undefined) group.toggle(value);
        else onSelectedChange?.(!on);
      }}
    >
      {on && <Icon {...part('check', styles.check)} name="Check" />}
      <span {...part('label', styles.label)}>{children}</span>
    </button>
  );
});

export interface ChipGroupProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onChange' | 'defaultValue'> {
  /** single: one chip at a time (clicking it again turns it off); multiple: any number. */
  type?: 'single' | 'multiple';
  /** The selected values. */
  value: string[];
  /** Called with the new list of selected values. */
  onChange: (value: string[]) => void;
  /** Name of the group for screen readers, like "What do you coach?". Or use aria-labelledby to point at a visible label. */
  label?: string;
  disabled?: boolean;
  children: ReactNode;
}

/** Lays chips out in a wrapping row and keeps track of which are selected. */
export const ChipGroup = forwardRef<HTMLDivElement, ChipGroupProps>(function ChipGroup(
  { type = 'multiple', value, onChange, label, disabled, className, children, ...rest },
  ref,
) {
  const ctx: GroupContext = {
    disabled,
    isSelected: (v) => value.includes(v),
    toggle: (v) => {
      if (value.includes(v)) onChange(value.filter((x) => x !== v));
      else onChange(type === 'single' ? [v] : [...value, v]);
    },
  };
  return (
    <ChipGroupContext.Provider value={ctx}>
      <div ref={ref} role="group" aria-label={label} data-coachli="chip-group" className={[styles.group, className].filter(Boolean).join(' ')} {...rest}>
        {children}
      </div>
    </ChipGroupContext.Provider>
  );
});
