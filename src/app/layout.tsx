import { Suspense } from "react";
import AhiruAnalytics from "./AhiruAnalytics";
import type { Metadata } from 'next';
import './globals.css';
import '../App.css';

export const metadata: Metadata = {
  title: 'Shortcut English',
  description: 'Learn keyboard shortcuts while fighting an AI rival.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <div id="root">{children}</div>
        <Suspense fallback={null}><AhiruAnalytics /></Suspense>
      </body>
    </html>
  );
}
