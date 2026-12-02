import Link from "next/link";

export default function NavBar() {
  return (
    <header className="navbar">
      <div className="navbar-inner">
        <Link href="/" className="brand">
          🍽️ NextBites
        </Link>
        <nav className="nav-links" aria-label="Main navigation">
          <Link href="/">Home</Link>
        </nav>
      </div>
    </header>
  );
}