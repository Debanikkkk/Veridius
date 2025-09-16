import React from 'react';
import { Search, User, Play } from 'lucide-react';
import styles from './StreamingUI.module.css';

interface Show {
  title: string;
  year: string;
  rating: string;
  duration: string;
}

const StreamingUI: React.FC = () => {
  const topShows: Show[] = [
    { title: "I Know What You Did", year: "2016", rating: "PG13", duration: "2h 42m" },
    { title: "Wicked", year: "2024", rating: "PG13", duration: "1h 50m" },
    { title: "Hannibal", year: "2019", rating: "R", duration: "5 seasons" },
    { title: "I Know What You Did", year: "2016", rating: "PG13", duration: "2h 42m" },
    { title: "Wicked", year: "2024", rating: "PG13", duration: "1h 50m" },
    { title: "Hannibal", year: "2019", rating: "R", duration: "5 seasons" },
    { title: "Hannibal", year: "2019", rating: "R", duration: "5 seasons" }
  ];

  return (
    <div className={styles.container}>
      {/* Header */}
      <header className={styles.header}>
        <div className={styles.headerLeft}>
          <div className={styles.logo}>
            <div className={styles.logoIcon}>V</div>
            <span className={styles.logoText}>VERIDIUS</span>
          </div>
          <nav className={styles.nav}>
            <a href="#" className={styles.navLinkActive}>Home</a>
            <a href="#" className={styles.navLink}>Movies</a>
            <a href="#" className={styles.navLink}>TV Shows</a>
            <a href="#" className={styles.navLink}>My List</a>
          </nav>
        </div>
        <div className={styles.headerRight}>
          <Search className={styles.headerIcon} />
          <User className={styles.headerIcon} />
        </div>
      </header>

      {/* Hero Section */}
      <div className={styles.hero}>
        <div className={styles.heroBackground} />
        
        <div className={styles.heroContent}>
          <div className={styles.heroInfo}>
            <h1 className={styles.heroTitle}>Breaking Bad</h1>
            <div className={styles.heroMeta}>
              <span className={styles.metaText}>5 Seasons</span>
              <span className={styles.metaRating}>R-Rated</span>
              <span className={styles.metaText}>2008</span>
            </div>
            <p className={styles.heroDescription}>
              A chemistry teacher diagnosed with inoperable lung cancer turns to manufacturing and selling methamphetamine with a former student to secure his family's future.
            </p>
            <button className={styles.playButton}>
              <Play className={styles.playIcon} />
              <span>Play</span>
            </button>
          </div>
        </div>
      </div>

      {/* Top TV Shows Section */}
      <div className={styles.section}>
        <h2 className={styles.sectionTitle}>Top TV Shows</h2>
        <div className={styles.showRow}>
          {topShows.map((show: Show, index: number) => (
            <div key={index} className={styles.showCard}>
              <div className={styles.showImageContainer}>
                <div className={styles.showImage}>
                  <div className={styles.showPlaceholder}>
                    <div className={styles.placeholderIcon}></div>
                    {show.title}
                  </div>
                </div>
                <div className={styles.showOverlay}>
                  <Play className={styles.showPlayIcon} />
                </div>
              </div>
              <div className={styles.showInfo}>
                <h3 className={styles.showTitle}>{show.title}</h3>
                <div className={styles.showMeta}>
                  <span className={styles.showRating}>{show.rating}</span>
                  <span className={styles.showYear}>{show.year}</span>
                  <span className={styles.showDuration}>{show.duration}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Recommended For You Section */}
      <div className={styles.section}>
        <h2 className={styles.sectionTitle}>Recommended For You</h2>
        <div className={styles.recommendedGrid}>
          {[...Array(12)].map((_, index: number) => (
            <div key={index} className={styles.recommendedCard}>
              <div className={styles.recommendedImageContainer}>
                <div className={styles.recommendedImage}>
                  <div className={styles.recommendedPlaceholder}>
                    <div className={styles.placeholderIconSmall}></div>
                    Poster
                  </div>
                </div>
                <div className={styles.recommendedOverlay}>
                  <Play className={styles.recommendedPlayIcon} />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default StreamingUI;