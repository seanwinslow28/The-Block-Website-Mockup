import Link from 'next/link';
import { HamburgerMenuIcon } from '@radix-ui/react-icons';

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/news', label: 'News' },
  { href: '/prices', label: 'Prices' },
  { href: '/dashboards', label: 'Dashboards' },
  { href: '/research', label: 'Research' },
  { href: '/podcasts', label: 'Podcasts' },
  { href: '/events', label: 'Events' },
  { href: '/campus', label: 'Campus' },
  { href: '/pro', label: 'Pro' },
  { href: '/newsletters', label: 'Newsletters' },
  { href: '/company', label: 'Company' },
  { href: '/utility', label: 'Utility' },
];

/**
 * Header component includes the primary navigation. The nav is wrapped
 * in a `<nav>` element with `aria-label` for screen readers. This stub
 * does not implement a full mega menu but lays the foundation. Mobile
 * layouts could hide the links behind a hamburger using Radix Popover.
 */
export default function Header() {
  return (
    <header className="bg-surface border-b border-line sticky top-0 w-full z-50">
      <div className="container mx-auto flex items-center justify-between p-4">
        <Link href="/" className="text-lg font-semibold flex items-center space-x-2">
          <span>Block</span>
        </Link>
        <nav aria-label="Primary" className="hidden md:block">
          <ul className="flex space-x-4">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="hover:underline text-muted hover:text-text transition-colors"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        {/* Placeholder for auth buttons or dark mode toggle */}
        <div className="flex items-center space-x-4">
          <Link href="/signin" className="text-muted hover:text-text text-sm">
            Sign In
          </Link>
          <Link href="/signup" className="bg-brand text-bg px-3 py-1 rounded hover:bg-brand-strong text-sm">
            Join Pro
          </Link>
        </div>
        {/* Mobile menu trigger */}
        <button
          className="md:hidden text-muted hover:text-text p-2"
          aria-label="Open navigation menu"
        >
          <HamburgerMenuIcon />
        </button>
      </div>
    </header>
  );
}