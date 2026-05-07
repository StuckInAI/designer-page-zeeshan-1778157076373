import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { ButtonCategory } from '@/types';
import styles from '@/components/ui/CategoryCard.module.css';

type CategoryCardProps = {
  category: ButtonCategory;
};

export default function CategoryCard({ category }: CategoryCardProps) {
  return (
    <Link to={`/category/${category.id}`} className={styles.card}>
      <div className={styles.icon}>{category.icon}</div>
      <div className={styles.body}>
        <h3 className={styles.name}>{category.name}</h3>
        <p className={styles.desc}>{category.description}</p>
      </div>
      <div className={styles.footer}>
        <span className={styles.count}>{category.count} components</span>
        <ArrowRight size={16} className={styles.arrow} />
      </div>
    </Link>
  );
}
