'use client';

import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import MonitoringFeature from '@/features/monitoring';
import { NotificationProvider } from '@/shared/lib/context/NotificationContext';
import styles from './ui/page.module.scss';

// Create a client-side query client
const queryClient = new QueryClient();

export default function MonitoringPage() {
  return (
    <QueryClientProvider client={queryClient}>
      <NotificationProvider>
        <div className={styles.container}>
          <header className={styles.header}>
            <h1 className={styles.title}>Spirit Monitoring Dashboard</h1>
            <p className={styles.subtitle}>Real-time monitoring of yokai activities across Tokyo</p>
          </header>
          <MonitoringFeature />
        </div>
      </NotificationProvider>
    </QueryClientProvider>
  );
}