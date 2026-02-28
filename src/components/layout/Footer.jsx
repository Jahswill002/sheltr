export function Footer() {
  return (
    <footer className="bg-brand-green text-white mt-16">
      <div className="max-w-4xl mx-auto px-4 py-8">
        <p className="text-sm opacity-90 mb-4">
          Sheltr is not an insurance company. We help you understand your options.
        </p>

        <nav className="flex gap-6 text-sm">
          <a href="#about" className="hover:opacity-80 transition-opacity">
            About
          </a>
          <a href="#how" className="hover:opacity-80 transition-opacity">
            How it works
          </a>
          <a href="#privacy" className="hover:opacity-80 transition-opacity">
            Privacy
          </a>
        </nav>

        <p className="text-xs opacity-70 mt-6">
          &copy; 2026 Sheltr. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
