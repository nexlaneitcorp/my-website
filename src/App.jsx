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
  return (
    <section id="product" className="product">
      <div className="container">
        <span className="eyebrow">Our product</span>
        <h2>{site.product.heading}</h2>
        <p>{site.product.body}</p>
        <a className="button" href={`mailto:${site.ctaEmail}`}>
          {site.product.ctaText}
        </a>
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
