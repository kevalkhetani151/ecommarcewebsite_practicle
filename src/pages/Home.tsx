import { useEffect, useRef } from 'react';
import { useProducts } from '../hooks/useProducts';
import { ProductCard } from '../components/common/ProductCard';
import { Pagination } from '../components/common/Pagination';
import './Home.css';

const SkeletonCard = () => (
  <div className="skeleton-card">
    <div className="skeleton" style={{ aspectRatio: '4/3', marginBottom: 16 }} />
    <div className="skeleton" style={{ height: 12, width: '60%', marginBottom: 10 }} />
    <div className="skeleton" style={{ height: 16, marginBottom: 8 }} />
    <div className="skeleton" style={{ height: 16, width: '80%', marginBottom: 16 }} />
    <div className="skeleton" style={{ height: 40 }} />
  </div>
);

export const Home = () => {
  const { products, categories, total, loading, error, selectedCategory, currentPage, totalPages, searchQuery, changeCategory, changePage, changeSearch } = useProducts();
  const topRef = useRef<HTMLDivElement>(null);

  const handlePage = (page: number) => {
    changePage(page);
    topRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => changeSearch(e.target.value);

  return (
    <main className="home-page">
      <section className="hero">
        <div className="container hero-inner">
          <div className="hero-content">
            <p className="hero-eyebrow">New Season Collection</p>
            <h1 className="hero-title">Premium <em>Picks</em> for<br />Discerning Taste</h1>
            <p className="hero-sub">Curated selection of luxury products, delivered to your door.</p>
          </div>
          <div className="hero-stats">
            <div className="stat"><span className="stat-num">10K+</span><span className="stat-label">Products</span></div>
            <div className="stat-div" />
            <div className="stat"><span className="stat-num">30+</span><span className="stat-label">Categories</span></div>
            <div className="stat-div" />
            <div className="stat"><span className="stat-num">4.8★</span><span className="stat-label">Rating</span></div>
          </div>
        </div>
      </section>

      <div className="container" ref={topRef}>
        <div className="shop-toolbar">
          <div className="search-wrap">
            <svg className="search-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
            </svg>
            <input
              type="search" className="search-input" placeholder="Search products…"
              value={searchQuery} onChange={handleSearch}
            />
            {searchQuery && (
              <button className="search-clear" onClick={() => changeSearch('')} aria-label="Clear">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
              </button>
            )}
          </div>
          <span className="results-count">{total.toLocaleString()} products</span>
        </div>

        <div className="categories-wrap">
          <button className={`tag ${!selectedCategory ? 'active' : ''}`} onClick={() => changeCategory('')}>All</button>
          {categories.map(cat => (
            <button key={cat} className={`tag ${selectedCategory === cat ? 'active' : ''}`} onClick={() => changeCategory(cat)}>
              {cat}
            </button>
          ))}
        </div>

        {error && (
          <div className="error-state">
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>
            </svg>
            <p>{error}</p>
            <button className="btn btn-outline" onClick={() => changePage(currentPage)}>Retry</button>
          </div>
        )}

        <div className="products-grid">
          {loading
            ? [...Array(12)].map((_, i) => <SkeletonCard key={i} />)
            : products.map(p => <ProductCard key={p.id} product={p} />)
          }
        </div>

        {!loading && products.length === 0 && !error && (
          <div className="empty-state">
            <div className="empty-state-icon">🔍</div>
            <h3>No products found</h3>
            <p>Try adjusting your search or filter to find what you're looking for.</p>
            <button className="btn btn-outline" onClick={() => { changeSearch(''); changeCategory(''); }}>Clear filters</button>
          </div>
        )}

        <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={handlePage} />
      </div>
    </main>
  );
};
