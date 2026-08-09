import type { Metadata } from 'next';
import type { ReactNode } from 'react';

import { AuthProvider } from '../lib/auth-context';
import './globals.css';

export const metadata: Metadata = {
  title: 'Secure Notes',
  description: 'Note-taking with JWT auth and role-based access control',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <AuthProvider>{children}</AuthProvider>
      </body>
    </html>
  );
}
