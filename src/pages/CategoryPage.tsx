import { useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, LayoutGrid } from 'lucide-react';
import { categories } from '@/data/categories';
import { components } from '@/data/components';
import ComponentCard from '@/components/ui/ComponentCard';
import styles from '@/pages/CategoryPage.module.css';

function useAllCommentCounts(): Record<string, number> {
  const STORAGE_KEY = 'btn_showcase_comments';
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const all = JSON.parse(raw) as Record<string, Array<unknown>>;
    const counts: Record<string, number> = {};
    for (const [k, v] of Object.entries(all)) {
      counts[k] = v.length;
    }
    return counts;
  } catch {
    return {};
  }
}

export default function CategoryPage() {
  const { categoryId } = useParams<{ categoryId: string }>();
  const category = categories.find((c) => c.id === categoryId);
  const catComponents = useMemo(
    () => components.filter((c) => c.categoryId === categoryId),
    [categoryId]
  );
  const commentCounts = useAllCommentCounts();

  if (!category) {
    return (
      <div className={styles.notFound}>
        <h2>Category not found</h2>
        <Link to="/" className={styles.backLink}><ArrowLeft size={16} /> Go Home</Link>
      </div>
    );
  }

  return (
    <div className={styles.page}>
      <div className={styles.breadcrumb}>
        <Link to="/" className={styles.breadcrumbLink}><ArrowLeft size={15} /> All Categories</Link>
      </div>

      <header className={styles.header}>
        <div className={styles.headerLeft}>
          <span className={styles.icon}>{category.icon}</span>
          <div>
            <h1 className={styles.title}>{category.name}</h1>
            <p className={styles.desc}>{category.description}</p>
          </div>
        </div>
        <div className={styles.countBadge}>
          <LayoutGrid size={14} />
          {catComponents.length} components
        </div>
      </header>

      <div className={styles.grid}>
        {catComponents.map((comp) => (
          <ComponentCard
            key={comp.id}
            component={comp}
            commentCount={commentCounts[comp.id] ?? 0}
          />
        ))}
      </div>
    </div>
  );
}
