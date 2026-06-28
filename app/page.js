const projects = [
  {
    title: "FinPay Identity System",
    type: "Brand Identity",
    year: "2026",
    summary:
      "Designed a trusted visual identity for a fintech dashboard, including logo direction, typography, card layouts, and a clean digital-first color system.",
    metrics: ["42 brand assets", "6 screen templates", "2-week delivery"],
  },
  {
    title: "Nexa Market Social Campaign",
    type: "Digital Marketing Design",
    year: "2025",
    summary:
      "Created conversion-focused social media creatives for product launches, seasonal offers, stories, and carousel ads across Instagram and Facebook.",
    metrics: ["38 ad creatives", "12 carousel posts", "Mobile-first layouts"],
  },
  {
    title: "Apex Studio Website Visuals",
    type: "Web & UI Graphics",
    year: "2025",
    summary:
      "Produced polished hero graphics, service icons, landing page sections, and responsive visual assets for a creative agency website.",
    metrics: ["9 page sections", "24 icons", "Responsive exports"],
  },
  {
    title: "PureLeaf Packaging Refresh",
    type: "Print & Packaging",
    year: "2024",
    summary:
      "Refined packaging labels, product mockups, color variations, and print-ready files for a natural wellness brand.",
    metrics: ["5 product lines", "CMYK ready", "Retail mockups"],
  },
];

const services = [
  "Brand identity design",
  "Social media creatives",
  "Website banners and UI graphics",
  "Print-ready brochures and flyers",
  "Product mockups and packaging",
  "Presentation and pitch deck design",
];

const tools = ["Adobe Photoshop", "Adobe Illustrator", "Figma", "Canva Pro", "InDesign", "After Effects"];

export default function Home() {
  return (
    <main>
      <section className="hero" id="top">
        <nav className="topbar" aria-label="Portfolio contact header">
          <a className="brand" href="#top" aria-label="Ghulam Rasool portfolio home">
            <strong>Ghulam Rasool</strong>
          </a>
          <a className="emailLink" href="mailto:ghulamrasooltech68@gmail.com">
            ghulamrasooltech68@gmail.com
          </a>
        </nav>

        <div className="heroGrid">
          <div className="heroCopy">
            <p className="eyebrow">Graphic & Digital Designer</p>
            <h1>Professional design work for brands, digital campaigns, and business visuals.</h1>
            <p className="intro">
              I create clear, polished, and commercially useful visuals for businesses that need
              consistent branding, campaign graphics, web visuals, and print-ready design assets.
            </p>
            <div className="heroActions" aria-label="Primary contact actions">
              <a className="primaryButton" href="mailto:ghulamrasooltech68@gmail.com">
                Contact Ghulam
              </a>
              <a className="secondaryButton" href="#projects">
                View Projects
              </a>
            </div>
            <div className="verification">
              <span>Verification details</span>
              <strong>Ghulam Rasool</strong>
              <a href="mailto:ghulamrasooltech68@gmail.com">ghulamrasooltech68@gmail.com</a>
            </div>
          </div>

          <div className="heroVisual" aria-label="Design portfolio visual preview">
            <div className="canvasWindow">
              <div className="windowHeader">
                <span></span>
                <span></span>
                <span></span>
              </div>
              <div className="designBoard">
                <div className="poster posterLarge">
                  <div>
                    <span></span>
                    <span></span>
                    <span></span>
                  </div>
                </div>
                <div className="palette">
                  <span></span>
                  <span></span>
                  <span></span>
                  <span></span>
                </div>
                <div className="phoneMock">
                  <div></div>
                  <strong>Campaign</strong>
                  <span></span>
                  <span></span>
                </div>
                <div className="layoutMock">
                  <span></span>
                  <span></span>
                  <span></span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section summaryBand" aria-label="Professional summary">
        <div>
          <span className="stat">4+</span>
          <p>Years designing brand, social, web, and print visuals for professional use.</p>
        </div>
        <div>
          <span className="stat">120+</span>
          <p>Digital and print assets prepared for campaigns, launches, and business profiles.</p>
        </div>
        <div>
          <span className="stat">Fast</span>
          <p>Responsive communication, organized files, and clean handoff for every project.</p>
        </div>
      </section>

      <section className="section split" id="about">
        <div>
          <p className="eyebrow">About</p>
          <h2>Design that makes businesses look credible, current, and easy to understand.</h2>
        </div>
        <div className="bodyText">
          <p>
            I am Ghulam Rasool, a graphic and digital designer focused on professional visual
            communication. My work blends brand consistency, clean layouts, practical marketing
            needs, and attention to detail across digital and print formats.
          </p>
          <p>
            I help clients turn their ideas into useful design assets: social media posts, brand
            kits, website graphics, product mockups, brochures, and presentation visuals.
          </p>
        </div>
      </section>

      <section className="section" id="projects">
        <div className="sectionHeader">
          <p className="eyebrow">Selected Work</p>
          <h2>Relevant portfolio projects</h2>
        </div>
        <div className="projectGrid">
          {projects.map((project) => (
            <article className="projectCard" key={project.title}>
              <div className="projectContent">
                <div className="projectMeta">
                  <span>{project.year}</span>
                  <span>{project.type}</span>
                </div>
                <h3>{project.title}</h3>
                <p>{project.summary}</p>
                <ul>
                  {project.metrics.map((metric) => (
                    <li key={metric}>{metric}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section services" id="services">
        <div className="sectionHeader">
          <p className="eyebrow">Capabilities</p>
          <h2>Design services</h2>
        </div>
        <div className="serviceGrid">
          {services.map((service) => (
            <div className="serviceItem" key={service}>
              <span aria-hidden="true">+</span>
              <p>{service}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section tools">
        <div>
          <p className="eyebrow">Tools</p>
          <h2>Software and workflow</h2>
        </div>
        <div className="toolList" aria-label="Design tools">
          {tools.map((tool) => (
            <span key={tool}>{tool}</span>
          ))}
        </div>
      </section>

      <footer className="footer">
        <div>
          <p className="eyebrow">Contact & Verification</p>
          <h2>Ghulam Rasool</h2>
          <a href="mailto:ghulamrasooltech68@gmail.com">ghulamrasooltech68@gmail.com</a>
        </div>
        <a className="primaryButton" href="mailto:ghulamrasooltech68@gmail.com">
          Email for design work
        </a>
      </footer>
    </main>
  );
}
