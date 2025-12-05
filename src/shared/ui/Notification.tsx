'use client';

import { useEffect, useState } from 'react';
import styles from './Notification.module.scss';

type NotificationType = 'success' | 'error' | 'info' | 'warning';

interface NotificationProps {
  message: string;
  type?: NotificationType;
  duration?: number;
  onClose?: () => void;
}

const Notification = ({ message, type = 'info', duration = 5000, onClose }: NotificationProps) => {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    if (duration > 0) {
      const timer = setTimeout(() => {
        handleClose();
      }, duration);

      return () => clearTimeout(timer);
    }
  }, [duration]);

  const handleClose = () => {
    setVisible(false);
    if (onClose) {
      onClose();
    }
  };

  if (!visible) return null;

  const typeClass = {
    success: styles.success,
    error: styles.error,
    info: styles.info,
    warning: styles.warning,
  }[type];

  return (
    <div className={`${styles.notification} ${typeClass}`}>
      <div className={styles.content}>
        <span className={styles.message}>{message}</span>
        <button className={styles.closeButton} onClick={handleClose}>
          ×
        </button>
      </div>
    </div>
  );
};

export default Notification;