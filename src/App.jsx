import { site } from "./content";
import "./App.css";

function Header() {
  return (
    <header className="header">
      <div className="container header-inner">
        <span className="logo">{site.name}</span>
        <nav className="nav">
          <a href="#about">About</a>
          <a href="#product">Product</a>
          <a href="#features">Services</a>
          <a href="#contact">Contact</a>
        </nav>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero">
      <div className="container">
        <h1>{site.tagline}</h1>
        <p>{site.heroSubtitle}</p>
        <a className="button" href={`mailto:${site.ctaEmail}`}>
          {site.ctaText}
        </a>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="about">
      <div className="container">
        <h2>{site.about.heading}</h2>
        <p>{site.about.body}</p>
      </div>
    </section>
  );
}

function Product() {
  const { product } = site;
  return (
    <section id="product" className="product">
      <div className="container">
        <div className="product-intro">
          <span className="eyebrow">{product.eyebrow}</span>
          <h2>{product.name}</h2>
          <p className="product-tagline">{product.tagline}</p>
          <p>{product.body}</p>
          <a className="button" href={`mailto:${site.ctaEmail}`}>
            {product.ctaText}
          </a>
        </div>

        <div className="product-feature-grid">
          {product.features.map((feature) => (
            <div className="feature-card" key={feature.title}>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </div>
          ))}
        </div>

        <div className="how-it-works">
          <h3 className="how-it-works-heading">How it works</h3>
          <div className="steps">
            {product.howItWorks.map((item) => (
              <div className="step" key={item.step}>
                <span className="step-number">{item.step}</span>
                <h4>{item.title}</h4>
                <p>{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Features() {
  return (
    <section id="features" className="features">
      <div className="container">
        <div className="feature-grid">
          {site.features.map((feature) => (
            <div className="feature-card" key={feature.title}>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="contact">
      <div className="container">
        <h2>{site.contact.heading}</h2>
        <p>{site.contact.body}</p>
        <a className="button" href={`mailto:${site.ctaEmail}`}>
          {site.ctaEmail}
        </a>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <p>
          © {site.footer.year} {site.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

function App() {
  return (
    <>
      <Header />
      <Hero />
      <About />
      <Product />
      <Features />
      <Contact />
      <Footer />
    </>
  );
}

export default App;
