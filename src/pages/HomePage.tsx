import { Link } from 'react-router-dom';
import { Zap, Code2, MessageSquare, ArrowRight } from 'lucide-react';
import { categories } from '@/data/categories';
import CategoryCard from '@/components/ui/CategoryCard';
import styles from '@/pages/HomePage.module.css';

export default function HomePage() {
  return (
    <div className={styles.page}>
      {/* Hero */}
      <section className={styles.hero}>
        <div className={styles.heroBadge}>
          <Zap size={13} /> Component Showcase
        </div>
        <h1 className={styles.heroTitle}>
          Interactive Button
          <span className={styles.heroGradient}> Components</span>
          <br />for Developers
        </h1>
        <p className={styles.heroDesc}>
          Explore, interact, copy and customize — a curated library of{' '}
          <strong>{categories.reduce((a, c) => a + c.count, 0)} button components</strong>{' '}
          spanning {categories.length} categories. Every demo is live and every snippet
          is copy-paste ready.
        </p>
        <div className={styles.heroCtas}>
          <Link to={`/category/primary`} className={styles.ctaPrimary}>
            Browse Components <ArrowRight size={16} />
          </Link>
          <a href="#categories" className={styles.ctaSecondary}>View All Categories</a>
        </div>

        <div className={styles.heroFeatures}>
          <div className={styles.featurePill}><Code2 size={14} /> Syntax Highlighted Code</div>
          <div className={styles.featurePill}><Zap size={14} /> Live Interactive Demos</div>
          <div className={styles.featurePill}><MessageSquare size={14} /> Comment & Discuss</div>
        </div>
      </section>

      {/* Stats */}
      <section className={styles.stats}>
        <div className={styles.statItem}>
          <span className={styles.statNum}>{categories.reduce((a, c) => a + c.count, 0)}</span>
          <span className={styles.statLabel}>Components</span>
        </div>
        <div className={styles.statDivider} />
        <div className={styles.statItem}>
          <span className={styles.statNum}>{categories.length}</span>
          <span className={styles.statLabel}>Categories</span>
        </div>
        <div className={styles.statDivider} />
        <div className={styles.statItem}>
          <span className={styles.statNum}>100%</span>
          <span className={styles.statLabel}>Interactive</span>
        </div>
        <div className={styles.statDivider} />
        <div className={styles.statItem}>
          <span className={styles.statNum}>Free</span>
          <span className={styles.statLabel}>Open Use</span>
        </div>
      </section>

      {/* Categories grid */}
      <section id="categories" className={styles.categories}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>Browse by Category</h2>
          <p className={styles.sectionDesc}>Select a category to explore components with live previews and source code.</p>
        </div>
        <div className={styles.grid}>
          {categories.map((cat) => (
            <CategoryCard key={cat.id} category={cat} />
          ))}
        </div>
      </section>
    </div>
  );
}
