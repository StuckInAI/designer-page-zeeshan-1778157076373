import { useState } from 'react';
import { MessageSquare, Send } from 'lucide-react';
import { useComments } from '@/hooks/useComments';
import styles from '@/components/comments/CommentSection.module.css';

type CommentSectionProps = {
  componentId: string;
};

export default function CommentSection({ componentId }: CommentSectionProps) {
  const { comments, addComment } = useComments(componentId);
  const [author, setAuthor] = useState('');
  const [text, setText] = useState('');
  const [error, setError] = useState('');

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!author.trim()) { setError('Please enter your name.'); return; }
    if (!text.trim()) { setError('Please enter a comment.'); return; }
    if (text.trim().length < 3) { setError('Comment is too short.'); return; }
    addComment(author, text);
    setText('');
    setError('');
  }

  function formatTime(ts: number): string {
    const d = new Date(ts);
    return d.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  }

  return (
    <section id="comments" className={styles.section}>
      <div className={styles.heading}>
        <MessageSquare size={20} className={styles.icon} />
        <h3 className={styles.title}>Comments</h3>
        <span className={styles.badge}>{comments.length}</span>
      </div>

      <form onSubmit={handleSubmit} className={styles.form}>
        <div className={styles.formRow}>
          <div className={styles.fieldGroup}>
            <label className={styles.label} htmlFor={`author-${componentId}`}>Name</label>
            <input
              id={`author-${componentId}`}
              type="text"
              placeholder="Your name"
              value={author}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setAuthor(e.target.value)}
              className={styles.input}
              maxLength={60}
            />
          </div>
        </div>
        <div className={styles.fieldGroup}>
          <label className={styles.label} htmlFor={`text-${componentId}`}>Comment</label>
          <textarea
            id={`text-${componentId}`}
            placeholder="Share your thoughts, usage tips, or feedback…"
            value={text}
            onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => setText(e.target.value)}
            className={styles.textarea}
            rows={3}
            maxLength={500}
          />
        </div>
        {error && <p className={styles.error}>{error}</p>}
        <button type="submit" className={styles.submitBtn}>
          <Send size={15} />
          Post Comment
        </button>
      </form>

      <div className={styles.list}>
        {comments.length === 0 ? (
          <div className={styles.empty}>
            <MessageSquare size={28} className={styles.emptyIcon} />
            <p>No comments yet. Be the first!</p>
          </div>
        ) : (
          comments.map((c) => (
            <div key={c.id} className={styles.comment}>
              <div className={styles.commentHeader}>
                <span className={styles.avatar}>{c.author[0].toUpperCase()}</span>
                <div>
                  <p className={styles.commentAuthor}>{c.author}</p>
                  <p className={styles.commentTime}>{formatTime(c.timestamp)}</p>
                </div>
              </div>
              <p className={styles.commentText}>{c.text}</p>
            </div>
          ))
        )}
      </div>
    </section>
  );
}
