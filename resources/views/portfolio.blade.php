<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
  <meta name="csrf-token" content="{{ csrf_token() }}"/>
  <title>Rafli Maulana - Data Scientist & Web Developer</title>
  <meta name="description" content="Portfolio Rafli Maulana, mahasiswa Informatika yang berfokus pada data science, machine learning, Laravel, Python, dan web development."/>
  <meta name="robots" content="index,follow"/>
  <meta name="theme-color" content="#00E5FF"/>
  <link rel="canonical" href="https://raflimaulana.dev/"/>
  <meta property="og:title" content="Rafli Maulana - Data Scientist & Web Developer"/>
  <meta property="og:description" content="Portfolio Rafli Maulana: project data science, machine learning, Laravel, Python, dan web development."/>
  <meta property="og:type" content="website"/>
  <meta property="og:url" content="https://raflimaulana.dev/"/>
  <meta property="og:image" content="https://raflimaulana.dev/assets/profile.png"/>
  <meta property="og:locale" content="id_ID"/>
  <meta name="twitter:card" content="summary_large_image"/>
  <meta name="twitter:title" content="Rafli Maulana - Data Scientist & Web Developer"/>
  <meta name="twitter:description" content="Portfolio Rafli Maulana: project data science, machine learning, Laravel, Python, dan web development."/>
  <meta name="twitter:image" content="https://raflimaulana.dev/assets/profile.png"/>
  <link rel="icon" href="{{ asset('assets/favicon.svg') }}" type="image/svg+xml"/>
  <link rel="preconnect" href="https://fonts.googleapis.com"/>
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin/>
  <link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@400;600;700;900&family=Inter:wght@300;400;500&family=Space+Mono:wght@400;700&display=swap" rel="stylesheet"/>
  <link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@24,400,0,0" rel="stylesheet"/>
  <link rel="stylesheet" href="{{ asset('style.css') }}"/>
