import { useState, useRef } from 'react';
import { ButtonComponent } from '@/types';
import {
  Settings, Plus, Download, ArrowRight,
} from 'lucide-react';
import styles from '@/components/demo/LiveButtonDemo.module.css';

type LiveButtonDemoProps = {
  component: ButtonComponent;
  large?: boolean;
};

export default function LiveButtonDemo({ component, large }: LiveButtonDemoProps) {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [active, setActive] = useState(false);
  const btnRef = useRef<HTMLButtonElement>(null);

  function handleLoadingClick() {
    if (loading) return;
    setLoading(true);
    setTimeout(() => setLoading(false), 2000);
  }

  function handleSuccessClick() {
    setSuccess(true);
    setTimeout(() => setSuccess(false), 2500);
  }

  function handleRipple(e: React.MouseEvent<HTMLButtonElement>) {
    const btn = btnRef.current;
    if (!btn) return;
    const ripple = document.createElement('span');
    const rect = btn.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    ripple.style.cssText = `
      position:absolute;
      width:${size}px;height:${size}px;
      top:${e.clientY - rect.top - size / 2}px;
      left:${e.clientX - rect.left - size / 2}px;
      border-radius:50%;
      background:rgba(255,255,255,0.3);
      transform:scale(0);
      animation:ripple-anim 0.55s ease-out;
      pointer-events:none;
    `;
    btn.appendChild(ripple);
    ripple.addEventListener('animationend', () => ripple.remove());
  }

  const cls = large ? styles.large : '';

  switch (component.id) {
    case 'primary-solid':
      return (
        <button className={`${styles.btnPrimary} ${cls}`}>
          Get Started
        </button>
      );
    case 'primary-large':
      return (
        <button className={`${styles.btnPrimaryLg} ${cls}`}>
          Start Building →
        </button>
      );
    case 'primary-rounded':
      return (
        <button className={`${styles.btnPill} ${cls}`}>
          Subscribe Now
        </button>
      );
    case 'primary-sm':
      return (
        <button className={`${styles.btnPrimarySm} ${cls}`}>
          Save
        </button>
      );
    case 'primary-destructive':
      return (
        <button className={`${styles.btnDanger} ${cls}`}>
          Delete Account
        </button>
      );
    case 'secondary-outline':
      return (
        <button className={`${styles.btnOutline} ${cls}`}>
          Learn More
        </button>
      );
    case 'secondary-ghost':
      return (
        <button className={`${styles.btnGhost} ${cls}`}>
          View Details
        </button>
      );
    case 'secondary-soft':
      return (
        <button className={`${styles.btnSoft} ${cls}`}>
          See Examples
        </button>
      );
    case 'secondary-link':
      return (
        <button className={`${styles.btnLink} ${cls}`}>
          Read documentation →
        </button>
      );
    case 'icon-square':
      return (
        <button className={`${styles.btnIconSq} ${cls}`}>
          <Settings size={18} />
        </button>
      );
    case 'icon-round':
      return (
        <button className={`${styles.btnIconRound} ${cls}`}>
          <Plus size={20} />
        </button>
      );
    case 'icon-label':
      return (
        <button className={`${styles.btnIconLabel} ${cls}`}>
          <Download size={16} /> Download
        </button>
      );
    case 'icon-trailing':
      return (
        <button className={`${styles.btnIconTrailing} ${cls}`}>
          Explore <ArrowRight size={16} />
        </button>
      );
    case 'animated-pulse':
      return (
        <div className={styles.pulseWrapper}>
          <button className={`${styles.btnPulse} ${cls}`}>Live Demo</button>
        </div>
      );
    case 'animated-shimmer':
      return (
        <button className={`${styles.btnShimmer} ${cls}`}>
          <span>Upgrade Plan</span>
        </button>
      );
    case 'animated-bounce':
      return (
        <button className={`${styles.btnBounce} ${cls}`}>
          Try it Free
        </button>
      );
    case 'animated-slide':
      return (
        <button className={`${styles.btnSlide} ${cls}`}>
          <span>Join Waitlist</span>
        </button>
      );
    case 'animated-ripple':
      return (
        <button ref={btnRef} className={`${styles.btnRipple} ${cls}`} onClick={handleRipple}>
          Click Me
        </button>
      );
    case 'state-loading':
      return (
        <button
          className={`${styles.btnLoading} ${loading ? styles.isLoading : ''} ${cls}`}
          onClick={handleLoadingClick}
          disabled={loading}
        >
          {loading ? (
            <><span className={styles.spinner} /> Saving...</>
          ) : 'Save Changes'}
        </button>
      );
    case 'state-success':
      return (
        <button
          className={`${styles.btnSuccessState} ${success ? styles.success : ''} ${cls}`}
          onClick={handleSuccessClick}
        >
          {success ? '✓ Saved!' : 'Save Draft'}
        </button>
      );
    case 'state-disabled':
      return (
        <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', justifyContent: 'center' }}>
          <button className={`${styles.btnPrimary} ${cls}`} disabled>Disabled</button>
          <button className={`${styles.btnOutline} ${cls}`} disabled>Outline Disabled</button>
        </div>
      );
    case 'state-toggle':
      return (
        <button
          className={`${styles.btnToggle} ${active ? styles.active : ''} ${cls}`}
          onClick={() => setActive((v) => !v)}
        >
          {active ? '★ Starred' : '☆ Star'}
        </button>
      );
    case 'gradient-purple-pink':
      return (
        <button className={`${styles.btnGradPP} ${cls}`}>Explore Now</button>
      );
    case 'gradient-cyan-blue':
      return (
        <button className={`${styles.btnGradCB} ${cls}`}>Get Access</button>
      );
    case 'gradient-orange-yellow':
      return (
        <button className={`${styles.btnGradOY} ${cls}`}>Claim Offer</button>
      );
    case 'gradient-glow':
      return (
        <button className={`${styles.btnNeon} ${cls}`}>Launch App</button>
      );
    default:
      return (
        <button className={`${styles.btnPrimary} ${cls}`}>{component.name}</button>
      );
  }
}
