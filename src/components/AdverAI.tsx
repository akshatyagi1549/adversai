import React, { useEffect, useState } from "react";

import "./AdverAI.css";

const AdverAI: React.FC = () => {
    // ====== Login Modal & Captcha Logic ======
  const [loginVisible, setLoginVisible] = useState(false);
  const [captcha, setCaptcha] = useState("");
  const [captchaInput, setCaptchaInput] = useState("");

  // Generate captcha (called on mount or refresh)
  const generateCaptcha = () => {
    const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
    let text = "";
    for (let i = 0; i < 5; i++) {
      text += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    setCaptcha(text);
  };

  // Verify captcha
  const verifyCaptcha = () => captchaInput.toUpperCase() === captcha;

  useEffect(() => {
  generateCaptcha();

    // === NAV MENU ===
    const menuBtn = document.getElementById("menu-btn");
    const navLinks = document.getElementById("nav-links");
    menuBtn?.addEventListener("click", () =>
      navLinks?.classList.toggle("active")
    );

    // === ACTIVE LINK ON SCROLL ===
    const sections = document.querySelectorAll("section");
    const navItems = document.querySelectorAll(".nav-links a");
    window.addEventListener("scroll", () => {
      let current = "";
      sections.forEach((sec) => {
        const top = sec.getBoundingClientRect().top + window.scrollY - 120;
        if (window.scrollY >= top) current = sec.getAttribute("id") || "";
      });
      navItems.forEach((l) => {
        l.classList.remove("active");
        if (l.getAttribute("href")?.includes(current)) l.classList.add("active");
      });
    });

    // === PARTICLE CANVAS ===
    const canvas = document.getElementById("particleCanvas") as HTMLCanvasElement;
    const ctx = canvas?.getContext("2d");
    if (canvas && ctx) {
      const particles: any[] = [];
      const resizeCanvas = () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
      };
      window.addEventListener("resize", resizeCanvas);
      resizeCanvas();
      for (let i = 0; i < 70; i++) {
        particles.push({
          x: Math.random() * canvas.width,
          y: Math.random() * (canvas.height / 1.5),
          r: Math.random() * 2 + 1,
          dx: (Math.random() - 0.5) * 1,
          dy: (Math.random() - 0.5) * 1,
        });
      }
      const drawParticles = () => {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.fillStyle = ctx.strokeStyle = `rgba(168,85,247,0.5)`;
        particles.forEach((p) => {
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fill();
        });
        for (let a = 0; a < particles.length; a++) {
          for (let b = a + 1; b < particles.length; b++) {
            const dx = particles[a].x - particles[b].x;
            const dy = particles[a].y - particles[b].y;
            const dist = Math.sqrt(dx * dx + dy * dy);
            if (dist < 100) {
              ctx.strokeStyle = `rgba(0,255,255,${1 - dist / 100})`;
              ctx.beginPath();
              ctx.moveTo(particles[a].x, particles[a].y);
              ctx.lineTo(particles[b].x, particles[b].y);
              ctx.stroke();
            }
          }
        }
      };
      const updateParticles = () => {
        particles.forEach((p) => {
          p.x += p.dx;
          p.y += p.dy;
          if (p.x < 0 || p.x > canvas.width) p.dx *= -1;
          if (p.y < 0 || p.y > canvas.height / 1.2) p.dy *= -1;
        });
      };
      const animate = () => {
        drawParticles();
        updateParticles();
        requestAnimationFrame(animate);
      };
      animate();
    }

    // === MODAL LOGIC ===
    const btnDemo = document.getElementById("btn-demo");
    const modalBackdrop = document.getElementById("modal-backdrop");
    const modalClose = document.getElementById("modal-close");
    const generateBtn = document.getElementById("generate-btn");

    btnDemo?.addEventListener("click", () => modalBackdrop?.classList.add("active"));
    modalClose?.addEventListener("click", () => modalBackdrop?.classList.remove("active"));
    modalBackdrop?.addEventListener("click", (e) => {
      if (e.target === modalBackdrop) modalBackdrop?.classList.remove("active");
    });
    generateBtn?.addEventListener("click", () => modalBackdrop?.classList.remove("active"));
  }, []);

  const generateAdBtn = document.getElementById("generate-ad-btn");
const previewBox = document.getElementById("generated-preview");

generateAdBtn?.addEventListener("click", () => {
  if (previewBox) {
    previewBox.style.display = "block";
    const overlay = previewBox.querySelector(".typing-overlay") as HTMLElement;
    overlay.style.display = "block";
    setTimeout(() => (overlay.style.display = "none"), 2000);
  }
});


  return (
    <div>
      {/* ===== NAVBAR ===== */}
      <nav>
        <div className="nav-logo">AdverAI</div>
        <div className="menu-toggle" id="menu-btn">
          <span></span>
          <span></span>
          <span></span>
        </div>
        <div className="nav-links" id="nav-links">
          <a href="#home" className="active">Home</a>
          <a href="#workflow">How AdverAI Works</a>
          <a href="#features">Features</a>
          <a href="#pricing">Pricing</a>
          <a href="#usecases">Use Cases</a>
          <a
  href="#login"
  onClick={(e) => {
    e.preventDefault();
    setLoginVisible(true);
  }}
>
  Login
</a>

        </div>
      </nav>

      {/* ===== HERO ===== */}
      <header id="home">
        <canvas id="particleCanvas"></canvas>
        <div className="floating-orb orb1"></div>
        <div className="floating-orb orb2"></div>

        <h1 className="gradient-text">Revolutionizing Ad Creation with AI</h1>
<p>AI-Powered Product Banners & Video Ads in Minutes</p>

        <button className="btn-primary" id="btn-demo">Try Demo</button>

        <div className="hero-demo">
          <div className="hero-item">
            <img
  className="section-img"
  src="/adverai website image.png"
  alt="How AdverAI Works"
/>

          </div>
          <div className="hero-item">
            <video autoPlay muted loop playsInline>
              <source
                src="https://cdn.jsdelivr.net/gh/akshattyagi-ai/demo-assets/adverai-output.mp4"
                type="video/mp4"
              />
            </video>
            <div className="typing-overlay">Generating AI Banners & Videos...</div>
          </div>
        </div>
      </header>

      {/* ===== TRY DEMO MODAL ===== */}
      <div className="modal-backdrop" id="modal-backdrop">
        <div className="modal">
          <span className="close-btn" id="modal-close">&times;</span>
          <h2>Generate AI Ad Preview</h2>
          <label>Product Name</label>
          <input type="text" placeholder="Enter product name" />
          <label>Tagline / Subtitle</label>
          <input type="text" placeholder="Enter a tagline" />
          <label>Style</label>
          <select>
            <option>Modern</option>
            <option>Neon</option>
            <option>Minimal</option>
          </select>
          <button id="generate-btn">Generate</button>{/* ===== AI GENERATOR SECTION ===== */}
<section id="ai-generator">
  <h2 className="section-title">AI Ad Generator</h2>
  <p className="section-subtitle">
    Upload your product and watch AdverAI craft banners & videos instantly.
  </p>

  <div className="generator-box">
    <input type="file" accept="image/*" />
    <input type="text" placeholder="Product name" />
    <input type="text" placeholder="Tagline" />
    <select>
      <option>Modern</option>
      <option>Neon</option>
      <option>Minimal</option>
    </select>
    <button id="generate-ad-btn">Generate Ad</button>
  </div>

  <div className="generator-preview" id="generated-preview" style={{ display: "none" }}>
    <div className="typing-overlay">Generating Ad...</div>
    <img
      src="https://cdn.jsdelivr.net/gh/akshattyagi-ai/demo-assets/adverai-output-sample.png"
      alt="Generated ad preview"
    />
  </div>
</section>

        </div>
      </div>



      {/* ===== AI WORKFLOW DEMO ===== */}
<section id="workflow">
  <h2 className="section-title">How AdverAI Works</h2>
  <img
  className="section-img"
  src="/adverai website image 2.png"
  alt="How AdverAI Works"
/>

  <div className="steps">
    <div className="step">
      <img
  className="section-img"
  src="/adverai website image 2.png"
  alt="How AdverAI Works"
/>

      <h3>1. Upload Your Product Image</h3>
      <p>Drag & drop or select your image — our AI instantly detects and isolates your product.</p>
    </div>
    <div className="step">
      <img className="section-img"
        src="https://cdn.jsdelivr.net/gh/akshattyagi-ai/demo-assets/style.png"
        alt="Select style" />
      <h3>2. Choose Template & Style</h3>
      <p>Select from professional templates and creative ad layouts suited to your brand.</p>
    </div>
    <div className="step">
      <img className="section-img"
        src="https://cdn.jsdelivr.net/gh/akshattyagi-ai/demo-assets/generate.png"
        alt="Generate ad" />
      <h3>3. Generate & Download</h3>
      <p>Get AI-generated banner and video ads in seconds — ready to share anywhere.</p>
    </div>
  </div>
</section>



      
      {/* ===== LOGIN MODAL ===== */}
{loginVisible && (
  <div className="modal-backdrop active">
    <div className="modal">
      <span className="close-btn" onClick={() => setLoginVisible(false)}>
        &times;
      </span>
      <h2>Login</h2>

      <label>Email</label>
      <input type="email" placeholder="Enter email" />

      <label>Password</label>
      <input type="password" placeholder="Enter password" />

      <label>Captcha</label>
      <div style={{ display: "flex", alignItems: "center", marginBottom: "1rem" }}>
        <div
          style={{
            background: "rgba(255,255,255,0.1)",
            padding: "0.5rem 1rem",
            borderRadius: "6px",
            letterSpacing: "4px",
            fontWeight: "600",
            userSelect: "none",
          }}
        >
          {captcha}
        </div>
        <button
          onClick={generateCaptcha}
          style={{
            border: "none",
            background: "none",
            color: "#00ffff",
            cursor: "pointer",
            marginLeft: "10px",
          }}
        >
          ↻
        </button>
      </div>

      <input
        type="text"
        placeholder="Enter captcha"
        value={captchaInput}
        onChange={(e) => setCaptchaInput(e.target.value)}
      />

      <button
        onClick={() => {
          if (verifyCaptcha()) {
            alert("✅ Login Successful (Captcha Verified)");
            setLoginVisible(false);
          } else {
            alert("❌ Incorrect captcha, please try again!");
            generateCaptcha();
          }
        }}
      >
        Login
      </button>
    </div>
  </div>
)}


      {/* ===== FEATURES ===== */}
      <section id="features">
        <h2 className="section-title">Key Features</h2>
        <img
  className="section-img"
  src="/adverai website image 3.png"
  alt="How it works"
/>

        <div className="features">
          <div className="feature"><div className="feature-icon">🤖</div><h3>AI-Driven Quality</h3><p>Transforms images into professional ad creatives.</p></div>
          <div className="feature"><div className="feature-icon">💸</div><h3>Cost-Effective</h3><p>No studios or editors needed.</p></div>
          <div className="feature"><div className="feature-icon">⚡</div><h3>Instant Results</h3><p>Create ads in minutes.</p></div>
          <div className="feature"><div className="feature-icon">🎨</div><h3>No Design Skills</h3><p>Anyone can produce pro-level ads.</p></div>
          <div className="feature"><div className="feature-icon">📈</div><h3>Batch Generation</h3><p>Create multiple versions at once.</p></div>
          <div className="feature"><div className="feature-icon">🔗</div><h3>Integrations</h3><p>Connect with Shopify, WooCommerce & more.</p></div>
        </div>
      </section>

      {/* ===== TARGET SEGMENTS ===== */}
<section id="segments">
  <h2 className="section-title">Who Uses AdverAI</h2>
  <div className="features">
    <div className="feature"><h3>E-commerce Stores</h3><p>Create daily sale banners & promo videos in minutes.</p></div>
    <div className="feature"><h3>Agencies</h3><p>Generate hundreds of ad creatives for multiple clients effortlessly.</p></div>
    <div className="feature"><h3>Entrepreneurs</h3><p>Launch professional ads without hiring designers or editors.</p></div>
    <div className="feature"><h3>Enterprise Teams</h3><p>Collaborate with teammates and maintain brand-consistent visuals.</p></div>
  </div>
</section>

{/* ===== OUR IMPACT ===== */}
<section id="impact">
  <h2 className="section-title">Our Impact</h2>
  <div className="features">
    <div className="feature">
      <h3>+85%</h3>
      <p>Faster Ad Creation for Agencies</p>
    </div>
    <div className="feature">
      <h3>+60%</h3>
      <p>Higher ROI for E-commerce Sellers</p>
    </div>
    <div className="feature">
      <h3>10K+</h3>
      <p>AI Ads Generated with AdverAI</p>
    </div>
    <div className="feature">
      <h3>24/7</h3>
      <p>Always-Available Cloud AI Generation</p>
    </div>
  </div>
</section>




      {/* ===== PLANS & PRICING ===== */}
<section id="pricing">
  <h2 className="section-title">Plans & Pricing</h2>
  <img
  className="section-img"
  src="/adverai website image 4.png"
  alt="How it works"
/>

  <div className="pricing">
    <div className="plan">
      <h3>Starter</h3>
      <p>Free • Limited templates • Watermarked output</p>
      <ul>
        <li>✔ 5 ad generations / month</li>
        <li>✔ Basic templates</li>
        <li>✖ HD export</li>
      </ul>
      <button className="btn-primary">Get Started</button>
    </div>

    <div className="plan">
      <h3>Pro</h3>
      <p>₹799 / month • For creators & SMBs</p>
      <ul>
        <li>✔ Unlimited HD exports</li>
        <li>✔ No watermark</li>
        <li>✔ Custom branding</li>
        <li>✔ Priority support</li>
      </ul>
      <button className="btn-primary">Upgrade to Pro</button>
    </div>

    <div className="plan">
      <h3>Enterprise</h3>
      <p>Contact us • For agencies & large teams</p>
      <ul>
        <li>✔ Team collaboration</li>
        <li>✔ API access & integration</li>
        <li>✔ Dedicated support</li>
        <li>✔ Custom deployment</li>
      </ul>
      <button className="btn-primary">Contact Sales</button>
    </div>
  </div>
</section>


      {/* ===== USE CASES ===== */}
      <section id="usecases">
        <h2 className="section-title">Use Cases</h2>
        <img
  className="section-img"
  src="/adverai website image 6.png"
  alt="How it works"
/>

        <img
          className="section-img"
          src="https://cdn.jsdelivr.net/gh/akshattyagi-ai/demo-assets/adverai-usecases.png"
          alt="Use cases"
        />
        <div className="usecases">
          <div className="case"><h3>E-commerce Emma</h3><p>Quick flash sale ads with zero design hassle.</p></div>
          <div className="case"><h3>Agency Alex</h3><p>Batch ad creation & A/B testing across clients.</p></div>
        </div>
      </section>

  {/* ===== TESTIMONIALS ===== */}
<section id="testimonials">
  <h2 className="section-title">What Our Users Say</h2>
  <div className="features">
    <div className="feature">
      <h3>Riya Patel</h3>
      <p>“AdverAI saved my agency hours every week — ads look absolutely stunning!”</p>
    </div>
    <div className="feature">
      <h3>Manish Verma</h3>
      <p>“Perfect for e-commerce sellers — upload your product and get instant ad creatives.”</p>
    </div>
    <div className="feature">
      <h3>Neha Singh</h3>
      <p>“I created professional-looking ads for my brand in just minutes. No designer needed!”</p>
    </div>
    <div className="feature">
      <h3>Rahul Mehta</h3>
      <p>“Batch generation saved my team’s time — we now make 50+ ad variations in one go.”</p>
    </div>
  </div>
</section>

      {/* ===== INTEGRATIONS ===== */}
<section id="integrations">
  <h2 className="section-title">Integrations</h2>
  <p style={{ textAlign: "center", marginBottom: "2rem" }}>
    Seamlessly connect AdverAI with your favorite platforms.
  </p>
  <div className="features">
    <div className="feature"><img src="https://cdn.jsdelivr.net/gh/simple-icons/simple-icons/icons/shopify.svg" alt="Shopify" height="40" /><h3>Shopify</h3></div>
    <div className="feature"><img src="https://cdn.jsdelivr.net/gh/simple-icons/simple-icons/icons/meta.svg" alt="Meta" height="40" /><h3>Meta Ads</h3></div>
    <div className="feature"><img src="https://cdn.jsdelivr.net/gh/simple-icons/simple-icons/icons/googleads.svg" alt="Google Ads" height="40" /><h3>Google Ads</h3></div>
    <div className="feature"><img src="https://cdn.jsdelivr.net/gh/simple-icons/simple-icons/icons/canva.svg" alt="Canva" height="40" /><h3>Canva</h3></div>
  </div>
</section>


{/* ===== FUTURE ENHANCEMENTS ===== */}
<section id="roadmap">
  <h2 className="section-title">Coming Soon</h2>
  <div className="features">
    <div className="feature"><h3>AI Presenter Videos</h3><p>Convert product specs into talking-head promo videos.</p></div>
    <div className="feature"><h3>Ad Copy Generator</h3><p>Generate catchy ad titles & descriptions using generative AI.</p></div>
    <div className="feature"><h3>A/B Testing Dashboard</h3><p>Measure engagement & auto-optimize ad variants.</p></div>
  </div>
</section>


{/* ===== CONTACT SECTION ===== */}
<section id="contact">
  <h2 className="section-title">Get in Touch</h2>

  <p style={{ textAlign: "center", maxWidth: "600px", margin: "0 auto 2rem", color: "#a1a1aa" }}>
    We'd love to hear from you! Whether you have a question about our AI ad solutions, collaborations, or enterprise partnerships — reach out to us anytime.
  </p>

  <div style={{
    textAlign: "center",
    background: "rgba(255,255,255,0.05)",
    padding: "2rem",
    borderRadius: "1rem",
    maxWidth: "800px",
    margin: "0 auto",
    border: "1px solid rgba(255,255,255,0.1)",
    color: "#e4e4e7",
    lineHeight: "1.8",
  }}>
    <p>
      <strong>📧 Email:</strong> <a href="mailto:info@alstonair.com" style={{ color: "#00ffff", textDecoration: "none" }}>info@alstonair.com</a>
    </p>
    <p>
      <strong>📞 Phone:</strong> <a href="tel:+918068447416" style={{ color: "#00ffff", textDecoration: "none" }}>+91 8068447416</a>
    </p>
    <p>
      <strong>🏢 Registered Office:</strong> #28 Third Floor, MCHS Layout, KV Jayaram Road, Jakkur, Bangalore 560064
    </p>
  </div>

  <div className="contact-form" style={{
    display: "flex",
    flexDirection: "column",
    gap: "1rem",
    maxWidth: "500px",
    margin: "2rem auto 0",
    background: "rgba(255,255,255,0.03)",
    padding: "2rem",
    borderRadius: "1rem",
    border: "1px solid rgba(255,255,255,0.08)"
  }}>
    <input type="text" placeholder="Your Name" style={{
      padding: "0.8rem",
      borderRadius: "0.5rem",
      border: "1px solid rgba(255,255,255,0.2)",
      background: "rgba(255,255,255,0.05)",
      color: "#fff"
    }} />
    <input type="email" placeholder="Your Email" style={{
      padding: "0.8rem",
      borderRadius: "0.5rem",
      border: "1px solid rgba(255,255,255,0.2)",
      background: "rgba(255,255,255,0.05)",
      color: "#fff"
    }} />
    <textarea placeholder="Your Message" rows={4} style={{
      padding: "0.8rem",
      borderRadius: "0.5rem",
      border: "1px solid rgba(255,255,255,0.2)",
      background: "rgba(255,255,255,0.05)",
      color: "#fff"
    }} />
    <button className="btn-primary" style={{ alignSelf: "center" }}>
      Send Message
    </button>
  </div>
</section>


      {/* ===== FOOTER ===== */}
      <footer>© 2025 <span>AdverAI.in</span> – AI Ad Creation Platform</footer>
    </div>
  );
};

export default AdverAI;
