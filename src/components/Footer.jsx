import './Footer.css';

const footerLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Our Collection', href: '#collection' },
  { label: 'Our Story', href: '#story' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Contact', href: '#contact' },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <a href="#home" className="footer__logo">
            <span className="footer__logo-mark">A</span>
            <span>Agnivarna</span>
          </a>
          <p className="footer__tagline">
            Premium pyrotechnics for extraordinary celebrations.
          </p>
        </div>

        <nav className="footer__nav" aria-label="Footer">
          <ul>
            {footerLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href}>{link.label}</a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="footer__contact">
          <p>42 Festival Road, Sivakasi, TN 626123</p>
          <a href="tel:+919876543210">+91 98765 43210</a>
        </div>
      </div>

      <div className="footer__bottom container">
        <p>&copy; {year} Agnivarna Fireworks. All rights reserved.</p>
      </div>
    </footer>
  );
}
