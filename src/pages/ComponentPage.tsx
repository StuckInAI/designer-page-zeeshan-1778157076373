import { useParams, Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { components } from '@/data/components';
import { categories } from '@/data/categories';
import CodeBlock from '@/components/demo/CodeBlock';
import LiveButtonDemo from '@/components/demo/LiveButtonDemo';
import CommentSection from '@/components/comments/CommentSection';
import { useComments } from '@/hooks/useComments';

export default function ComponentPage() {
  const { categoryId, componentId } = useParams<{ categoryId: string; componentId: string }>();

  const component = components.find(
    (c) => c.id === componentId && c.categoryId === categoryId
  );
  const category = categories.find((c) => c.id === categoryId);
  const { comments } = useComments(componentId ?? '');

  if (!component || !category) {
    return (
      <div style={{ padding: '4rem 2rem', textAlign: 'center', color: 'var(--color-text-muted)' }}>
        <p>Component not found.</p>
        <Link to="/" style={{ color: 'var(--color-primary)' }}>← Back to Home</Link>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: 860, margin: '0 auto', padding: '2.5rem 1.5rem' }}>
      <div style={{ marginBottom: '1.5rem' }}>
        <Link
          to={`/category/${categoryId}`}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.4rem',
            color: 'var(--color-text-muted)',
            textDecoration: 'none',
            fontSize: '0.875rem',
            fontWeight: 500,
          }}
        >
          <ArrowLeft size={16} />
          {category.name}
        </Link>
      </div>

      <h1 style={{ fontSize: '1.75rem', fontWeight: 800, color: 'var(--color-text)', marginBottom: '0.5rem' }}>
        {component.name}
      </h1>
      <p style={{ color: 'var(--color-text-muted)', marginBottom: '2rem', lineHeight: 1.65 }}>
        {component.description}
      </p>

      <div
        style={{
          background: 'var(--color-surface)',
          border: '1px solid var(--color-border)',
          borderRadius: 'var(--radius-xl)',
          padding: '3rem 2rem',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          marginBottom: '2rem',
        }}
      >
        <LiveButtonDemo component={component} large />
      </div>

      <div style={{ marginBottom: '2rem' }}>
        <h2 style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--color-text)', marginBottom: '0.75rem' }}>JSX</h2>
        <CodeBlock code={component.code.jsx} language="xml" />
      </div>

      <div style={{ marginBottom: '2.5rem' }}>
        <h2 style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--color-text)', marginBottom: '0.75rem' }}>CSS</h2>
        <CodeBlock code={component.code.css} language="css" />
      </div>

      <div style={{ marginBottom: '1rem' }}>
        <span style={{
          fontSize: '0.75rem',
          fontWeight: 700,
          color: 'var(--color-text-faint)',
          textTransform: 'uppercase',
          letterSpacing: '0.08em',
        }}>Tags</span>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginTop: '0.4rem' }}>
          {component.tags.map((tag) => (
            <span
              key={tag}
              style={{
                fontSize: '0.72rem',
                fontWeight: 600,
                padding: '2px 8px',
                background: 'var(--color-surface-3)',
                color: 'var(--color-text-faint)',
                borderRadius: 'var(--radius-full)',
              }}
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      <CommentSection componentId={component.id} />
      <p style={{ display: 'none' }}>{comments.length}</p>
    </div>
  );
}
