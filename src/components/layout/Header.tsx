import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, X, Layers } from 'lucide-react';
import { useSearch } from '@/hooks/useSearch';
import styles from '@/components/layout/Header.module.css';

export default function Header() {
  const [searchOpen, setSearchOpen] = useState(false);
  const { query, setQuery, results } = useSearch();
  const navigate = useNavigate();

  function handleResultClick(categoryId: string, componentId: string) {
    setSearchOpen(false);
    setQuery('');
    navigate(`/category/${categoryId}/component/${componentId}`);
  }

  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <Link to="/" className={styles.logo}>
          <Layers size={22} className={styles.logoIcon} />
          <span>ButtonKit</span>
        </Link>

        <nav className={styles.nav}>
          <Link to="/" className={styles.navLink}>Components</Link>
          <a href="#" className={styles.navLink}>Docs</a>
          <a href="#" className={styles.navLink}>GitHub</a>
        </nav>

        <div className={styles.actions}>
          <button
            className={styles.searchBtn}
            onClick={() => setSearchOpen((v) => !v)}
            aria-label="Toggle search"
          >
            {searchOpen ? <X size={18} /> : <Search size={18} />}
          </button>
        </div>
      </div>

      {searchOpen && (
        <div className={styles.searchBar}>
          <div className={styles.searchInputWrap}>
            <Search size={16} className={styles.searchIcon} />
            <input
              autoFocus
              type="text"
              placeholder="Search buttons… (e.g. pulse, gradient, loading)"
              value={query}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setQuery(e.target.value)}
              className={styles.searchInput}
            />
            {query && (
              <button onClick={() => setQuery('')} className={styles.clearBtn}>
                <X size={14} />
              </button>
            )}
          </div>
          {query && (
            <div className={styles.searchResults}>
              {results.length === 0 ? (
                <p className={styles.noResults}>No results for "{query}"</p>
              ) : (
                results.map((r) => (
                  <button
                    key={r.id}
                    className={styles.resultItem}
                    onClick={() => handleResultClick(r.categoryId, r.id)}
                  >
                    <span className={styles.resultName}>{r.name}</span>
                    <span className={styles.resultTags}>{r.tags.join(', ')}</span>
                  </button>
                ))
              )}
            </div>
          )}
        </div>
      )}
    </header>
  );
}
