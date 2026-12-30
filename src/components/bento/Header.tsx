const NAV = [
  { name: 'Work', href: '#work' },
  { name: 'About', href: '#about' },
  { name: 'Skills', href: '#skills' },
  { name: 'Contact', href: '#contact' },
];

const Header = () => (
  <header className="bento-header">
    <a href="#home" className="logo" aria-label="Sahil Bapardekar, home">SB</a>
    <span className="rule bento-header__rule-left" aria-hidden />
    <nav className="bento-nav" aria-label="Main">
      {NAV.map(link => (
        <a key={link.name} href={link.href}>{link.name}</a>
      ))}
    </nav>
    <span className="rule bento-header__rule-right" aria-hidden />
    <p className="badge">Open to opportunities</p>
  </header>
);

export default Header;
