import { ButtonComponent } from '@/types';

export const components: ButtonComponent[] = [
  // PRIMARY
  {
    id: 'primary-solid',
    categoryId: 'primary',
    name: 'Solid Primary',
    description: 'Standard solid primary button with hover and active states.',
    tags: ['primary', 'solid', 'basic'],
    code: {
      jsx: `function SolidPrimaryButton() {
  return (
    <button className="btn-primary">
      Get Started
    </button>
  );
}`,
      css: `.btn-primary {
  padding: 10px 24px;
  background: #6366f1;
  color: #fff;
  border-radius: 8px;
  font-weight: 600;
  font-size: 0.9rem;
  border: none;
  cursor: pointer;
  transition: background 200ms ease, transform 120ms ease;
}
.btn-primary:hover {
  background: #4f52e0;
  transform: translateY(-1px);
}
.btn-primary:active {
  transform: translateY(0);
}`,
    },
  },
  {
    id: 'primary-large',
    categoryId: 'primary',
    name: 'Large Primary',
    description: 'Oversized primary button for hero sections and landing pages.',
    tags: ['primary', 'large', 'hero'],
    code: {
      jsx: `function LargePrimaryButton() {
  return (
    <button className="btn-primary-lg">
      Start Building →
    </button>
  );
}`,
      css: `.btn-primary-lg {
  padding: 16px 40px;
  background: #6366f1;
  color: #fff;
  border-radius: 12px;
  font-weight: 700;
  font-size: 1.1rem;
  border: none;
  cursor: pointer;
  letter-spacing: 0.3px;
  transition: all 200ms ease;
  box-shadow: 0 4px 20px rgba(99,102,241,0.4);
}
.btn-primary-lg:hover {
  background: #4f52e0;
  box-shadow: 0 6px 28px rgba(99,102,241,0.55);
  transform: translateY(-2px);
}`,
    },
  },
  {
    id: 'primary-rounded',
    categoryId: 'primary',
    name: 'Pill Primary',
    description: 'Fully rounded pill-shaped primary button.',
    tags: ['primary', 'pill', 'rounded'],
    code: {
      jsx: `function PillPrimaryButton() {
  return (
    <button className="btn-pill">
      Subscribe Now
    </button>
  );
}`,
      css: `.btn-pill {
  padding: 10px 28px;
  background: #6366f1;
  color: #fff;
  border-radius: 9999px;
  font-weight: 600;
  font-size: 0.9rem;
  border: none;
  cursor: pointer;
  transition: all 200ms ease;
}
.btn-pill:hover {
  background: #4f52e0;
  transform: scale(1.04);
}`,
    },
  },
  {
    id: 'primary-sm',
    categoryId: 'primary',
    name: 'Small Primary',
    description: 'Compact primary button for tight UI spaces.',
    tags: ['primary', 'small', 'compact'],
    code: {
      jsx: `function SmallPrimaryButton() {
  return (
    <button className="btn-primary-sm">
      Save
    </button>
  );
}`,
      css: `.btn-primary-sm {
  padding: 6px 14px;
  background: #6366f1;
  color: #fff;
  border-radius: 6px;
  font-weight: 600;
  font-size: 0.78rem;
  border: none;
  cursor: pointer;
  transition: all 200ms ease;
}
.btn-primary-sm:hover {
  background: #4f52e0;
}`,
    },
  },
  {
    id: 'primary-destructive',
    categoryId: 'primary',
    name: 'Danger Solid',
    description: 'Destructive action button for delete/remove operations.',
    tags: ['primary', 'danger', 'destructive'],
    code: {
      jsx: `function DangerButton() {
  return (
    <button className="btn-danger">
      Delete Account
    </button>
  );
}`,
      css: `.btn-danger {
  padding: 10px 24px;
  background: #ef4444;
  color: #fff;
  border-radius: 8px;
  font-weight: 600;
  font-size: 0.9rem;
  border: none;
  cursor: pointer;
  transition: all 200ms ease;
}
.btn-danger:hover {
  background: #dc2626;
  transform: translateY(-1px);
}`,
    },
  },

  // SECONDARY
  {
    id: 'secondary-outline',
    categoryId: 'secondary',
    name: 'Outline Button',
    description: 'Clean outlined button with transparent background.',
    tags: ['secondary', 'outline', 'border'],
    code: {
      jsx: `function OutlineButton() {
  return (
    <button className="btn-outline">
      Learn More
    </button>
  );
}`,
      css: `.btn-outline {
  padding: 10px 24px;
  background: transparent;
  color: #6366f1;
  border: 1.5px solid #6366f1;
  border-radius: 8px;
  font-weight: 600;
  font-size: 0.9rem;
  cursor: pointer;
  transition: all 200ms ease;
}
.btn-outline:hover {
  background: rgba(99,102,241,0.12);
  transform: translateY(-1px);
}`,
    },
  },
  {
    id: 'secondary-ghost',
    categoryId: 'secondary',
    name: 'Ghost Button',
    description: 'Minimal ghost button with subtle hover background.',
    tags: ['secondary', 'ghost', 'minimal'],
    code: {
      jsx: `function GhostButton() {
  return (
    <button className="btn-ghost">
      View Details
    </button>
  );
}`,
      css: `.btn-ghost {
  padding: 10px 20px;
  background: transparent;
  color: #9ca3af;
  border: none;
  border-radius: 8px;
  font-weight: 500;
  font-size: 0.9rem;
  cursor: pointer;
  transition: all 200ms ease;
}
.btn-ghost:hover {
  background: rgba(255,255,255,0.06);
  color: #e5e7eb;
}`,
    },
  },
  {
    id: 'secondary-soft',
    categoryId: 'secondary',
    name: 'Soft Button',
    description: 'Soft-tinted background button for secondary actions.',
    tags: ['secondary', 'soft', 'tinted'],
    code: {
      jsx: `function SoftButton() {
  return (
    <button className="btn-soft">
      See Examples
    </button>
  );
}`,
      css: `.btn-soft {
  padding: 10px 22px;
  background: rgba(99,102,241,0.15);
  color: #a5b4fc;
  border: none;
  border-radius: 8px;
  font-weight: 600;
  font-size: 0.9rem;
  cursor: pointer;
  transition: all 200ms ease;
}
.btn-soft:hover {
  background: rgba(99,102,241,0.25);
  color: #c7d2fe;
}`,
    },
  },
  {
    id: 'secondary-link',
    categoryId: 'secondary',
    name: 'Link Button',
    description: 'Inline link-style button that looks like hypertext.',
    tags: ['secondary', 'link', 'text'],
    code: {
      jsx: `function LinkButton() {
  return (
    <button className="btn-link">
      Read documentation →
    </button>
  );
}`,
      css: `.btn-link {
  background: none;
  border: none;
  color: #6366f1;
  font-size: 0.9rem;
  font-weight: 500;
  cursor: pointer;
  padding: 4px 0;
  border-bottom: 1px solid transparent;
  transition: border-color 200ms ease, color 200ms ease;
}
.btn-link:hover {
  color: #818cf8;
  border-bottom-color: #818cf8;
}`,
    },
  },

  // ICON
  {
    id: 'icon-square',
    categoryId: 'icon',
    name: 'Square Icon Button',
    description: 'Compact square icon-only button for toolbars.',
    tags: ['icon', 'square', 'toolbar'],
    code: {
      jsx: `// Using lucide-react icons
import { Settings } from 'lucide-react';

function SquareIconButton() {
  return (
    <button className="btn-icon-sq">
      <Settings size={18} />
    </button>
  );
}`,
      css: `.btn-icon-sq {
  width: 38px;
  height: 38px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(255,255,255,0.06);
  border: 1px solid rgba(255,255,255,0.1);
  border-radius: 8px;
  color: #9ca3af;
  cursor: pointer;
  transition: all 200ms ease;
}
.btn-icon-sq:hover {
  background: rgba(99,102,241,0.15);
  color: #a5b4fc;
  border-color: rgba(99,102,241,0.4);
}`,
    },
  },
  {
    id: 'icon-round',
    categoryId: 'icon',
    name: 'Round Icon Button',
    description: 'Circular icon button for floating actions.',
    tags: ['icon', 'round', 'fab', 'circular'],
    code: {
      jsx: `import { Plus } from 'lucide-react';

function RoundIconButton() {
  return (
    <button className="btn-icon-round">
      <Plus size={20} />
    </button>
  );
}`,
      css: `.btn-icon-round {
  width: 44px;
  height: 44px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #6366f1;
  border-radius: 50%;
  color: #fff;
  border: none;
  cursor: pointer;
  box-shadow: 0 4px 14px rgba(99,102,241,0.45);
  transition: all 200ms ease;
}
.btn-icon-round:hover {
  background: #4f52e0;
  transform: scale(1.08);
}`,
    },
  },
  {
    id: 'icon-label',
    categoryId: 'icon',
    name: 'Icon + Label',
    description: 'Button combining an icon with a text label.',
    tags: ['icon', 'label', 'combined'],
    code: {
      jsx: `import { Download } from 'lucide-react';

function IconLabelButton() {
  return (
    <button className="btn-icon-label">
      <Download size={16} />
      Download
    </button>
  );
}`,
      css: `.btn-icon-label {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 20px;
  background: #6366f1;
  color: #fff;
  border: none;
  border-radius: 8px;
  font-weight: 600;
  font-size: 0.9rem;
  cursor: pointer;
  transition: all 200ms ease;
}
.btn-icon-label:hover {
  background: #4f52e0;
  transform: translateY(-1px);
}`,
    },
  },
  {
    id: 'icon-trailing',
    categoryId: 'icon',
    name: 'Trailing Icon',
    description: 'Button with an icon appearing after the label.',
    tags: ['icon', 'trailing', 'arrow'],
    code: {
      jsx: `import { ArrowRight } from 'lucide-react';

function TrailingIconButton() {
  return (
    <button className="btn-icon-trailing">
      Explore
      <ArrowRight size={16} />
    </button>
  );
}`,
      css: `.btn-icon-trailing {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 18px 10px 22px;
  background: transparent;
  color: #6366f1;
  border: 1.5px solid #6366f1;
  border-radius: 8px;
  font-weight: 600;
  font-size: 0.9rem;
  cursor: pointer;
  transition: all 200ms ease;
}
.btn-icon-trailing:hover {
  background: rgba(99,102,241,0.12);
  gap: 12px;
}`,
    },
  },

  // ANIMATED
  {
    id: 'animated-pulse',
    categoryId: 'animated',
    name: 'Pulse Button',
    description: 'Button with a continuous pulse ring animation.',
    tags: ['animated', 'pulse', 'ring'],
    code: {
      jsx: `function PulseButton() {
  return (
    <div className="pulse-wrapper">
      <button className="btn-pulse">Live Demo</button>
    </div>
  );
}`,
      css: `.pulse-wrapper {
  position: relative;
  display: inline-flex;
}
.btn-pulse {
  padding: 10px 24px;
  background: #6366f1;
  color: #fff;
  border-radius: 8px;
  font-weight: 600;
  border: none;
  cursor: pointer;
  position: relative;
  z-index: 1;
}
.btn-pulse::before {
  content: '';
  position: absolute;
  inset: -4px;
  border-radius: 12px;
  background: rgba(99,102,241,0.4);
  animation: pulse-ring 1.8s ease-out infinite;
  z-index: -1;
}
@keyframes pulse-ring {
  0% { transform: scale(1); opacity: 0.6; }
  100% { transform: scale(1.4); opacity: 0; }
}`,
    },
  },
  {
    id: 'animated-shimmer',
    categoryId: 'animated',
    name: 'Shimmer Button',
    description: 'Sweeping shimmer/glare animation across the button surface.',
    tags: ['animated', 'shimmer', 'glare'],
    code: {
      jsx: `function ShimmerButton() {
  return (
    <button className="btn-shimmer">
      <span>Upgrade Plan</span>
    </button>
  );
}`,
      css: `.btn-shimmer {
  padding: 10px 24px;
  background: #6366f1;
  color: #fff;
  border-radius: 8px;
  font-weight: 600;
  border: none;
  cursor: pointer;
  position: relative;
  overflow: hidden;
}
.btn-shimmer::after {
  content: '';
  position: absolute;
  top: 0;
  left: -100%;
  width: 60%;
  height: 100%;
  background: linear-gradient(
    90deg,
    transparent,
    rgba(255,255,255,0.25),
    transparent
  );
  animation: shimmer 2.2s infinite;
}
@keyframes shimmer {
  0% { left: -100%; }
  100% { left: 160%; }
}`,
    },
  },
  {
    id: 'animated-bounce',
    categoryId: 'animated',
    name: 'Bounce Button',
    description: 'Playful bounce animation triggered on hover.',
    tags: ['animated', 'bounce', 'playful'],
    code: {
      jsx: `function BounceButton() {
  return (
    <button className="btn-bounce">
      Try it Free
    </button>
  );
}`,
      css: `.btn-bounce {
  padding: 10px 24px;
  background: #f59e0b;
  color: #1a1a2e;
  border-radius: 8px;
  font-weight: 700;
  border: none;
  cursor: pointer;
  transition: background 200ms ease;
}
.btn-bounce:hover {
  animation: bounce 0.5s ease;
}
@keyframes bounce {
  0%,100% { transform: translateY(0); }
  30% { transform: translateY(-8px); }
  60% { transform: translateY(-3px); }
}`,
    },
  },
  {
    id: 'animated-slide',
    categoryId: 'animated',
    name: 'Slide Fill Button',
    description: 'Background slides in from left on hover.',
    tags: ['animated', 'slide', 'fill'],
    code: {
      jsx: `function SlideFillButton() {
  return (
    <button className="btn-slide">
      <span>Join Waitlist</span>
    </button>
  );
}`,
      css: `.btn-slide {
  padding: 10px 24px;
  background: transparent;
  color: #6366f1;
  border: 1.5px solid #6366f1;
  border-radius: 8px;
  font-weight: 600;
  cursor: pointer;
  position: relative;
  overflow: hidden;
  transition: color 250ms ease;
}
.btn-slide::before {
  content: '';
  position: absolute;
  inset: 0;
  background: #6366f1;
  transform: translateX(-101%);
  transition: transform 250ms ease;
  z-index: 0;
}
.btn-slide span {
  position: relative;
  z-index: 1;
}
.btn-slide:hover {
  color: #fff;
}
.btn-slide:hover::before {
  transform: translateX(0);
}`,
    },
  },
  {
    id: 'animated-ripple',
    categoryId: 'animated',
    name: 'Ripple Button',
    description: 'Material-inspired ripple effect on click.',
    tags: ['animated', 'ripple', 'material'],
    code: {
      jsx: `import { useRef } from 'react';

function RippleButton() {
  const btnRef = useRef(null);

  function handleClick(e) {
    const btn = btnRef.current;
    const ripple = document.createElement('span');
    const rect = btn.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    ripple.style.cssText = \`
      position:absolute;
      width:\${size}px; height:\${size}px;
      top:\${e.clientY - rect.top - size/2}px;
      left:\${e.clientX - rect.left - size/2}px;
      border-radius:50%;
      background:rgba(255,255,255,0.3);
      transform:scale(0);
      animation: ripple-anim 0.55s ease-out;
      pointer-events:none;
    \`;
    btn.appendChild(ripple);
    ripple.addEventListener('animationend', () => ripple.remove());
  }

  return (
    <button ref={btnRef} className="btn-ripple" onClick={handleClick}>
      Click Me
    </button>
  );
}`,
      css: `.btn-ripple {
  padding: 10px 24px;
  background: #6366f1;
  color: #fff;
  border-radius: 8px;
  font-weight: 600;
  border: none;
  cursor: pointer;
  position: relative;
  overflow: hidden;
}
@keyframes ripple-anim {
  to { transform: scale(2.5); opacity: 0; }
}`,
    },
  },

  // STATE
  {
    id: 'state-loading',
    categoryId: 'state',
    name: 'Loading Button',
    description: 'Button that shows a spinner when in loading state.',
    tags: ['state', 'loading', 'spinner'],
    code: {
      jsx: `import { useState } from 'react';

function LoadingButton() {
  const [loading, setLoading] = useState(false);

  function handleClick() {
    setLoading(true);
    setTimeout(() => setLoading(false), 2000);
  }

  return (
    <button
      className={\`btn-loading \${loading ? 'is-loading' : ''}\`}
      onClick={handleClick}
      disabled={loading}
    >
      {loading ? (
        <><span className="spinner" /> Saving...</>
      ) : 'Save Changes'}
    </button>
  );
}`,
      css: `.btn-loading {
  padding: 10px 24px;
  background: #6366f1;
  color: #fff;
  border-radius: 8px;
  font-weight: 600;
  border: none;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 8px;
  min-width: 140px;
  justify-content: center;
  transition: opacity 200ms;
}
.btn-loading.is-loading { opacity: 0.8; cursor: not-allowed; }
.spinner {
  width: 15px;
  height: 15px;
  border: 2px solid rgba(255,255,255,0.35);
  border-top-color: #fff;
  border-radius: 50%;
  animation: spin 0.65s linear infinite;
  display: inline-block;
}
@keyframes spin { to { transform: rotate(360deg); } }`,
    },
  },
  {
    id: 'state-success',
    categoryId: 'state',
    name: 'Success State Button',
    description: 'Button transitions to a success state after clicking.',
    tags: ['state', 'success', 'feedback'],
    code: {
      jsx: `import { useState } from 'react';

function SuccessButton() {
  const [done, setDone] = useState(false);

  function handleClick() {
    setDone(true);
    setTimeout(() => setDone(false), 2500);
  }

  return (
    <button
      className={\`btn-success-state \${done ? 'success' : ''}\`}
      onClick={handleClick}
    >
      {done ? '✓ Saved!' : 'Save Draft'}
    </button>
  );
}`,
      css: `.btn-success-state {
  padding: 10px 24px;
  background: #6366f1;
  color: #fff;
  border-radius: 8px;
  font-weight: 600;
  border: none;
  cursor: pointer;
  min-width: 130px;
  transition: background 350ms ease, transform 150ms ease;
}
.btn-success-state.success {
  background: #059669;
  transform: scale(1.03);
}
.btn-success-state:hover:not(.success) {
  background: #4f52e0;
}`,
    },
  },
  {
    id: 'state-disabled',
    categoryId: 'state',
    name: 'Disabled Button',
    description: 'Properly styled disabled button with visual cues.',
    tags: ['state', 'disabled', 'inactive'],
    code: {
      jsx: `function DisabledButton() {
  return (
    <div style={{ display:'flex', gap:'12px', alignItems:'center' }}>
      <button className="btn-primary" disabled>Disabled</button>
      <button className="btn-outline" disabled>Outline Disabled</button>
    </div>
  );
}`,
      css: `.btn-primary[disabled],
.btn-outline[disabled] {
  opacity: 0.38;
  cursor: not-allowed;
  pointer-events: none;
}`,
    },
  },
  {
    id: 'state-toggle',
    categoryId: 'state',
    name: 'Toggle Button',
    description: 'Button that toggles between active and inactive states.',
    tags: ['state', 'toggle', 'active'],
    code: {
      jsx: `import { useState } from 'react';

function ToggleButton() {
  const [active, setActive] = useState(false);
  return (
    <button
      className={\`btn-toggle \${active ? 'active' : ''}\`}
      onClick={() => setActive(!active)}
    >
      {active ? '★ Starred' : '☆ Star'}
    </button>
  );
}`,
      css: `.btn-toggle {
  padding: 10px 22px;
  background: rgba(255,255,255,0.05);
  color: #9ca3af;
  border: 1.5px solid rgba(255,255,255,0.1);
  border-radius: 8px;
  font-weight: 600;
  font-size: 0.9rem;
  cursor: pointer;
  transition: all 200ms ease;
}
.btn-toggle.active {
  background: rgba(245,158,11,0.15);
  color: #fbbf24;
  border-color: rgba(245,158,11,0.5);
}`,
    },
  },

  // GRADIENT
  {
    id: 'gradient-purple-pink',
    categoryId: 'gradient',
    name: 'Purple to Pink',
    description: 'Vibrant purple-to-pink gradient button.',
    tags: ['gradient', 'purple', 'pink'],
    code: {
      jsx: `function GradientPurplePink() {
  return (
    <button className="btn-grad-pp">
      Explore Now
    </button>
  );
}`,
      css: `.btn-grad-pp {
  padding: 11px 26px;
  background: linear-gradient(135deg, #6366f1, #ec4899);
  color: #fff;
  border-radius: 8px;
  font-weight: 700;
  border: none;
  cursor: pointer;
  transition: opacity 200ms, transform 200ms;
  box-shadow: 0 4px 18px rgba(236,72,153,0.35);
}
.btn-grad-pp:hover {
  opacity: 0.88;
  transform: translateY(-2px);
}`,
    },
  },
  {
    id: 'gradient-cyan-blue',
    categoryId: 'gradient',
    name: 'Cyan to Blue',
    description: 'Cool cyan-to-blue gradient button.',
    tags: ['gradient', 'cyan', 'blue'],
    code: {
      jsx: `function GradientCyanBlue() {
  return (
    <button className="btn-grad-cb">
      Get Access
    </button>
  );
}`,
      css: `.btn-grad-cb {
  padding: 11px 26px;
  background: linear-gradient(135deg, #06b6d4, #3b82f6);
  color: #fff;
  border-radius: 8px;
  font-weight: 700;
  border: none;
  cursor: pointer;
  transition: opacity 200ms, transform 200ms;
  box-shadow: 0 4px 18px rgba(59,130,246,0.35);
}
.btn-grad-cb:hover {
  opacity: 0.88;
  transform: translateY(-2px);
}`,
    },
  },
  {
    id: 'gradient-orange-yellow',
    categoryId: 'gradient',
    name: 'Orange to Yellow',
    description: 'Warm sunset orange-to-yellow gradient.',
    tags: ['gradient', 'orange', 'yellow', 'warm'],
    code: {
      jsx: `function GradientOrangeYellow() {
  return (
    <button className="btn-grad-oy">
      Claim Offer
    </button>
  );
}`,
      css: `.btn-grad-oy {
  padding: 11px 26px;
  background: linear-gradient(135deg, #f97316, #eab308);
  color: #1a1a2e;
  border-radius: 8px;
  font-weight: 700;
  border: none;
  cursor: pointer;
  transition: opacity 200ms, transform 200ms;
  box-shadow: 0 4px 18px rgba(234,179,8,0.35);
}
.btn-grad-oy:hover {
  opacity: 0.9;
  transform: translateY(-2px);
}`,
    },
  },
  {
    id: 'gradient-glow',
    categoryId: 'gradient',
    name: 'Neon Glow',
    description: 'Dark button with neon glow border effect.',
    tags: ['gradient', 'glow', 'neon', 'border'],
    code: {
      jsx: `function NeonGlowButton() {
  return (
    <button className="btn-neon">
      Launch App
    </button>
  );
}`,
      css: `.btn-neon {
  padding: 11px 26px;
  background: rgba(99,102,241,0.1);
  color: #a5b4fc;
  border-radius: 8px;
  font-weight: 700;
  border: 1px solid #6366f1;
  cursor: pointer;
  transition: all 200ms ease;
  box-shadow: 0 0 12px rgba(99,102,241,0.3),
              inset 0 0 12px rgba(99,102,241,0.05);
}
.btn-neon:hover {
  box-shadow: 0 0 24px rgba(99,102,241,0.6),
              inset 0 0 16px rgba(99,102,241,0.15);
  color: #c7d2fe;
  background: rgba(99,102,241,0.18);
}`,
    },
  },
];
