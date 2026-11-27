function Navbar() {
  return (
    <header className="navbar">
      <a href="/#home" className="nav-logo">
        USR <span>BUILDERS</span>
      </a>

      <nav className="nav-links">
        <a href="/#home">Home</a>
        <a href="/#about">About</a>
        <a href="/#team">Our Team</a>
        <a href="/#services">Services</a>
        <a href="/#projects">Projects</a>
        <a href="/#why-choose-us">Why Choose Us</a>
        <a href="/#contact">Contact</a>
        <a href="/admin" className="admin-nav-link">Admin</a>
      </nav>
    </header>
  );
}

export default Navbar;