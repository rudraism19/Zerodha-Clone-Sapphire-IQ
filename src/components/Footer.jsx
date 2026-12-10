const footerGroups = [
  {
    title: "Company",
    links: [
      { label: "About", href: "#about" },
      { label: "Products", href: "#products" },
      { label: "Pricing", href: "#charges" },
      { label: "Careers", href: "#support" },
    ],
  },
  {
    title: "Support",
    links: [
      { label: "Help centre", href: "#support" },
      { label: "Contact", href: "#support" },
      { label: "Market education", href: "#products" },
      { label: "FAQs", href: "#support" },
    ],
  },
  {
    title: "Account",
    links: [
      { label: "Sign in", href: "#signin" },
      { label: "Create account", href: "#signup" },
      { label: "Platform", href: "#home" },
      { label: "Learning resources", href: "#products" },
    ],
  },
];

function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-main">
          <div className="footer-brand-column">
            <a className="brand footer-brand" href="#home" aria-label="Zerodha home">
              <span className="brand-mark" aria-hidden="true">Z</span>
              <span className="brand-name">zerodha</span>
            </a>
            <p className="footer-tagline">Investing made simpler. Learning made accessible.</p>
            <div className="social-links" aria-label="Social links">
              <a href="https://x.com/zerodhaonline" target="_blank" rel="noreferrer" aria-label="Zerodha on X">𝕏</a>
              <a href="https://www.linkedin.com/company/zerodha/" target="_blank" rel="noreferrer" aria-label="Zerodha on LinkedIn">in</a>
              <a href="https://www.youtube.com/@zerodhaonline" target="_blank" rel="noreferrer" aria-label="Zerodha on YouTube">▶</a>
            </div>
          </div>

          {footerGroups.map((group) => (
            <div className="footer-link-group" key={group.title}>
              <h2>{group.title}</h2>
              <ul>
                {group.links.map((link) => (
                  <li key={link.label}><a href={link.href}>{link.label}</a></li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="footer-disclaimer">
          <p>
            This website is an educational frontend recreation created for the SapphireIQ
            project. It is not the official Zerodha website and is not affiliated with or
            endorsed by Zerodha. No trading, brokerage, investment or account services are
            provided here.
          </p>
          <p>
            All product names, brand references and trademarks belong to their respective
            owners. Content on this demonstration page is illustrative and should not be
            treated as financial advice.
          </p>
        </div>

        <div className="footer-bottom">
          <span>© {year} SapphireIQ Zerodha Clone · Student project</span>
          <a href="#home">Back to top ↑</a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;