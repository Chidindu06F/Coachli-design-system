import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Chip, ChipGroup } from './Chip';

const meta = {
  title: 'Components/Chip',
  component: Chip,
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component:
          'A choice the user clicks to turn on or off: interests, topics, days, the options in a create step. Put chips in a `ChipGroup` with `type="multiple"` (any number) or `type="single"` (one at a time). Not a Badge (a status, not clickable) or a Tag (a label the user removes).',
      },
    },
  },
  args: { children: 'Career coach' },
} satisfies Meta<typeof Chip>;

export default meta;
type Story = StoryObj<typeof meta>;

/** One chip on its own. Click it to turn it on and off. */
export const Playground: Story = {
  render: function Render(args) {
    const [on, setOn] = useState(false);
    return <Chip {...args} selected={on} onSelectedChange={setOn} />;
  },
};

/** Every Figma variant: Selected × State. Hover with the mouse and focus with the Tab key. */
export const Variants: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
      <Chip>Career coach</Chip>
      <Chip selected>Career coach</Chip>
      <Chip disabled>Career coach</Chip>
      <Chip selected disabled>
        Career coach
      </Chip>
    </div>
  ),
};

const options = ['Career coach', 'Life coach', 'Business coach', 'Fitness coach', 'Mindset coach', 'Relationship coach'];

/** Pick as many as you like. */
export const Multiple: Story = {
  render: function Render() {
    const [value, setValue] = useState(['Career coach', 'Business coach']);
    return (
      <div style={{ display: 'grid', gap: 8, maxWidth: 480 }}>
        <span id="coach-label" style={{ font: '600 14px/22px var(--coachli-font-family-body)', color: 'var(--coachli-text-primary)' }}>
          What do you coach?
        </span>
        <ChipGroup aria-labelledby="coach-label" value={value} onChange={setValue}>
          {options.map((o) => (
            <Chip key={o} value={o}>
              {o}
            </Chip>
          ))}
        </ChipGroup>
      </div>
    );
  },
};

/** One at a time. Clicking the selected chip turns it off. */
export const Single: Story = {
  render: function Render() {
    const [value, setValue] = useState(['Weekly']);
    return (
      <ChipGroup type="single" label="How often?" value={value} onChange={setValue}>
        {['Daily', 'Weekly', 'Monthly'].map((o) => (
          <Chip key={o} value={o}>
            {o}
          </Chip>
        ))}
      </ChipGroup>
    );
  },
};