</head>
<body>
  <!-- Cursor -->
  <div class="cursor" id="cursor"></div>
  <div class="cursor-follower" id="cursor-follower"></div>

  <!-- Background -->
  <div class="bg-canvas" aria-hidden="true">
    <div class="orbit orbit-1"></div>
    <div class="orbit orbit-2"></div>
    <div class="orbit orbit-3"></div>
    <div class="grid-lines"></div>
    <div class="glow-blob"></div>
  </div>

  <!-- NAV -->
  <nav class="navbar" id="navbar">
    <a href="#home" class="nav-logo" aria-label="Rafli Maulana home">
      <img src="{{ asset('assets/rafli-logo.svg') }}" alt="Rafli Maulana" class="brand-logo brand-logo--nav" width="58" height="58"/>
    </a>
    <ul class="nav-links" id="nav-links">
      <li><a href="#home" class="nav-link active" data-section="home">Home</a></li>
      <li><a href="#about" class="nav-link" data-section="about">About</a></li>
      <li><a href="#skills" class="nav-link" data-section="skills">Skills</a></li>
      <li><a href="#projects" class="nav-link" data-section="projects">Projects</a></li>
      <li><a href="#experience" class="nav-link" data-section="experience">Experience</a></li>
      <li><a href="#contact" class="nav-link" data-section="contact">Contact</a></li>
      <li class="nav-hire-item"><a href="#contact" class="btn-hire" id="hire-btn">HIRE ME</a></li>
    </ul>
    <button class="hamburger" id="hamburger" type="button" aria-label="Toggle menu" aria-controls="nav-links" aria-expanded="false">
      <span></span><span></span><span></span>
    </button>
  </nav>

  <!-- HERO -->
  <header class="hero" id="home">
    <div class="hero-bg-text" aria-hidden="true">PORTFOLIO</div>
    <div class="vertical-label">DATA SCIENTIST</div>

    <div class="hero-content">
      <div class="hero-image-wrap">
        <div class="hero-image-glow"></div>
        <div class="hero-image-border">
          <div class="scan-line"></div>
          <picture>
            <source srcset="{{ asset('assets/profile.webp') }}" type="image/webp"/>
            <img src="{{ asset('assets/profile.png') }}" alt="Rafli Maulana" class="hero-img" id="hero-img" width="1024" height="1024" decoding="async" fetchpriority="high"/>
          </picture>
          <div class="img-corner tl"></div>
          <div class="img-corner tr"></div>
          <div class="img-corner bl"></div>
          <div class="img-corner br"></div>
        </div>
      </div>

      <div class="hero-text">
        <div class="hero-badge">
          <span class="badge-dot"></span>
          <span>Available for Work · 2026</span>
        </div>
        <h1 class="hero-title">
          Hi, I'm<br/>
          <span class="name-highlight">Rafli Maulana</span>
        </h1>
        <p class="hero-subtitle">I build intelligent systems, analyze data, and craft digital solutions. Mahasiswa Informatika dengan fokus mendalam pada Web Development & Machine Learning.</p>
        <div class="hero-tags">
          <span class="tag">Python</span>
          <span class="tag">ML</span>
          <span class="tag">Data Analysis</span>
          <span class="tag">Flask</span>
        </div>
        <div class="hero-cta">
          <a href="#projects" class="btn-primary">
            <span>View Projects</span>
            <span class="material-symbols-outlined">arrow_forward</span>
          </a>
          <a href="{{ asset('assets/documents/CV_Rafli_Maulana.pdf') }}" class="btn-secondary" id="cv-btn" download="CV_Rafli_Maulana.pdf">
            <span class="material-symbols-outlined">download</span>
            <span>Download CV</span>
          </a>
        </div>
      </div>
    </div>

    <div class="scroll-indicator">
      <div class="scroll-line"></div>
      <span>SCROLL</span>
    </div>
  </header>

  <main>
    <!-- STATS -->
    <section class="stats-bar">
      <div class="stat-item" data-count="10">
        <span class="stat-number" data-target="10">0</span>
        <span class="stat-plus">+</span>
        <span class="stat-label">Projects</span>
      </div>
      <div class="stat-divider"></div>
      <div class="stat-item" data-count="3">
        <span class="stat-number" data-target="3">0</span>
        <span class="stat-plus">+</span>
        <span class="stat-label">Years Learning</span>
      </div>
      <div class="stat-divider"></div>
      <div class="stat-item" data-count="10">
        <span class="stat-number" data-target="10">0</span>
        <span class="stat-plus">+</span>
        <span class="stat-label">Tech Skills</span>
      </div>
    </section>

    <!-- ABOUT -->
    <section class="about section" id="about">
      <div class="about-orbits" aria-hidden="true">
        <div class="a-orbit a-orbit-1"></div>
        <div class="a-orbit a-orbit-2"></div>
        <div class="a-orbit a-orbit-3"></div>
      </div>
      <div class="section-label">01 / ABOUT</div>
      <h2 class="about-title">ABOUT ME</h2>
      <p class="about-text">
        Saya adalah mahasiswa <span class="highlight">Informatika</span> yang berfokus pada pengembangan sistem cerdas, analisis data, machine learning, dan web development. Dengan semangat untuk terus belajar dan berinovasi, saya membangun solusi digital yang <span class="highlight">berdampak nyata</span>.
      </p>
      <div class="about-cards">
        <div class="about-card">
          <span class="material-symbols-outlined about-card-icon">psychology</span>
          <h3>Machine Learning</h3>
          <p>Membangun model prediktif dan analitik menggunakan algoritma ML modern</p>
        </div>
        <div class="about-card">
          <span class="material-symbols-outlined about-card-icon">code</span>
          <h3>Web Development</h3>
          <p>Merancang dan mengembangkan aplikasi web full-stack yang modern dan responsif</p>
        </div>
        <div class="about-card">
          <span class="material-symbols-outlined about-card-icon">analytics</span>
          <h3>Data Analysis</h3>
          <p>Menganalisis dan memvisualisasikan data untuk menghasilkan insight yang bermakna</p>
        </div>
      </div>
    </section>

    <!-- SKILLS -->
    <section class="skills section" id="skills">
      <div class="section-label">02 / SKILLS</div>
      <h2 class="section-title">SKILLS <span class="title-accent">&</span> TOOLS</h2>
      <div class="skills-grid">
        <div class="skill-card" style="--delay:0ms">
          <img src="{{ asset('assets/skills/python.svg') }}" alt="Python" class="skill-logo" loading="lazy" decoding="async"/>
          <span>Python</span>
        </div>
        <div class="skill-card" style="--delay:50ms">
          <img src="{{ asset('assets/skills/laravel.svg') }}" alt="Laravel" class="skill-logo" loading="lazy" decoding="async"/>
          <span>Laravel</span>
        </div>
        <div class="skill-card" style="--delay:100ms">
          <img src="{{ asset('assets/skills/tensorflow.svg') }}" alt="TensorFlow" class="skill-logo" loading="lazy" decoding="async"/>
          <span>Machine Learning</span>
        </div>
        <div class="skill-card" style="--delay:150ms">
          <img src="{{ asset('assets/skills/sklearn.svg') }}" alt="Scikit-Learn" class="skill-logo" loading="lazy" decoding="async"/>
          <span>Data Analysis</span>
        </div>
        <div class="skill-card" style="--delay:200ms">
          <img src="{{ asset('assets/skills/pandas.svg') }}" alt="Pandas" class="skill-logo" loading="lazy" decoding="async"/>
          <span>Pandas</span>
        </div>
        <div class="skill-card" style="--delay:250ms">
          <img src="{{ asset('assets/skills/postgresql.svg') }}" alt="PostgreSQL" class="skill-logo" loading="lazy" decoding="async"/>
          <span>SQL</span>
        </div>
        <div class="skill-card" style="--delay:300ms">
          <img src="{{ asset('assets/skills/php.svg') }}" alt="PHP" class="skill-logo" loading="lazy" decoding="async"/>
          <span>PHP</span>
        </div>
        <div class="skill-card" style="--delay:350ms">
          <img src="{{ asset('assets/skills/flask.svg') }}" alt="Flask" class="skill-logo skill-logo--invert" loading="lazy" decoding="async"/>
          <span>Flask</span>
        </div>
        <div class="skill-card" style="--delay:400ms">
          <img src="{{ asset('assets/skills/html5.svg') }}" alt="HTML5" class="skill-logo" loading="lazy" decoding="async"/>
          <span>HTML</span>
        </div>
        <div class="skill-card" style="--delay:450ms">
          <img src="{{ asset('assets/skills/css3.svg') }}" alt="CSS3" class="skill-logo" loading="lazy" decoding="async"/>
          <span>CSS</span>
        </div>
        <div class="skill-card" style="--delay:500ms">
          <img src="{{ asset('assets/skills/javascript.svg') }}" alt="JavaScript" class="skill-logo" loading="lazy" decoding="async"/>
          <span>JavaScript</span>
        </div>
        <div class="skill-card" style="--delay:550ms">
          <img src="{{ asset('assets/skills/mysql.svg') }}" alt="MySQL" class="skill-logo" loading="lazy" decoding="async"/>
          <span>MySQL</span>
        </div>
      </div>
      <!-- Marquee -->
      <div class="marquee-wrap">
        <div class="marquee-track">
          <span>Python</span><span>•</span><span>Machine Learning</span><span>•</span>
          <span>Flask</span><span>•</span><span>SQL</span><span>•</span>
          <span>JavaScript</span><span>•</span><span>Data Analysis</span><span>•</span>
          <span>Scikit-Learn</span><span>•</span><span>Pandas</span><span>•</span>
          <span>Python</span><span>•</span><span>Machine Learning</span><span>•</span>
          <span>Flask</span><span>•</span><span>SQL</span><span>•</span>
          <span>JavaScript</span><span>•</span><span>Data Analysis</span><span>•</span>
          <span>Scikit-Learn</span><span>•</span><span>Pandas</span><span>•</span>
        </div>
      </div>
    </section>

    <!-- PROJECTS -->
    <section class="projects section" id="projects">
      <div class="section-label">03 / PROJECTS</div>
      <h2 class="section-title">SELECTED <span class="title-accent">PROJECTS</span></h2>
      <div class="projects-grid">

        <div class="project-card" id="project-smartgrove" style="--delay:0ms">
          <div class="project-number">01</div>
          <div class="project-body">
            <div class="project-img-wrap">
              <picture>
                <source srcset="{{ asset('assets/project-smartgrove.webp') }}" type="image/webp"/>
                <img src="{{ asset('assets/project-smartgrove.png') }}" alt="SmartGrove Village Information System" class="project-img" width="1024" height="1024" loading="lazy" decoding="async"/>
              </picture>
            </div>
            <div class="project-tags">
              <span>PHP</span><span>MySQL</span><span>HTML</span><span>CSS</span>
            </div>
            <h3 class="project-title">SmartGrove Village Information System</h3>
            <p class="project-desc">Sistem informasi desa berbasis web untuk mengelola administrasi, data warga, dan kegiatan desa secara digital dan efisien.</p>
            <div class="project-footer">
              <a href="{{ route('projects') }}#smartgrove" class="btn-project">
                <span>View Detail</span>
                <span class="material-symbols-outlined">open_in_new</span>
              </a>
            </div>
          </div>
          <div class="project-glow"></div>
        </div>

        <div class="project-card" id="project-hospital" style="--delay:100ms">
          <div class="project-number">02</div>
          <div class="project-body">
            <div class="project-img-wrap">
              <picture>
                <source srcset="{{ asset('assets/project-hospital.webp') }}" type="image/webp"/>
                <img src="{{ asset('assets/project-hospital.png') }}" alt="Hospital Information System" class="project-img" width="1024" height="1024" loading="lazy" decoding="async"/>
              </picture>
            </div>
            <div class="project-tags">
              <span>Python</span><span>Flask</span><span>MySQL</span><span>Bootstrap</span>
            </div>
            <h3 class="project-title">Hospital Information System</h3>
            <p class="project-desc">Sistem manajemen rumah sakit berbasis Python & Flask untuk mengelola data pasien, dokter, jadwal, dan rekam medis.</p>
            <div class="project-footer">
              <a href="{{ route('projects') }}#hospital" class="btn-project">
                <span>View Detail</span>
                <span class="material-symbols-outlined">open_in_new</span>
              </a>
            </div>
          </div>
          <div class="project-glow"></div>
        </div>

        <div class="project-card" id="project-arima" style="--delay:200ms">
          <div class="project-number">03</div>
          <div class="project-body">
            <div class="project-img-wrap">
              <picture>
                <source srcset="{{ asset('assets/project-arima.webp') }}" type="image/webp"/>
                <img src="{{ asset('assets/project-arima.png') }}" alt="Stock Demand Forecasting with ARIMA" class="project-img" width="1024" height="1024" loading="lazy" decoding="async"/>
              </picture>
            </div>
            <div class="project-tags">
              <span>Python</span><span>Pandas</span><span>Statsmodels</span><span>Matplotlib</span>
            </div>
            <h3 class="project-title">Stock Demand Forecasting with ARIMA</h3>
            <p class="project-desc">Model prediksi permintaan stok menggunakan algoritma ARIMA untuk analisis time-series dan peramalan bisnis.</p>
            <div class="project-footer">
              <a href="{{ route('projects') }}#arima" class="btn-project">
                <span>View Detail</span>
                <span class="material-symbols-outlined">open_in_new</span>
              </a>
            </div>
          </div>
          <div class="project-glow"></div>
        </div>

        <div class="project-card" id="project-ml" style="--delay:300ms">
          <div class="project-number">04</div>
          <div class="project-body">
            <div class="project-img-wrap">
              <picture>
                <source srcset="{{ asset('assets/project-ml.webp') }}" type="image/webp"/>
                <img src="{{ asset('assets/project-ml.png') }}" alt="Machine Learning Data Analysis" class="project-img" width="1024" height="1024" loading="lazy" decoding="async"/>
              </picture>
            </div>
            <div class="project-tags">
              <span>Python</span><span>Scikit-Learn</span><span>Seaborn</span><span>Jupyter</span>
            </div>
            <h3 class="project-title">Machine Learning Data Analysis</h3>
            <p class="project-desc">Analisis data komprehensif menggunakan teknik ML: klasifikasi, regresi, clustering, dan visualisasi mendalam dengan Seaborn.</p>
            <div class="project-footer">
              <a href="{{ route('projects') }}#ml-analysis" class="btn-project">
                <span>View Detail</span>
                <span class="material-symbols-outlined">open_in_new</span>
              </a>
            </div>
          </div>
          <div class="project-glow"></div>
        </div>

      </div>
    </section>

    <!-- EXPERIENCE -->
    <section class="experience section" id="experience">
      <div class="section-label">04 / EXPERIENCE</div>
      <h2 class="section-title">EXPERIENCE</h2>
      <div class="timeline">

        <div class="timeline-item">
          <div class="timeline-dot"></div>
          <div class="timeline-content">
            <span class="timeline-date">2023 — PRESENT</span>
            <h3>Ketua Divisi BUMH</h3>
            <p class="timeline-org">Himpunan Mahasiswa Informatika</p>
            <p class="timeline-desc">Memimpin dan mengelola kegiatan bisnis dan usaha mahasiswa untuk mendukung program kerja himpunan serta pengembangan wirausaha mahasiswa.</p>
          </div>
        </div>

        <div class="timeline-item">
          <div class="timeline-dot"></div>
          <div class="timeline-content">
            <span class="timeline-date">2022 — 2023</span>
            <h3>Remote Work Program Participant</h3>
            <p class="timeline-org">Remote Internship Program</p>
            <p class="timeline-desc">Berpartisipasi dalam program kerja jarak jauh, mengembangkan keterampilan kolaborasi tim virtual dan manajemen proyek digital.</p>
          </div>
        </div>

        <div class="timeline-item">
          <div class="timeline-dot"></div>
          <div class="timeline-content">
            <span class="timeline-date">2023</span>
            <h3>Project Capstone Developer</h3>
            <p class="timeline-org">Universitas — Final Year Project</p>
            <p class="timeline-desc">Mengembangkan solusi perangkat lunak komprehensif sebagai proyek akhir, mengintegrasikan berbagai teknologi dan metodologi pengembangan modern.</p>
          </div>
        </div>

      </div>
    </section>

    <!-- CONTACT -->
    <section class="contact section" id="contact">
      <div class="section-label">05 / CONTACT</div>
      <div class="contact-inner">
        <div class="contact-left">
          <h2 class="contact-title">LET'S WORK<br/><span class="title-accent">TOGETHER</span></h2>
          <p class="contact-sub">Punya proyek menarik? Mari berkolaborasi dan wujudkan ide Anda menjadi solusi digital yang luar biasa.</p>
          <div class="contact-info">
            <div class="info-item">
              <span class="material-symbols-outlined">mail</span>
              <a class="contact-email" href="mailto:rafli.maulana@email.com">rafli.maulana@email.com</a>
            </div>
            <div class="info-item">
              <span class="material-symbols-outlined">location_on</span>
              <span>Indonesia</span>
            </div>
          </div>
          <div class="social-links">
            <a href="https://www.linkedin.com/in/rafli-maulana/" class="social-link" aria-label="LinkedIn" target="_blank" rel="noopener noreferrer">
              <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
            </a>
            <a href="https://github.com/raflimaulana" class="social-link" aria-label="GitHub" target="_blank" rel="noopener noreferrer">
              <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20"><path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/></svg>
            </a>
            <a href="https://x.com/raflimaulana" class="social-link" aria-label="X / Twitter" target="_blank" rel="noopener noreferrer">
              <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.746l7.73-8.835L1.254 2.25H8.08l4.253 5.622zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
            </a>
          </div>
        </div>
        <div class="contact-right">
          <form class="contact-form" id="contact-form" action="{{ route('contact.store') }}" method="post" data-endpoint="{{ route('contact.store') }}" data-mailto="rafli.maulana@email.com">
            @csrf
            <div class="form-group">
              <input type="text" id="name" name="name" placeholder=" " autocomplete="name" required/>
              <label for="name">Your Name</label>
              <div class="form-line"></div>
            </div>
            <div class="form-group">
              <input type="email" id="email" name="email" placeholder=" " autocomplete="email" required/>
              <label for="email">Email Address</label>
              <div class="form-line"></div>
            </div>
            <div class="form-group">
              <input type="text" id="subject" name="subject" placeholder=" "/>
              <label for="subject">Subject</label>
              <div class="form-line"></div>
            </div>
            <div class="form-group">
              <textarea id="message" name="message" rows="5" placeholder=" " required></textarea>
              <label for="message">Your Message</label>
              <div class="form-line"></div>
            </div>
            <p class="form-status" id="form-status" role="status" aria-live="polite"></p>
            <button type="submit" class="btn-submit" id="submit-btn">
              <span>Send Message</span>
              <span class="material-symbols-outlined">send</span>
            </button>
          </form>
        </div>
      </div>
    </section>
  </main>

  <!-- FOOTER -->
  <footer class="footer">
    <div class="footer-inner">
      <div class="footer-logo">
        <img src="{{ asset('assets/rafli-logo.svg') }}" alt="Rafli Maulana" class="brand-logo brand-logo--footer" width="58" height="58"/>
      </div>
      <div class="footer-copy">© 2026 RAFLI MAULANA · ENGINEERED FOR PRECISION</div>
      <ul class="footer-links">
        <li><a href="https://www.linkedin.com/in/rafli-maulana/" target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
        <li><a href="https://github.com/raflimaulana" target="_blank" rel="noopener noreferrer">GitHub</a></li>
        <li><a href="https://x.com/raflimaulana" target="_blank" rel="noopener noreferrer">Twitter</a></li>
      </ul>
    </div>
  </footer>

  <script src="{{ asset('script.js') }}"></script>
</body>
</html>
