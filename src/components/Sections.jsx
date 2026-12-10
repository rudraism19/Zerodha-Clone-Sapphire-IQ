const products = [
  {
    number: "01",
    name: "Kite",
    category: "TRADING PLATFORM",
    description: "A clean, fast platform to track markets, build watchlists and place orders with clarity.",
    tags: ["Equities", "Derivatives", "ETFs"],
    tone: "blue",
  },
  {
    number: "02",
    name: "Coin",
    category: "MUTUAL FUNDS",
    description: "Explore direct mutual funds and keep your long-term investments organised in one place.",
    tags: ["Direct funds", "SIP", "Portfolio"],
    tone: "green",
  },
  {
    number: "03",
    name: "Console",
    category: "PORTFOLIO & REPORTS",
    description: "Review holdings, understand performance and access useful reports for your investments.",
    tags: ["Insights", "Reports", "Holdings"],
    tone: "violet",
  },
  {
    number: "04",
    name: "Varsity",
    category: "LEARNING",
    description: "Build your market knowledge with structured lessons, explainers and practical concepts.",
    tags: ["Learn", "Explore", "Practice"],
    tone: "orange",
  },
];

const highlights = [
  {
    icon: "◎",
    title: "Clarity over clutter",
    description: "A focused interface keeps the important information easy to find.",
  },
  {
    icon: "↗",
    title: "Tools that scale",
    description: "Move from your first investment to a more considered portfolio workflow.",
  },
  {
    icon: "⌘",
    title: "Learn as you go",
    description: "Access educational resources that help make financial concepts easier to understand.",
  },
];

const stats = [
  { value: "01", label: "Connected investing experience" },
  { value: "04", label: "Purpose-built product areas" },
  { value: "∞", label: "Room to keep learning" },
];

function SectionHeading({ eyebrow, title, description, centered = false }) {
  return (
    <div className={`section-heading ${centered ? "section-heading--center" : ""}`}>
      <p className="section-eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
      {description && <p className="section-description">{description}</p>}
    </div>
  );
}

function ProductCard({ product }) {
  return (
    <article className={`product-card product-card--${product.tone}`}>
      <div className="product-card-top">
        <span className="product-number">{product.number}</span>
        <span className="product-category">{product.category}</span>
      </div>
      <h3>{product.name}</h3>
      <p>{product.description}</p>
      <ul className="product-tags">
        {product.tags.map((tag) => <li key={tag}>{tag}</li>)}
      </ul>
      <a href="#support" className="text-link">Explore product <span aria-hidden="true">↗</span></a>
    </article>
  );
}

function Sections() {
  return (
    <>
      <section className="trust-section section-space" id="about">
        <div className="container trust-layout">
          <div className="trust-copy">
            <SectionHeading
              eyebrow="Investing, made clearer"
              title="A better way to navigate the markets."
              description="A connected set of tools for investing, tracking your portfolio and learning at your own pace."
            />
            <a className="inline-link" href="#products">Explore the platform <span aria-hidden="true">→</span></a>
          </div>
          <div className="stats-grid" aria-label="Platform highlights">
            {stats.map((stat) => (
              <div className="stat-card" key={stat.value + stat.label}>
                <strong>{stat.value}</strong>
                <span>{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="products-section section-space" id="products">
        <div className="container">
          <SectionHeading
            eyebrow="The ecosystem"
            title="Everything works better together."
            description="Explore a set of focused products designed to support different parts of your investing journey."
            centered
          />
          <div className="products-grid">
            {products.map((product) => <ProductCard key={product.number} product={product} />)}
          </div>
        </div>
      </section>

      <section className="highlights-section section-space" id="charges">
        <div className="container">
          <SectionHeading
            eyebrow="Built around you"
            title="Less noise. More useful tools."
            description="Thoughtful product experiences help you stay organised and make informed decisions."
          />
          <div className="highlights-grid">
            {highlights.map((item) => (
              <article className="highlight-card" key={item.title}>
                <span className="highlight-icon" aria-hidden="true">{item.icon}</span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="cta-section" id="support">
        <div className="container cta-panel">
          <div>
            <p className="section-eyebrow">Start with the basics</p>
            <h2>Make your next step a confident one.</h2>
            <p>Explore the platform, learn the fundamentals and build your own investing routine.</p>
          </div>
          <a className="primary-button cta-button" href="#home">Back to top <span aria-hidden="true">↑</span></a>
        </div>
      </section>
    </>
  );
}

export default Sections;