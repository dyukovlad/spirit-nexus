'use client';

import { useYokaiList } from './lib/useYokaiList';
import YokaiList from './ui/YokaiList';
import { useYokaiSSE } from './lib/hooks/useYokaiSSE';
import ConnectionIndicator from './ui/ConnectionIndicator';
import styles from './ui/monitoring.module.scss';

export default function MonitoringFeature() {
  const { data: yokai, isLoading, isError, refetch } = useYokaiList();
  const { isConnected } = useYokaiSSE(); // Initialize SSE connection for real-time updates

  if (isLoading) {
    return (
      <div className={styles.loadingSpinner}>
        Loading yokai data...
      </div>
    );
  }

  if (isError) {
    return (
      <div className={styles.errorContainer}>
        <h2 className={styles.errorTitle}>Error Loading Data</h2>
        <p className={styles.errorDescription}>There was a problem fetching yokai information</p>
        <button
          className={styles.refreshButton}
          onClick={() => refetch()}
        >
          Try Again
        </button>
      </div>
    );
  }

  return (
    <div className={styles.monitoringContainer}>
      <div className={styles.header}>
        <ConnectionIndicator isConnected={isConnected} />
      </div>
      <YokaiList yokaiList={yokai || []} />
    </div>
  );
}