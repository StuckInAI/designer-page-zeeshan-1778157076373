import { Link } from 'react-router-dom';
import { MessageSquare, Code2 } from 'lucide-react';
import { ButtonComponent } from '@/types';
import styles from '@/components/ui/ComponentCard.module.css';
import LiveButtonDemo from '@/components/demo/LiveButtonDemo';

type ComponentCardProps = {
  component: ButtonComponent;
  commentCount: number;
};

export default function ComponentCard({ component, commentCount }: ComponentCardProps) {
  return (
    <div className={styles.card}>
      <div className={styles.demo}>
        <LiveButtonDemo component={component} />
      </div>
      <div className={styles.info}>
        <h3 className={styles.name}>{component.name}</h3>
        <p className={styles.desc}>{component.description}</p>
        <div className={styles.tags}>
          {component.tags.map((tag) => (
            <span key={tag} className={styles.tag}>{tag}</span>
          ))}
        </div>
        <div className={styles.actions}>
          <Link
            to={`/category/${component.categoryId}/component/${component.id}`}
            className={styles.viewBtn}
          >
            <Code2 size={14} />
            View Code
          </Link>
          <Link
            to={`/category/${component.categoryId}/component/${component.id}#comments`}
            className={styles.commentBtn}
          >
            <MessageSquare size={14} />
            {commentCount}
          </Link>
        </div>
      </div>
    </div>
  );
}
