import styles from './ConnectionIndicator.module.scss';

interface ConnectionIndicatorProps {
  isConnected: boolean;
}

export default function ConnectionIndicator({ isConnected }: ConnectionIndicatorProps) {
  return (
    <div className={styles.indicator}>
      <div className={`${styles.dot} ${isConnected ? styles.connected : styles.disconnected}`} />
      <span className={styles.text}>
        {isConnected ? 'Connected' : 'Connecting...'}
      </span>
    </div>
  );
}