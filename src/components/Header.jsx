// Header.jsx - THE TOP BAR WITH THE LOGO
// Notes about JSX (HTML inside JavaScript):
//  - "class" is written "className" (because "class" is a reserved word in JavaScript)
//  - SVG words like stroke-width are written strokeWidth (camelCase)

function Header() {
  return (
    <header>
      <div className="logo">
        {/* The logo picture is an SVG drawn with code: steam lines, a cup, a handle and a gold stripe. */}
        <svg viewBox="0 0 64 64" aria-hidden="true">
          <path className="steam" d="M24 22c-4-4 4-7 0-12" fill="none" stroke="#30483B" strokeWidth="3" strokeLinecap="round" />
          <path className="steam s2" d="M34 22c-4-4 4-7 0-12" fill="none" stroke="#30483B" strokeWidth="3" strokeLinecap="round" />
          <path d="M12 28h34v10a15 15 0 0 1-15 15h-4a15 15 0 0 1-15-15z" fill="#30483B" />
          <path d="M46 31h4a6 6 0 0 1 0 12h-5" fill="none" stroke="#30483B" strokeWidth="4" strokeLinecap="round" />
          <path d="M18 34h22" stroke="#D9A441" strokeWidth="3" strokeLinecap="round" />
        </svg>
        <span className="logo-text">CD chai</span>
      </div>
    </header>
  );
}

export default Header;
