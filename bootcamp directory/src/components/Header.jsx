function Header() {
  return (
    <>
      <nav className="navbar">
        <div className="brand">
          <span className="logo">🎓</span>
          <h2>Bootcamp</h2>
        </div>

        <span>Student directory</span>
      </nav>

      <header className="hero">
        <div className="hero-text">
          <p className="eyebrow">BOOTCAMP COMMUNITY</p>

          <h1>Student Directory</h1>

          <p>Find students by name or specialization.</p>
        </div>

      </header>
    </>
  );
}

export default Header;