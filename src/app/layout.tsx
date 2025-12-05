import type { Metadata } from 'next';
import './globals.scss';

export const metadata: Metadata = {
  title: 'Spirit Monitoring Dashboard',
  description: 'Real-time monitoring system for yokai activities across Tokyo',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}
