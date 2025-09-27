/**
 * Footer component. Contains secondary navigation and copyright.
 */
export default function Footer() {
  return (
    <footer role="contentinfo" className="bg-surface border-t border-line text-muted text-sm mt-8">
      <div className="container mx-auto p-4 flex flex-col md:flex-row justify-between items-center space-y-2 md:space-y-0">
        <p>&copy; {new Date().getFullYear()} Block. All rights reserved.</p>
        <nav aria-label="Footer">
          <ul className="flex space-x-4">
            <li>
              <a href="/privacy" className="hover:underline">
                Privacy
              </a>
            </li>
            <li>
              <a href="/terms" className="hover:underline">
                Terms
              </a>
            </li>
            <li>
              <a href="/contact" className="hover:underline">
                Contact
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </footer>
  );
}