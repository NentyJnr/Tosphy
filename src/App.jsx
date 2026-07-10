import { useState } from 'react';

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

  const handleContactSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const subject = formData.get('subject');
    const message = formData.get('message');
    const email = formData.get('email');
    window.location.href = `mailto:tosphygeospatial@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message + '\n\nFrom: ' + email)}`;
  };

  return (
    <>
      <header>
        <div className="nav">
          <div className="brand">
            <svg className="mark" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
              <circle cx="50" cy="50" r="46" fill="none" stroke="#f26522" strokeWidth="4"/>
              <path d="M50 6 L58 50 L50 94 L42 50 Z" fill="#fff"/>
              <path d="M6 50 L50 42 L94 50 L50 58 Z" fill="#f26522"/>
            </svg>
            <div>
              TOSPHY GEO-SPATIAL
              <small>NIGERIA&nbsp;LIMITED</small>
            </div>
          </div>
          <button className="nav-toggle" aria-label="Toggle menu" onClick={toggleMenu}>
            <span></span><span></span><span></span>
          </button>
          <nav className={`links ${menuOpen ? 'open' : ''}`}>
            <a href="#services" onClick={() => setMenuOpen(false)}>Services</a>
            <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
            <a href="#process" onClick={() => setMenuOpen(false)}>Process</a>
            <a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>
          </nav>
        </div>
      </header>

      <section className="hero">
        <div className="hero-inner">
          <div>
            <span className="hero-eyebrow">Land &amp; GIS Surveying · Lagos, Nigeria</span>
            <h1>Precision on the ground, <em>clarity</em> on the map.</h1>
            <p className="lead">Tosphy Geo-Spatial Nigeria Limited delivers cadastral, topographic and engineering survey services with GIS-grade accuracy &mdash; turning raw terrain into reliable data for land, construction and infrastructure projects.</p>
            <div className="hero-cta">
              <a href="#contact" className="btn btn-primary">Request a survey</a>
              <a href="#services" className="btn btn-ghost">Our services</a>
            </div>
          </div>
          <div className="compass-wrap">
            <div className="compass">
              <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                <g className="ring">
                  <circle cx="100" cy="100" r="92" fill="none" stroke="#f26522" strokeWidth="1.5" strokeDasharray="2 6"/>
                  <circle cx="100" cy="100" r="74" fill="none" stroke="rgba(255,255,255,0.15)" strokeWidth="1"/>
                </g>
                <g className="star">
                  <path d="M100 12 L112 100 L100 188 L88 100 Z" fill="#fff"/>
                  <path d="M12 100 L100 88 L188 100 L100 112 Z" fill="#f26522"/>
                  <path d="M100 40 L106 100 L100 160 L94 100 Z" fill="rgba(255,255,255,0.35)"/>
                </g>
                <circle cx="100" cy="100" r="5" fill="#f26522"/>
              </svg>
            </div>
            <div className="coord-tag t1">06°27&prime;N&nbsp; 03°25&prime;E</div>
            <div className="coord-tag t2">RC&nbsp;1739063</div>
          </div>
        </div>
      </section>

      <section id="services" className="services">
        <div className="section-inner">
          <div className="section-head">
            <span className="eyebrow">What we do</span>
            <h2>Survey services built for Nigerian terrain &amp; titling</h2>
            <p>From boundary disputes to large-scale infrastructure layouts, we provide field-verified data and registrable survey documentation.</p>
          </div>
          <div className="service-grid">
            <div className="service">
              <span className="num">01 / CADASTRAL</span>
              <h3>Cadastral &amp; Land Survey</h3>
              <p>Boundary determination, beacon placement and Survey Plans for title registration and C of O processing.</p>
            </div>
            <div className="service">
              <span className="num">02 / TOPO</span>
              <h3>Topographic Survey</h3>
              <p>Contour mapping and elevation data for site planning, drainage design and earthworks estimation.</p>
            </div>
            <div className="service">
              <span className="num">03 / GIS</span>
              <h3>GIS Mapping &amp; Analysis</h3>
              <p>Digital mapping, spatial databases and remote sensing for land administration and asset tracking.</p>
            </div>
            <div className="service">
              <span className="num">04 / ENGINEERING</span>
              <h3>Engineering &amp; Construction Setting-Out</h3>
              <p>Setting-out for buildings, roads and utilities, plus as-built and progress surveys during construction.</p>
            </div>
            <div className="service">
              <span className="num">05 / SUBDIVISION</span>
              <h3>Land Subdivision &amp; Layout</h3>
              <p>Plot demarcation, estate layout design and re-survey for developers and private landowners.</p>
            </div>
            <div className="service">
              <span className="num">06 / VALUATION SUPPORT</span>
              <h3>Survey for Valuation &amp; Litigation</h3>
              <p>Independent measurements and expert reports supporting valuation reports and court proceedings.</p>
            </div>
            <div className="service">
              <span className="num">07 / GPS / GNSS</span>
              <h3>GPS / GNSS Positioning</h3>
              <p>High-accuracy coordinate capture using differential GPS for large or remote project areas.</p>
            </div>
            <div className="service">
              <span className="num">08 / CONSULTING</span>
              <h3>Survey Documentation &amp; Consulting</h3>
              <p>Plan vetting, regularization advice and liaison with Surveyor-General &amp; Lands Bureau offices.</p>
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="about">
        <div className="section-inner about-grid">
          <div>
            <span className="eyebrow">About us</span>
            <h2 style={{ fontSize: 'clamp(1.8rem, 3.6vw, 2.6rem)', fontWeight: 700, marginBottom: '18px', letterSpacing: '-0.01em' }}>A licensed surveying firm rooted in Lagos</h2>
            <p>Tosphy Geo-Spatial Nigeria Limited (RC 1739063) is a registered surveying and geomatics firm providing land and engineering survey services across Lagos and surrounding states.</p>
            <p>We combine field experience with modern GNSS and GIS tools to produce survey plans and spatial data that meet the standards required by land registries, developers and engineering consultants.</p>
          </div>
          <div className="panel">
            <h3>Why clients work with us</h3>
            <p style={{ color: '#cfcdca', fontSize: '0.96rem' }}>Field-accurate data, properly documented plans, and a team that understands both the technical and regulatory side of land matters in Nigeria.</p>
            <div className="stat-row">
              <div className="stat">
                <div className="figure">RC 1739063</div>
                <div className="label">Registered company</div>
              </div>
              <div className="stat">
                <div className="figure">Lagos</div>
                <div className="label">Based &amp; operating</div>
              </div>
              <div className="stat">
                <div className="figure">GNSS</div>
                <div className="label">Field equipment</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="process" className="process">
        <div className="section-inner">
          <div className="section-head">
            <span className="eyebrow">How a project runs</span>
            <h2>From site visit to registrable plan</h2>
          </div>
          <div className="steps">
            <div className="step">
              <span className="tag">STEP 01</span>
              <h3>Site inspection</h3>
              <p>We visit the site to assess scope, access and existing boundary evidence before fieldwork begins.</p>
            </div>
            <div className="step">
              <span className="tag">STEP 02</span>
              <h3>Field survey</h3>
              <p>GNSS and total station measurements capture coordinates, beacons and ground features on site.</p>
            </div>
            <div className="step">
              <span className="tag">STEP 03</span>
              <h3>Data processing</h3>
              <p>Raw field data is processed and drafted into accurate plans, contours and coordinate schedules.</p>
            </div>
            <div className="step">
              <span className="tag">STEP 04</span>
              <h3>Plan delivery</h3>
              <p>Final survey plans and reports are prepared for client use, registration or submission to authorities.</p>
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="contact">
        <div className="section-inner contact-inner">
          <div>
            <span className="eyebrow" style={{ color: '#fff' }}>Get in touch</span>
            <h2>Talk to us about your land or survey project</h2>
            <p className="lead">Call, email or visit our office in Ajah &mdash; we respond to enquiries within one working day.</p>
            <ul className="contact-list">
              <li>
                <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
                <div>
                  <a href="tel:+2348067955093">+234 806 795 5093</a><br/>
                  <a href="tel:+2348101436695">+234 810 143 6695</a><br/>
                  <a href="tel:+2348131192408">+234 813 119 2408</a>
                </div>
              </li>
              <li>
                <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16v16H4z" opacity="0"/><path d="M22 6c0-1.1-.9-2-2-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6z"/><path d="m22 6-10 7L2 6"/></svg>
                <div><a href="mailto:tosphygeospatial@gmail.com">tosphygeospatial@gmail.com</a></div>
              </li>
            </ul>
            <div className="reg">RC 1735083 &middot; Tosphy Geo-Spatial Nigeria Limited</div>
            
            <form className="contact-form" onSubmit={handleContactSubmit}>
              <div className="form-group">
                <label htmlFor="email">Your Email</label>
                <input type="email" id="email" name="email" required placeholder="hello@example.com" />
              </div>
              <div className="form-group">
                <label htmlFor="subject">Subject</label>
                <input type="text" id="subject" name="subject" required placeholder="Survey Enquiry" />
              </div>
              <div className="form-group">
                <label htmlFor="message">Message</label>
                <textarea id="message" name="message" required placeholder="How can we help you?"></textarea>
              </div>
              <button type="submit" className="btn btn-primary">Send Message</button>
            </form>

          </div>
          <div className="map-card">
            <span className="eyebrow">Office</span>
            <div className="addr">No. 1, Ken Narebor Street,<br/>Eputu, Ajah,<br/>Lagos State, Nigeria.</div>
            <div className="coord">SITE&nbsp;REF // EPUTU-AJAH-LAGOS</div>
          </div>
        </div>
      </section>

      <footer className="bottom">
        &copy; 2026 Tosphy Geo-Spatial Nigeria Limited. All rights reserved. &mdash; <span>Surveying the ground beneath every plan.</span>
      </footer>
    </>
  );
}

export default App;
