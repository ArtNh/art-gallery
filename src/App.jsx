import React, { useState, useEffect } from 'react';
import { categories, artworks, personalInfo } from './data/artworks';

function App() {
  const [currentTab, setCurrentTab] = useState('home'); // 'home' or 'gallery'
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
      newIndex = 0;
    } else if (newIndex < 0) {
      newIndex = filteredArtworks.length - 1;
    }

    setActiveArtwork(filteredArtworks[newIndex]);
  };

  return (
    <div className="app-container">
      <div className="bg-architecture" aria-hidden="true"></div>
      {/* Header Section */}
      <header className="app-header">
        <button onClick={() => setCurrentTab('home')} className="logo-group" style={{ background: 'none', border: 'none', textAlign: 'left' }}>
          <h1 className="logo-title">{personalInfo.alias}</h1>
          <p className="logo-subtitle">Archive</p>
        </button>
        <nav className="nav-links">
          <button 
            onClick={() => setCurrentTab('home')} 
            className={`nav-button ${currentTab === 'home' ? 'active' : ''}`}
          >
            个人主页
          </button>
          <button 
            onClick={() => setCurrentTab('gallery')} 
            className={`nav-button ${currentTab === 'gallery' ? 'active' : ''}`}
          >
            作品画廊
          </button>
        </nav>
      </header>

      {/* Main Content Area */}
      {currentTab === 'home' ? (
        /* 1. Personal Homepage View */
        <div className="home-layout">
          
          {/* Hero Section */}
          <section className="home-hero">
            <div className="home-hero-text">
              <span className="home-hero-subtitle">Portfolio & Archive</span>
              <h2 className="home-hero-title">
                {personalInfo.name}
                <span style={{ display: 'block', fontSize: '0.45em', letterSpacing: '0.15em', fontWeight: 300, color: 'var(--fg-secondary)', marginTop: '0.5rem' }}>
                  {personalInfo.englishName}
                </span>
              </h2>
              <p className="home-hero-desc">
                {personalInfo.title}
                <br />
                毕业于{personalInfo.university} · {personalInfo.major}
              </p>
              <button 
                onClick={() => setCurrentTab('gallery')} 
                className="filter-btn" 
                style={{ alignSelf: 'flex-start', marginTop: '1rem', backgroundColor: 'var(--fg-primary)', color: 'var(--bg-primary)', borderColor: 'var(--fg-primary)' }}
              >
                浏览作品画廊 →
              </button>
            </div>
            <div className="home-hero-image-wrapper">
              <img 
                src="/assets/homepage_hero.png" 
                alt="Architectural space concept" 
                className="home-hero-image"
              />
            </div>
          </section>

          {/* About Me Section */}
          <section className="home-section">
            <h3 className="section-title">设计理念</h3>
            <div className="section-content">
              <p className="about-text">
                {personalInfo.bio}
              </p>
            </div>
          </section>

          {/* Skills Section */}
          <section className="home-section">
            <h3 className="section-title">专业技能</h3>
            <div className="section-content">
              <div className="skills-grid">
                {personalInfo.skills.map((skill, index) => (
                  <div key={index} className="skill-card">
                    <div className="skill-header">
                      <span className="skill-name">{skill.name}</span>
                      <span className="skill-value">{skill.value}</span>
                    </div>
                    <div className="skill-details">{skill.details}</div>
                    <div className="skill-progress-bg">
                      <div className="skill-progress-bar" style={{ width: skill.value }}></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Education & Experience Section */}
          <section className="home-section">
            <h3 className="section-title">教育与履历</h3>
            <div className="section-content">
              <div className="timeline">
                {/* Education */}
                {personalInfo.education.map((edu, index) => (
                  <div key={`edu-${index}`} className="timeline-item">
                    <div className="timeline-dot"></div>
                    <div className="timeline-header">
                      <span className="timeline-year">{edu.year}</span>
                      <span className="timeline-title">{edu.school}</span>
                    </div>
                    <div className="timeline-subtitle">{edu.major}</div>
                    <p className="timeline-desc" style={{ marginTop: '0.5rem' }}>{edu.desc}</p>
                  </div>
                ))}

                {/* Exhibitions */}
                {personalInfo.exhibitions.map((exh, index) => (
                  <div key={`exh-${index}`} className="timeline-item">
                    <div className="timeline-dot"></div>
                    <div className="timeline-header">
                      <span className="timeline-year">{exh.year}</span>
                      <span className="timeline-title">{exh.title}</span>
                    </div>
                    <p className="timeline-desc">{exh.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Contact Section */}
          <section className="home-section">
            <h3 className="section-title">取得联系</h3>
            <div className="section-content">
              <div className="contact-grid">
                <div className="contact-card">
                  <span className="contact-label">电子邮箱</span>
                  <a href={`mailto:${personalInfo.email}`} className="contact-value" style={{ color: 'var(--fg-primary)', textDecoration: 'none' }}>
                    {personalInfo.email}
                  </a>
                </div>
                <div className="contact-card">
                  <span className="contact-label">微信</span>
                  <span className="contact-value">{personalInfo.wechat}</span>
                </div>
                <div className="contact-card">
                  <span className="contact-label">所在地</span>
                  <span className="contact-value">{personalInfo.location}</span>
                </div>
              </div>
            </div>
          </section>

        </div>
      ) : (
        /* 2. Gallery Portfolio View */
        <div className="gallery-wrapper">
          {/* Subtitle & Title */}
          <section className="hero-section" style={{ marginBottom: '2.5rem' }}>
            <span className="hero-subtitle">Artwork Archive</span>
            <h2 className="hero-title">创作记录</h2>
            <p className="hero-desc">
              分类展示从纯艺手绘到空间渲染的数字资产档案，点击卡片可查看详细的作品故事及参数。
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

          {/* Grid */}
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
            <div style={{ textAlign: 'center', padding: '5rem 2rem', color: 'var(--fg-secondary)' }}>
              没有找到该分类下的作品。
            </div>
          )}
        </div>
      )}

      {/* Footer Section */}
      <footer className="app-footer">
        <div className="footer-left">
          © {new Date().getFullYear()} {personalInfo.alias}. 保留所有权利.
        </div>
        <div className="footer-right">
          <button onClick={() => setCurrentTab('home')} className="footer-link" style={{ background: 'none', border: 'none', fontFamily: 'var(--font-sans)', fontSize: '0.8rem' }}>关于我</button>
          <button onClick={() => setCurrentTab('gallery')} className="footer-link" style={{ background: 'none', border: 'none', fontFamily: 'var(--font-sans)', fontSize: '0.8rem' }}>作品画廊</button>
        </div>
      </footer>

      {/* Lightbox / Modal Modal */}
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
