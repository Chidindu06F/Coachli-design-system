import type { CSSProperties } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Heading } from './Heading';
import type { HeadingColor, HeadingSize } from './Heading';

const sizes: HeadingSize[] = ['lg', 'md', 'sm'];
const colors: HeadingColor[] = ['primary', 'contrast', 'secondary'];
const stack: CSSProperties = { display: 'flex', flexDirection: 'column', gap: 16 };

const meta = {
  title: 'Components/Heading',
  component: Heading,
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component:
          'Bigger text for page titles, the Home greeting and section titles. Medium (24) is for page titles and greetings, Small (18) for section titles, and Large (30) for the rare screen that needs more. For paragraphs and labels, use Text.',
      },
    },
  },
  argTypes: {
    size: { control: 'inline-radio', options: sizes, table: { type: { summary: sizes.map((v) => `'${v}'`).join(' | ') } } },
    color: { control: 'inline-radio', options: colors, table: { type: { summary: colors.map((v) => `'${v}'`).join(' | ') } } },
    as: { control: 'inline-radio', options: ['h1', 'h2', 'h3', 'h4', 'h5', 'h6'] },
  },
  args: { size: 'md', color: 'primary', children: 'Good morning, John' },
} satisfies Meta<typeof Heading>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Sizes: Story = {
  render: () => (
    <div style={stack}>
      <Heading size="lg">Large · 30 · rare big moments</Heading>
      <Heading size="md">Medium · 24 · page titles and greetings</Heading>
      <Heading size="sm">Small · 18 · section titles</Heading>
    </div>
  ),
};

export const Colours: Story = {
  render: () => (
    <div style={stack}>
      {colors.map((c) => (
        <Heading key={c} size="sm" color={c}>
          {c.charAt(0).toUpperCase() + c.slice(1)}
        </Heading>
      ))}
    </div>
  ),
};

export const PageHeader: Story = {
  name: 'Page title and section title',
  render: () => (
    <div style={stack}>
      <Heading>Invoices</Heading>
      <Heading size="sm">Upcoming events</Heading>
    </div>
  ),
};
