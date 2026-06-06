import React, { useState, useEffect } from 'react';
import { categories, artworks } from './data/artworks';

function App() {
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [activeArtwork, setActiveArtwork] = useState(null);

  // Filtered artworks list
  const filteredArtworks = selectedFilter === 'all'
    ? artworks
    : artworks.filter(art => art.categoryKey === selectedFilter);

  // Handle keyboard navigation in Lightbox
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!activeArtwork) return;

      if (e.key === 'Escape') {
        closeLightbox();
      } else if (e.key === 'ArrowRight' || e.key === 'Right') {
        navigateArtwork(1);
      } else if (e.key === 'ArrowLeft' || e.key === 'Left') {
        navigateArtwork(-1);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeArtwork]);

  const openLightbox = (artwork) => {
    setActiveArtwork(artwork);
    document.body.style.overflow = 'hidden'; // Lock scrolling
  };

  const closeLightbox = () => {
    setActiveArtwork(null);
    document.body.style.overflow = ''; // Restore scrolling
  };

  const navigateArtwork = (direction) => {
    if (!activeArtwork) return;
    const currentIndex = filteredArtworks.findIndex(art => art.id === activeArtwork.id);
    if (currentIndex === -1) return;

    let newIndex = currentIndex + direction;
    if (newIndex >= filteredArtworks.length) {
      newIndex = 0; // Wrap to first
    } else if (newIndex < 0) {
      newIndex = filteredArtworks.length - 1; // Wrap to last
    }

    setActiveArtwork(filteredArtworks[newIndex]);
  };

  return (
    <div className="app-container">
      {/* Header Section */}
      <header className="app-header">
        <a href="/" className="logo-group">
          <h1 className="logo-title">ARTNH</h1>
          <p className="logo-subtitle">Archive</p>
        </a>
        <nav className="nav-links">
          <a href="https://www.artnh.cn" className="nav-item">个人主页</a>
          <a href="/" className="nav-item active">画廊</a>
          <a href="https://github.com/ArtNh/art-gallery" target="_blank" rel="noopener noreferrer" className="nav-item">GitHub</a>
        </nav>
      </header>

      {/* Hero / Intro Section */}
      <section className="hero-section">
        <span className="hero-subtitle">Online Portfolio</span>
        <h2 className="hero-title">大学四年艺术资产与数字绘画作品的线上档案馆</h2>
        <p className="hero-desc">
          这里记录了从大一的基础造型训练，到大三、大四的数字化视觉创作与空间表现设计。
          在冷调与光影的交错中，探索艺术与空间设计的边界。
        </p>
      </section>

      {/* Categories Filter Tabs */}
      <nav className="filter-container" aria-label="作品分类">
        {categories.map((category) => (
          <button
            key={category.key}
            onClick={() => setSelectedFilter(category.key)}
            className={`filter-btn ${selectedFilter === category.key ? 'active' : ''}`}
          >
            {category.label}
          </button>
        ))}
      </nav>

      {/* Masonry Gallery Grid */}
      <main className="gallery-wrapper">
        <div className="gallery-grid">
          {filteredArtworks.map((art) => (
            <article
              key={art.id}
              className="gallery-item"
              onClick={() => openLightbox(art)}
            >
              <div className="image-container">
                <img
                  src={art.image}
                  alt={art.title}
                  className="gallery-image"
                  loading="lazy"
                />
              </div>
              <div className="item-overlay">
                <h3 className="item-title">{art.title}</h3>
                <div className="item-meta">
                  <span className="item-category">{art.category}</span>
                  <span className="item-year">{art.year}</span>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Empty State */}
        {filteredArtworks.length === 0 && (
          <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--fg-secondary)' }}>
            没有找到该分类下的作品。
          </div>
        )}
      </main>

      {/* Footer Section */}
      <footer className="app-footer">
        <div className="footer-left">
          © {new Date().getFullYear()} ARTNH.CN. 保留所有权利.
        </div>
        <div className="footer-right">
          <a href="https://www.artnh.cn" className="footer-link">关于我</a>
          <a href="https://github.com/ArtNh" target="_blank" rel="noopener noreferrer" className="footer-link">GitHub</a>
        </div>
      </footer>

      {/* Lightbox / Modal Modal */}
      {activeArtwork && (
        <div className="lightbox-overlay" onClick={closeLightbox}>
          {/* Prevent clicks on container from closing the modal */}
          <div className="lightbox-container" onClick={(e) => e.stopPropagation()}>
            
            {/* Close Button */}
            <button className="close-btn" onClick={closeLightbox} aria-label="关闭">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M18 6L6 18M6 6l12 12" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>

            {/* Left/Prev Arrow */}
            <button className="nav-arrow prev" onClick={() => navigateArtwork(-1)} aria-label="上一张">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M15 19l-7-7 7-7" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>

            {/* Image Section */}
            <div className="lightbox-media">
              <img
                src={activeArtwork.image}
                alt={activeArtwork.title}
                className="lightbox-image"
              />
            </div>

            {/* Right/Next Arrow */}
            <button className="nav-arrow next" onClick={() => navigateArtwork(1)} aria-label="下一张">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M9 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>

            {/* Details Section */}
            <div className="lightbox-details">
              <div className="details-content">
                <span className="lightbox-category">{activeArtwork.category}</span>
                <h2 className="lightbox-title">{activeArtwork.title}</h2>
                
                <div className="details-grid">
                  <span className="details-label">创作年代</span>
                  <span className="details-value">{activeArtwork.year} 年</span>
                  
                  <span className="details-label">材料媒介</span>
                  <span className="details-value">{activeArtwork.medium}</span>
                  
                  <span className="details-label">作品尺寸</span>
                  <span className="details-value">{activeArtwork.dimensions}</span>
                </div>

                <p className="lightbox-desc">{activeArtwork.description}</p>
              </div>
              
              <div style={{ color: 'var(--fg-muted)', fontSize: '0.75rem', letterSpacing: '0.05em' }}>
                使用键盘 ← / → 方向键切换，Esc 键关闭
              </div>
            </div>

          </div>
        </div>
      )}
    </div>
  );
}

export default App;
