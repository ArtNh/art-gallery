import React, { useState, useEffect } from 'react';
import { categories, artworks, coverArtworks } from './data/artworks';

function App() {
  const [activeTab, setActiveTab] = useState('home'); // 'home' | 'gallery'
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [activeArtwork, setActiveArtwork] = useState(null);

  // Filtered artworks list for the Gallery page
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
  }, [activeArtwork, filteredArtworks]);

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
    
    // Choose list based on the type of active artwork
    const list = activeArtwork.id.startsWith('cover-') ? coverArtworks : filteredArtworks;
    const currentIndex = list.findIndex(art => art.id === activeArtwork.id);
    if (currentIndex === -1) return;

    let newIndex = currentIndex + direction;
    if (newIndex >= list.length) {
      newIndex = 0;
    } else if (newIndex < 0) {
      newIndex = list.length - 1;
    }

    setActiveArtwork(list[newIndex]);
  };

  return (
    <div className="app-container">
      {/* Header Section */}
      <header className="app-header">
        <div className="logo-group" onClick={() => setActiveTab('home')} style={{ cursor: 'pointer' }}>
          <h1 className="logo-title">ARTNH</h1>
          <p className="logo-subtitle">Archive</p>
        </div>
        <nav className="nav-links">
          <button 
            onClick={() => setActiveTab('home')} 
            className={`nav-item ${activeTab === 'home' ? 'active' : ''}`}
            style={{ background: 'none', border: 'none', cursor: 'pointer' }}
          >
            首页
          </button>
          <button 
            onClick={() => {
              setActiveTab('gallery');
              setSelectedFilter('all');
            }} 
            className={`nav-item ${activeTab === 'gallery' ? 'active' : ''}`}
            style={{ background: 'none', border: 'none', cursor: 'pointer' }}
          >
            作品画廊
          </button>
        </nav>
      </header>

      {/* Conditional Rendering based on activeTab */}
      {activeTab === 'home' ? (
        /* Home View */
        <div className="home-view">
          <section className="profile-hero">
            <span className="profile-subtitle">Spatial Designer & Artist</span>
            <h1 className="profile-name">崔金林 <span className="eng-name">/ CUI JIN-LIN</span></h1>
            <div className="profile-divider"></div>
            <p className="profile-desc">
              毕业于陕西理工大学环境设计专业。致力于在空间设计与感性表现之间寻求平衡，
              通过数字绘画、建筑表现、3D 渲染与传统手绘，探索空间与情绪的共鸣。
            </p>
          </section>

          {/* New Pinned Cover Gallery Section */}
          <section className="cover-section">
            <h3 className="section-title">封面画作 / COVER ARTWORKS</h3>
            <div className="home-cover-gallery">
              {coverArtworks.map((art) => (
                <div 
                  key={art.id} 
                  className="cover-item"
                  onClick={() => openLightbox(art)}
                >
                  <div className="cover-image-wrapper">
                    <img src={art.image} alt={art.title} className="cover-image" />
                  </div>
                  <div className="cover-info">
                    <h4 className="cover-title">{art.title}</h4>
                    <p className="cover-meta">{art.category} · {art.year}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Specialties / Core Disciplines */}
          <section className="specialties-section">
            <h3 className="section-title">专业领域 / DISCIPLINES</h3>
            <div className="specialties-grid">
              <div className="specialty-card">
                <div className="card-num">01</div>
                <h4 className="card-title">空间设计 / Spatial Design</h4>
                <p className="card-desc">探索人、自然与建筑的和谐尺度，注重动线规划与功能性，创造具有独特情绪和体验的室内与公共空间。</p>
              </div>
              <div className="specialty-card">
                <div className="card-num">02</div>
                <h4 className="card-title">环境艺术 / Environmental Art</h4>
                <p className="card-desc">结合景观设计与人文精神，打造具有场所精神的室外空间与建筑外观表现，使环境与建筑自然融合。</p>
              </div>
              <div className="specialty-card">
                <div className="card-num">03</div>
                <h4 className="card-title">数字化表现 / Digital Rendering</h4>
                <p className="card-desc">熟练运用数码手绘、3D 渲染及视觉设计，将设计概念转化为高清晰度、强光影氛围的视觉效果图。</p>
              </div>
            </div>
          </section>

          {/* Explore Gallery CTA */}
          <section className="cta-section">
            <button className="cta-button" onClick={() => {
              setActiveTab('gallery');
              setSelectedFilter('all');
            }}>
              探索作品画廊 Explore Gallery
              <svg className="cta-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M5 12h14M12 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
          </section>

          {/* Contact Section */}
          <section className="contact-section">
            <h3 className="section-title">联系方式 / CONTACT</h3>
            <div className="contact-grid">
              <div className="contact-item">
                <span className="contact-label">EMAIL</span>
                <span className="contact-value">contact@artnh.cn</span>
              </div>
              <div className="contact-item">
                <span className="contact-label">LOCATION</span>
                <span className="contact-value">中国 · 陕西</span>
              </div>
              <div className="contact-item">
                <span className="contact-label">WEBSITE</span>
                <span className="contact-value">art.artnh.cn</span>
              </div>
            </div>
          </section>
        </div>
      ) : (
        /* Gallery View */
        <div className="gallery-view">
          {/* Gallery Header Info */}
          <section className="hero-section">
            <span className="hero-subtitle">Online Portfolio</span>
            <h2 className="hero-title">大学四年艺术资产与数字绘画作品的线上档案馆</h2>
            <p className="hero-desc">
              这里展示了从造型基础到设计实践的精选作品。使用分类标签或点击作品卡片可浏览大图和设计阐述。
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
        </div>
      )}

      {/* Footer Section */}
      <footer className="app-footer">
        <div className="footer-left">
          © {new Date().getFullYear()} ARTNH.CN. 保留所有权利.
        </div>
        <div className="footer-right">
          <button 
            onClick={() => setActiveTab('home')} 
            className="footer-link-btn"
            style={{ background: 'none', border: 'none', color: 'inherit', font: 'inherit', cursor: 'pointer' }}
          >
            关于我
          </button>
          <button 
            onClick={() => {
              setActiveTab('gallery');
              setSelectedFilter('all');
            }} 
            className="footer-link-btn"
            style={{ background: 'none', border: 'none', color: 'inherit', font: 'inherit', cursor: 'pointer', marginLeft: '1.5rem' }}
          >
            画廊
          </button>
        </div>
      </footer>

      {/* Lightbox / Modal */}
      {activeArtwork && (
        <div className="lightbox-overlay" onClick={closeLightbox}>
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
