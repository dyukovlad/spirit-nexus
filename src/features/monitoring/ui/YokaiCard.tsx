import { Yokai } from '@/shared/types/yokai';
import { useCaptureYokai } from '../lib/useCaptureYokai';
import styles from './YokaiCard.module.scss';

interface YokaiCardProps {
  yokai: Yokai;
}

export default function YokaiCard({ yokai }: YokaiCardProps) {
  const { mutate: captureYokai, isPending } = useCaptureYokai();

  const handleCapture = () => {
    captureYokai(yokai.id);
  };

  // Determine threat level color class
  const threatLevelClass = {
    'Low': styles.low,
    'Medium': styles.medium,
    'High': styles.high,
    'Critical': styles.critical,
  }[yokai.threatLevel];

  // Determine status class
  const statusClass = {
    'Active': styles.active,
    'Captured': styles.captured,
    'Escaped': styles.escaped,
  }[yokai.status];

  return (
    <div className={`${styles.card} ${threatLevelClass}`}>
      <h3 className={styles.name}>{yokai.name}</h3>
      <div className={styles.info}>
        <p><strong>Location:</strong> <span className={styles.location}>{yokai.location}</span></p>
        <p><strong>Threat Level:</strong> <span className={`${styles.threatLevel} ${threatLevelClass}`}>{yokai.threatLevel}</span></p>
        <p><strong>Status:</strong> <span className={`${styles.status} ${styles.statusIcon} ${statusClass} ${styles[yokai.status.toLowerCase()]}`}>{yokai.status}</span></p>
        <p><strong>Last Updated:</strong> <span>{new Date(yokai.updatedAt).toLocaleTimeString()}</span></p>
      </div>
      <div className={styles.actions}>
        <button
          onClick={handleCapture}
          disabled={yokai.status === 'Captured' || isPending}
          className={styles.captureBtn}
        >
          {isPending ? (
            <>
              <span>🔄</span> Capturing...
            </>
          ) : yokai.status === 'Captured' ? (
            <>
              <span>🔒</span> Captured
            </>
          ) : (
            <>
              <span>🔒</span> Capture
            </>
          )}
        </button>
      </div>
    </div>
  );
}