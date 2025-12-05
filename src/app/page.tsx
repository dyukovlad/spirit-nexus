import Link from 'next/link';
import styles from './page.module.scss';

export default function HomePage() {
  return (
    <div className={styles.homeContainer}>
      <header className={styles.header}>
        <div className={styles.logo}>
          <h1 className={styles.title}>👻 Spirit Nexus</h1>
          <p className={styles.subtitle}>Real-time Yokai Monitoring System</p>
        </div>
      </header>

      <main className={styles.main}>
        <section className={styles.hero}>
          <h2 className={styles.heroTitle}>
            Monitor Tokyo&apos;s Supernatural Activity
          </h2>
          <p className={styles.heroDescription}>
            Track, analyze, and capture yokai in real-time across all districts
            of Tokyo. Our advanced monitoring system provides instant alerts and
            threat assessments.
          </p>

          <div className={styles.features}>
            <div className={styles.feature}>
              <div className={styles.featureIcon}>🔍</div>
              <h3 className={styles.featureTitle}>Real-time Tracking</h3>
              <p className={styles.featureDescription}>
                Monitor yokai activity as it happens with live updates every 5
                seconds
              </p>
            </div>

            <div className={styles.feature}>
              <div className={styles.featureIcon}>🔒</div>
              <h3 className={styles.featureTitle}>Capture System</h3>
              <p className={styles.featureDescription}>
                Deploy capture teams with our advanced yokai containment
                technology
              </p>
            </div>

            <div className={styles.feature}>
              <div className={styles.featureIcon}>📊</div>
              <h3 className={styles.featureTitle}>Threat Analysis</h3>
              <p className={styles.featureDescription}>
                Assess risk levels with dynamic threat classification and
                reporting
              </p>
            </div>
          </div>

          <Link href="/monitoring" className={styles.ctaButton}>
            Access Dashboard
          </Link>
        </section>
      </main>

      <footer className={styles.footer}>
        <p className={styles.footerText}>{new Date().getFullYear()}</p>
      </footer>
    </div>
  );
}
