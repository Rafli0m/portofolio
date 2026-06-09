<!DOCTYPE html>
<html lang="id">

<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta name="csrf-token" content="{{ csrf_token() }}" />
  <title>Rafli Maulana - Data Scientist</title>
  <meta name="description"
    content="Portfolio Rafli Maulana, mahasiswa Informatika yang berfokus pada data science, machine learning, sistem pakar, dan analitik data dengan Python." />
  <meta name="robots" content="index,follow" />
  <meta name="theme-color" content="#00E5FF" />
  <link rel="canonical" href="https://raflimaulana.dev/" />
  <meta property="og:title" content="Rafli Maulana - Data Scientist" />
  <meta property="og:description"
    content="Portfolio Rafli Maulana: project data science, machine learning, sistem pakar, dan analitik data dengan Python." />
  <meta property="og:type" content="website" />
  <meta property="og:url" content="https://raflimaulana.dev/" />
  <meta property="og:image" content="https://raflimaulana.dev/assets/profile.png" />
  <meta property="og:locale" content="id_ID" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Rafli Maulana - Data Scientist" />
  <meta name="twitter:description"
    content="Portfolio Rafli Maulana: project data science, machine learning, sistem pakar, dan analitik data dengan Python." />
  <meta name="twitter:image" content="https://raflimaulana.dev/assets/profile.png" />
  <link rel="icon" href="{{ asset('assets/favicon.svg') }}" type="image/svg+xml" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link
    href="https://fonts.googleapis.com/css2?family=Montserrat:wght@400;600;700;900&family=Inter:wght@300;400;500&family=Space+Mono:wght@400;700&display=swap"
    rel="stylesheet" />
  <link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@24,400,0,0"
    rel="stylesheet" />
  <link rel="stylesheet" href="{{ asset('style.css') }}" />
  <style>
    .skills-wrapper {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 40px;
      margin-bottom: 60px;
    }

    .skill-category {
      padding: 0 20px;
    }

    .skill-category h3 {
      font-family: var(--font-head);
      font-size: 22px;
      color: var(--cyan);
      margin-bottom: 24px;
      text-transform: uppercase;
      letter-spacing: 0.05em;
    }

    .skill-list {
      display: flex;
      flex-wrap: wrap;
      gap: 12px;
    }

    .skill-list span {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      font-family: var(--font-mono);
      font-size: 11px;
      letter-spacing: 0.08em;
      padding: 10px 20px;
      border: 1px solid rgba(59, 73, 76, 0.5);
      color: var(--text);
      background: rgba(8, 15, 17, 0.6);
      transition: all 0.3s;
    }

    .skill-list span i {
      font-size: 16px;
      color: var(--cyan);
      font-style: normal;
    }

    .skill-list span:hover {
      border-color: var(--cyan);
      color: var(--cyan);
      background: rgba(0, 229, 255, 0.05);
      transform: translateY(-2px);
    }

    @media(max-width:1024px) {
      .skills-wrapper {
        grid-template-columns: 1fr;
      }
    }
  </style>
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
      <img src="{{ asset('assets/rafli-logo.svg') }}" alt="Rafli Maulana" class="brand-logo brand-logo--nav" width="58"
        height="58" />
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
    <button class="hamburger" id="hamburger" type="button" aria-label="Toggle menu" aria-controls="nav-links"
      aria-expanded="false">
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
            <source srcset="{{ asset('assets/profile.webp') }}" type="image/webp" />
            <img src="{{ asset('assets/profile.png') }}" alt="Rafli Maulana" class="hero-img" id="hero-img" width="1024"
              height="1024" decoding="async" fetchpriority="high" />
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
          Hi, I'm<br />
          <span class="name-highlight">Rafli Maulana</span>
        </h1>
        <p class="hero-subtitle">I build intelligent systems, analyze data, and craft data-driven solutions. Mahasiswa
          Informatika dengan fokus mendalam pada Data Science, Machine Learning & Sistem Cerdas.</p>
        <div class="hero-tags">
          <span class="tag">Python</span>
          <span class="tag">Machine Learning</span>
          <span class="tag">Data Analysis</span>
          <span class="tag">Expert System</span>
        </div>
        <div class="hero-cta">
          <a href="#projects" class="btn-primary">
            <span>View Projects</span>
            <span class="material-symbols-outlined">arrow_forward</span>
          </a>
          <a href="{{ asset('assets/documents/CV_Rafli_Maulana.pdf') }}" class="btn-secondary" id="cv-btn"
            download="CV_Rafli_Maulana.pdf">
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
        Saya adalah mahasiswa <span class="highlight">Informatika</span> yang berfokus pada pengembangan sistem cerdas,
        analisis data, dan machine learning. Dengan semangat untuk terus belajar dan berinovasi, saya membangun solusi
        berbasis data yang <span class="highlight">berdampak nyata</span>.
      </p>
      <div class="about-cards">
        <div class="about-card">
          <span class="material-symbols-outlined about-card-icon">psychology</span>
          <h3>Machine Learning</h3>
          <p>Membangun model prediktif dan analitik menggunakan algoritma ML modern</p>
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
      <div class="skills-wrapper">
        <div class="skill-category">
          <h3>Hard Skills</h3>
          <div class="skill-list">
            <span><i class="material-symbols-outlined">bar_chart</i>Data Analysis</span>
            <span><i class="material-symbols-outlined">pie_chart</i>Data Visualization</span>
            <span><i class="material-symbols-outlined">query_stats</i>Statistical Analysis</span>
            <span><i class="material-symbols-outlined">psychology</i>Machine Learning Fundamentals</span>
            <span><i class="material-symbols-outlined">bubble_chart</i>K-Means Clustering</span>
            <span><i class="material-symbols-outlined">account_tree</i>Decision Support System (PROMETHEE)</span>
            <span><i class="material-symbols-outlined">device_hub</i>Fuzzy Logic & Expert System</span>
            <span><i class="material-symbols-outlined">data_object</i>Python</span>
            <span><i class="material-symbols-outlined">database</i>SQL</span>
            <span><i class="material-symbols-outlined">table_view</i>Microsoft Excel</span>
            <span><i class="material-symbols-outlined">source</i>Git & GitHub</span>
            <span><i class="material-symbols-outlined">developer_mode</i>Software Development Fundamentals</span>
          </div>
        </div>
        <div class="skill-category">
          <h3>Soft Skills</h3>
          <div class="skill-list">
            <span><i class="material-symbols-outlined">insights</i>Analytical Thinking</span>
            <span><i class="material-symbols-outlined">extension</i>Problem Solving</span>
            <span><i class="material-symbols-outlined">task_alt</i>Personal Productivity</span>
            <span><i class="material-symbols-outlined">schedule</i>Time Management</span>
            <span><i class="material-symbols-outlined">self_improvement</i>Stress Management & Adaptability</span>
            <span><i class="material-symbols-outlined">trending_up</i>Growth Mindset</span>
            <span><i class="material-symbols-outlined">forum</i>Communication Skills</span>
            <span><i class="material-symbols-outlined">group</i>Collaboration & Teamwork</span>
            <span><i class="material-symbols-outlined">fact_check</i>Attention to Detail</span>
            <span><i class="material-symbols-outlined">school</i>Continuous Learning</span>
          </div>
        </div>
      </div>
      <!-- Marquee -->
      <div class="marquee-wrap">
        <div class="marquee-track">
          <span>Data Analysis</span><span>•</span><span>K-Means Clustering</span><span>•</span>
          <span>Python</span><span>•</span><span>Fuzzy Logic</span><span>•</span>
          <span>Analytical Thinking</span><span>•</span><span>Problem Solving</span><span>•</span>
          <span>Machine Learning</span><span>•</span><span>SQL</span><span>•</span>
          <span>Data Analysis</span><span>•</span><span>K-Means Clustering</span><span>•</span>
          <span>Python</span><span>•</span><span>Fuzzy Logic</span><span>•</span>
          <span>Analytical Thinking</span><span>•</span><span>Problem Solving</span><span>•</span>
          <span>Machine Learning</span><span>•</span><span>SQL</span><span>•</span>
        </div>
      </div>
    </section>

    <!-- PROJECTS -->
    <section class="projects section" id="projects">
      <div class="section-label">03 / PROJECTS</div>
      <h2 class="section-title">SELECTED <span class="title-accent">PROJECTS</span></h2>
      <div class="projects-grid">

        <div class="project-card" id="project-promethee" style="--delay:0ms">
          <div class="project-number">01</div>
          <div class="project-body">
            <div class="project-img-wrap">
              <picture>
                <img src="{{ asset('assets/promethee.png') }}" alt="Project Promethee" class="project-img" width="1024"
                  height="1024" loading="lazy" decoding="async" />
              </picture>
            </div>
            <div class="project-tags">
              <span>Python</span><span>PROMETHEE</span><span>DSS</span>
            </div>
            <h3 class="project-title">Decision Support System (PROMETHEE)</h3>
            <p class="project-desc">Sistem Pendukung Keputusan menggunakan metode PROMETHEE untuk perankingan dan
              analisis multikriteria berbasis Python.</p>
            <div class="project-footer">
              <a href="{{ route('projects') }}#promethee" class="btn-project">
                <span>View Detail</span>
                <span class="material-symbols-outlined">open_in_new</span>
              </a>
            </div>
          </div>
          <div class="project-glow"></div>
        </div>

        <div class="project-card" id="project-fuzzy" style="--delay:100ms">
          <div class="project-number">02</div>
          <div class="project-body">
            <div class="project-img-wrap">
              <picture>
                <img src="{{ asset('assets/project-fuzzy.png') }}" alt="Fuzzy Stress Level" class="project-img"
                  width="1024" height="1024" loading="lazy" decoding="async" />
              </picture>
            </div>
            <div class="project-tags">
              <span>Python</span><span>Fuzzy Logic</span><span>Expert System</span>
            </div>
            <h3 class="project-title">Fuzzy Stress Level Detection</h3>
            <p class="project-desc">Sistem pakar berbasis logika Fuzzy untuk menganalisis tingkat stres mahasiswa
              berdasarkan metrik psikologis.</p>
            <div class="project-footer">
              <a href="{{ route('projects') }}#fuzzy" class="btn-project">
                <span>View Detail</span>
                <span class="material-symbols-outlined">open_in_new</span>
              </a>
            </div>
          </div>
          <div class="project-glow"></div>
        </div>

        <div class="project-card" id="project-tht" style="--delay:200ms">
          <div class="project-number">03</div>
          <div class="project-body">
            <div class="project-img-wrap">
              <picture>
                <img src="{{ asset('assets/tht.png') }}" alt="THT Expert System" class="project-img" width="1024"
                  height="1024" loading="lazy" decoding="async" />
              </picture>
            </div>
            <div class="project-tags">
              <span>Python</span><span>Certainty Factor</span><span>Flask</span>
            </div>
            <h3 class="project-title">THT Expert System</h3>
            <p class="project-desc">Sistem pakar diagnosis penyakit THT yang menerapkan algoritma Certainty Factor untuk
              menangani ketidakpastian.</p>
            <div class="project-footer">
              <a href="{{ route('projects') }}#tht" class="btn-project">
                <span>View Detail</span>
                <span class="material-symbols-outlined">open_in_new</span>
              </a>
            </div>
          </div>
          <div class="project-glow"></div>
        </div>

        <div class="project-card" id="project-lifestyle" style="--delay:300ms">
          <div class="project-number">04</div>
          <div class="project-body">
            <div class="project-img-wrap">
              <picture>
                <img src="{{ asset('assets/lifestyle.png') }}" alt="Student Lifestyle Dashboard" class="project-img"
                  width="1024" height="1024" loading="lazy" decoding="async" />
              </picture>
            </div>
            <div class="project-tags">
              <span>Data Analysis</span><span>Dashboard</span><span>Visualization</span>
            </div>
            <h3 class="project-title">Student Lifestyle Dashboard</h3>
            <p class="project-desc">Dashboard interaktif untuk visualisasi dan eksplorasi data yang berkaitan dengan
              pola hidup dan kebiasaan belajar.</p>
            <div class="project-footer">
              <a href="{{ route('projects') }}#lifestyle" class="btn-project">
                <span>View Detail</span>
                <span class="material-symbols-outlined">open_in_new</span>
              </a>
            </div>
          </div>
          <div class="project-glow"></div>
        </div>

        <div class="project-card" id="project-mindmeter" style="--delay:400ms">
          <div class="project-number">05</div>
          <div class="project-body">
            <div class="project-img-wrap">
              <picture>
                <img src="{{ asset('assets/project-ml.png') }}" alt="Mindmeter" class="project-img" width="1024"
                  height="1024" loading="lazy" decoding="async" />
              </picture>
            </div>
            <div class="project-tags">
              <span>Data Science</span><span>Python</span><span>ML</span>
            </div>
            <h3 class="project-title">Mindmeter</h3>
            <p class="project-desc">Platform untuk mengevaluasi parameter kesejahteraan mental menggunakan analisis data
              dan machine learning.</p>
            <div class="project-footer">
              <a href="{{ route('projects') }}#mindmeter" class="btn-project">
                <span>View Detail</span>
                <span class="material-symbols-outlined">open_in_new</span>
              </a>
            </div>
          </div>
          <div class="project-glow"></div>
        </div>

        <div class="project-card" id="project-clustering" style="--delay:500ms">
          <div class="project-number">06</div>
          <div class="project-body">
            <div class="project-img-wrap">
              <picture>
                <img src="{{ asset('assets/clustering.png') }}" alt="Student Interest Clustering" class="project-img"
                  width="1024" height="1024" loading="lazy" decoding="async" />
              </picture>
            </div>
            <div class="project-tags">
              <span>Python</span><span>K-Means</span><span>Clustering</span>
            </div>
            <h3 class="project-title">Student Interest Clustering</h3>
            <p class="project-desc">Penerapan K-Means clustering untuk mengelompokkan minat mahasiswa berdasarkan data
              survei guna memahami pola peminatan.</p>
            <div class="project-footer">
              <a href="{{ route('projects') }}#clustering" class="btn-project">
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
            <p class="timeline-desc">Memimpin dan mengelola kegiatan bisnis dan usaha mahasiswa untuk mendukung program
              kerja himpunan serta pengembangan wirausaha mahasiswa.</p>
          </div>
        </div>

        <div class="timeline-item">
          <div class="timeline-dot"></div>
          <div class="timeline-content">
            <span class="timeline-date">2024 — 2025</span>
            <h3>Remote Work Program Participant</h3>
            <p class="timeline-org">Remote Internship Program</p>
            <p class="timeline-desc">Berpartisipasi dalam program kerja jarak jauh, mengembangkan keterampilan
              kolaborasi tim virtual dan manajemen proyek digital.</p>
          </div>
        </div>

        <div class="timeline-item">
          <div class="timeline-dot"></div>
          <div class="timeline-content">
            <span class="timeline-date">2026</span>
            <h3>Project Capstone Developer</h3>
            <p class="timeline-org">Universitas — Final Year Project</p>
            <p class="timeline-desc">Mengembangkan solusi perangkat lunak komprehensif sebagai proyek akhir,
              mengintegrasikan berbagai teknologi dan metodologi pengembangan modern.</p>
          </div>
        </div>

      </div>
    </section>

    <!-- CONTACT -->
    <section class="contact section" id="contact">
      <div class="section-label">05 / CONTACT</div>
      <div class="contact-inner">
        <div class="contact-left">
          <h2 class="contact-title">LET'S WORK<br /><span class="title-accent">TOGETHER</span></h2>
          <p class="contact-sub">Punya proyek menarik? Mari berkolaborasi dan wujudkan ide Anda menjadi solusi digital
            yang luar biasa.</p>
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
            <a href="https://www.linkedin.com/in/rafli-maulana/" class="social-link" aria-label="LinkedIn"
              target="_blank" rel="noopener noreferrer">
              <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
                <path
                  d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
              </svg>
            </a>
            <a href="https://github.com/Rafli0m" class="social-link" aria-label="GitHub" target="_blank"
              rel="noopener noreferrer">
              <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
                <path
                  d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
              </svg>
            </a>
            <a href="https://www.instagram.com/rflii_mlana/" class="social-link" aria-label="Instagram" target="_blank"
              rel="noopener noreferrer">
              <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
                <path
                  d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
              </svg>
            </a>
          </div>
        </div>
        <div class="contact-right">
          <form class="contact-form" id="contact-form" action="{{ route('contact.store') }}" method="post"
            data-endpoint="{{ route('contact.store') }}" data-mailto="rafli.maulana@email.com">
            @csrf
            <div class="form-group">
              <input type="text" id="name" name="name" placeholder=" " autocomplete="name" required />
              <label for="name">Your Name</label>
              <div class="form-line"></div>
            </div>
            <div class="form-group">
              <input type="email" id="email" name="email" placeholder=" " autocomplete="email" required />
              <label for="email">Email Address</label>
              <div class="form-line"></div>
            </div>
            <div class="form-group">
              <input type="text" id="subject" name="subject" placeholder=" " />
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
        <img src="{{ asset('assets/rafli-logo.svg') }}" alt="Rafli Maulana" class="brand-logo brand-logo--footer"
          width="58" height="58" />
      </div>
      <div class="footer-copy">© 2026 RAFLI MAULANA · ENGINEERED FOR PRECISION</div>
      <ul class="footer-links">
        <li><a href="https://www.linkedin.com/in/rafli-maulana/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
        </li>
        <li><a href="https://github.com/Rafli0m" target="_blank" rel="noopener noreferrer">GitHub</a></li>
        <li><a href="https://www.instagram.com/rflii_mlana/" target="_blank" rel="noopener noreferrer">Instagram</a>
        </li>
      </ul>
    </div>
  </footer>

  <script src="{{ asset('script.js') }}"></script>
</body>

</html>