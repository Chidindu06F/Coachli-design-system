import { forwardRef } from 'react';
import type { HTMLAttributes, ReactNode } from 'react';
import styles from './Heading.module.css';

export type HeadingSize = 'lg' | 'md' | 'sm';
export type HeadingColor = 'primary' | 'contrast' | 'secondary';

export interface HeadingProps extends HTMLAttributes<HTMLHeadingElement> {
  /** lg 30/38 (rare big moments), md 24/32 (page titles, the Home greeting, default), sm 18/26 (section titles). Figma: Size. */
  size?: HeadingSize;
  /** Figma: Colour. */
  color?: HeadingColor;
  /** The heading level. Defaults to h1 for md and lg, h2 for sm. Pick the level from the page outline, not the size. */
  as?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';
  children: ReactNode;
}

/** Page titles, greetings and section titles. Figma: Heading (Text page). */
export const Heading = forwardRef<HTMLHeadingElement, HeadingProps>(function Heading(
  { size = 'md', color = 'primary', as, className, children, ...rest },
  ref,
) {
  const Tag = as ?? (size === 'sm' ? 'h2' : 'h1');
  const classes = [styles.heading, styles[size], styles[color], className].filter(Boolean).join(' ');
  return (
    <Tag ref={ref} data-coachli="heading" className={classes} {...rest}>
      {children}
    </Tag>
  );
});
