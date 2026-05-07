import { ButtonCategory } from '@/types';

export const categories: ButtonCategory[] = [
  {
    id: 'primary',
    name: 'Primary Buttons',
    description: 'Core call-to-action buttons with solid fills and strong visual presence.',
    icon: '🎯',
    count: 5,
  },
  {
    id: 'secondary',
    name: 'Secondary Buttons',
    description: 'Outlined and ghost variants for secondary actions.',
    icon: '⬡',
    count: 4,
  },
  {
    id: 'icon',
    name: 'Icon Buttons',
    description: 'Compact buttons featuring icons with optional labels.',
    icon: '✦',
    count: 4,
  },
  {
    id: 'animated',
    name: 'Animated Buttons',
    description: 'Buttons with eye-catching animations, transitions, and effects.',
    icon: '⚡',
    count: 5,
  },
  {
    id: 'state',
    name: 'State Buttons',
    description: 'Loading, success, error, and disabled state variations.',
    icon: '◎',
    count: 4,
  },
  {
    id: 'gradient',
    name: 'Gradient Buttons',
    description: 'Vibrant gradient fills and glow effects.',
    icon: '◈',
    count: 4,
  },
];
