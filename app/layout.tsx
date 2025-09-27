import './globals.css';
import type { Metadata } from 'next';
import Header from '../components/Header';
import Footer from '../components/Footer';
import Ticker from '../components/Ticker';

export const metadata: Metadata = {
  title: 'Block Markets',
  description: 'Up‑to‑date cryptocurrency market data and news.',
};

/**
 * Root layout wraps all pages with consistent chrome: skip links, header,
 * market ticker and footer. The HTML element is marked as dark by default.
 */
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <body className="bg-bg text-text font-sans antialiased min-h-screen flex flex-col">
        {/* Skip link for keyboard users to jump past nav/ticker to main content */}
        <a href="#main" className="skip-link">Skip to main content</a>
        <Header />
        {/* Global market ticker sits below navigation */}
        <Ticker />
        <main id="main" role="main" className="flex-1 container mx-auto p-4">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}