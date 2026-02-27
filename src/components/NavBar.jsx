export default function NavBar({ navItems, onAccessClick }) {
  return (
    <nav className="top-nav">
      <div className="container nav-inner">
        <a href="#top" className="brand" aria-label="Rocket Demo Assistant home">
          <span className="brand-avatar">
            <img src="/rocket-mark.svg" alt="Rocket" className="brand-logo" />
            <span className="online-dot" aria-hidden="true" />
          </span>
          <span className="brand-text">
            <strong>Rocket</strong>
            <small>Demo Expert</small>
          </span>
        </a>
        <div className="nav-links">
          {navItems.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </div>
        <a className="nav-cta" href="#access" onClick={onAccessClick}>
          Get Access
        </a>
      </div>
    </nav>
  );
}
