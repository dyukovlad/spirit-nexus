import { Yokai } from '@/shared/types/yokai';
import YokaiCard from './YokaiCard';
import styles from './YokaiList.module.scss';

interface YokaiListProps {
  yokaiList: Yokai[];
}

export default function YokaiList({ yokaiList }: YokaiListProps) {
  const activeYokai = yokaiList.filter(y => y.status === 'Active');
  const capturedYokai = yokaiList.filter(y => y.status === 'Captured');
  const escapedYokai = yokaiList.filter(y => y.status === 'Escaped');

  return (
    <div className={styles.container}>
      <div className={styles.stats}>
        <div className={styles.statItem}>
          <span className={styles.statNumber}>{activeYokai.length}</span>
          <span className={styles.statLabel}>Active Yokai</span>
        </div>
        <div className={styles.statItem}>
          <span className={styles.statNumber}>{capturedYokai.length}</span>
          <span className={styles.statLabel}>Captured</span>
        </div>
        <div className={styles.statItem}>
          <span className={styles.statNumber}>{escapedYokai.length}</span>
          <span className={styles.statLabel}>Escaped</span>
        </div>
      </div>

      <div className={styles.filter}>
        <h2 className={styles.sectionTitle}>Active Yokai</h2>
        <div className={styles.grid}>
          {activeYokai.map((yokai) => (
            <YokaiCard key={yokai.id} yokai={yokai} />
          ))}
        </div>
      </div>

      {capturedYokai.length > 0 && (
        <div className={styles.filter}>
          <h2 className={styles.sectionTitle}>Captured Yokai</h2>
          <div className={styles.grid}>
            {capturedYokai.map((yokai) => (
              <YokaiCard key={yokai.id} yokai={yokai} />
            ))}
          </div>
        </div>
      )}

      {escapedYokai.length > 0 && (
        <div className={styles.filter}>
          <h2 className={styles.sectionTitle}>Escaped Yokai</h2>
          <div className={styles.grid}>
            {escapedYokai.map((yokai) => (
              <YokaiCard key={yokai.id} yokai={yokai} />
            ))}
          </div>
        </div>
      )}

      {yokaiList.length === 0 && (
        <div className={styles.emptyState}>
          <div className={styles.emptyIcon}>👻</div>
          <h3 className={styles.emptyTitle}>No Yokai Detected</h3>
          <p className={styles.emptyDescription}>Spirit activity is currently low across Tokyo</p>
        </div>
      )}
    </div>
  );
}