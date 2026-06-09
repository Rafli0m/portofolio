<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8"/>
  <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
  <title>Project Details - Rafli Maulana</title>
  <meta name="description" content="Detail project Rafli Maulana di bidang Laravel, Python, machine learning, dan web development."/>
  <meta name="robots" content="index,follow"/>
  <meta name="theme-color" content="#00E5FF"/>
  <link rel="icon" href="{{ asset('assets/favicon.svg') }}" type="image/svg+xml"/>
  <link rel="preconnect" href="https://fonts.googleapis.com"/>
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin/>
  <link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@400;600;700;900&family=Inter:wght@300;400;500&family=Space+Mono:wght@400;700&display=swap" rel="stylesheet"/>
  <link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@24,400,0,0" rel="stylesheet"/>
  <link rel="stylesheet" href="{{ asset('style.css') }}"/>
</head>
<body class="detail-page">
  <div class="cursor" id="cursor"></div>
  <div class="cursor-follower" id="cursor-follower"></div>
  <div class="bg-canvas detail-bg" aria-hidden="true">
    <div class="grid-lines"></div>
    <div class="glow-blob"></div>
  </div>

  <nav class="navbar" id="navbar">
    <a href="{{ route('home') }}#home" class="nav-logo" aria-label="Rafli Maulana home">
      <img src="{{ asset('assets/rafli-logo.svg') }}" alt="Rafli Maulana" class="brand-logo brand-logo--nav" width="58" height="58"/>
    </a>
    <ul class="nav-links" id="nav-links">
      <li><a href="{{ route('home') }}#home" class="nav-link">Home</a></li>
      <li><a href="{{ route('home') }}#projects" class="nav-link active">Projects</a></li>
      <li><a href="{{ route('home') }}#contact" class="nav-link">Contact</a></li>
      <li class="nav-hire-item"><a href="{{ route('home') }}#contact" class="btn-hire" id="hire-btn">HIRE ME</a></li>
    </ul>
    <button class="hamburger" id="hamburger" type="button" aria-label="Toggle menu" aria-controls="nav-links" aria-expanded="false">
      <span></span><span></span><span></span>
    </button>
  </nav>

  <main>
    @php
      $projects = [
        [
          'id' => 'promethee',
          'number' => '01',
          'type' => 'Decision Support System',
          'title' => 'Decision Support System (PROMETHEE)',
          'image' => 'assets/promethee.png',
          'webp' => 'assets/promethee.png',
          'alt' => 'Project Promethee',
          'tags' => ['Python', 'PROMETHEE', 'Data Analysis'],
          'summary' => 'Sistem Pendukung Keputusan menggunakan metode PROMETHEE untuk perankingan dan analisis multikriteria berbasis Python.',
          'integration' => 'Dapat diintegrasikan dengan Laravel sebagai UI dashboard yang menampilkan hasil analisis keputusan.',
          'role' => 'Data Modeling & Logic',
          'focus' => 'Multicriteria Decision Analysis',
          'status' => 'Algorithm Ready',
          'github' => 'https://github.com/Rafli0m/Project-Promethee',
          'points' => ['Implementasi algoritma PROMETHEE', 'Analisis kriteria pembobotan', 'Pemeringkatan alternatif yang efisien'],
        ],
        [
          'id' => 'fuzzy',
          'number' => '02',
          'type' => 'Expert System',
          'title' => 'Fuzzy Stress Level Detection',
          'image' => 'assets/project-fuzzy.png',
          'webp' => 'assets/project-fuzzy.png',
          'alt' => 'Fuzzy Stress Level',
          'tags' => ['Python', 'Fuzzy Logic', 'Inference System'],
          'summary' => 'Sistem pakar berbasis logika Fuzzy untuk menganalisis dan mendeteksi tingkat stres mahasiswa berdasarkan data gaya hidup.',
          'integration' => 'Dapat digabungkan dengan platform survei mahasiswa di Laravel untuk diagnosis stres otomatis.',
          'role' => 'Fuzzy Rules & Engine',
          'focus' => 'Fuzzy inference, stress detection',
          'status' => 'Core Logic Completed',
          'github' => 'https://github.com/Rafli0m/fuzzy_stres-level',
          'points' => ['Desain aturan logika fuzzy (fuzzy rules)', 'Fuzzifikasi dan defuzzifikasi', 'Penerapan pada metrik kesehatan mental'],
        ],
        [
          'id' => 'tht',
          'number' => '03',
          'type' => 'Diagnostic System',
          'title' => 'THT Expert System',
          'image' => 'assets/tht.png',
          'webp' => 'assets/tht.png',
          'alt' => 'THT Expert System',
          'tags' => ['Python', 'Certainty Factor', 'Flask'],
          'summary' => 'Sistem pakar diagnosis penyakit THT yang menerapkan algoritma Certainty Factor untuk menangani tingkat ketidakpastian gejala.',
          'integration' => 'Dilengkapi dengan web backend berbasis Flask yang siap dikonsumsi oleh aplikasi frontend terpisah.',
          'role' => 'Backend & Knowledge Base',
          'focus' => 'Medical diagnostic flow',
          'status' => 'Flask API Ready',
          'github' => 'https://github.com/Rafli0m/tht-expert-system',
          'points' => ['Basis pengetahuan penyakit THT', 'Kalkulasi Certainty Factor', 'Antarmuka berbasis web dengan Flask'],
        ],
        [
          'id' => 'lifestyle',
          'number' => '04',
          'type' => 'Data Dashboard',
          'title' => 'Student Lifestyle Dashboard',
          'image' => 'assets/lifestyle.png',
          'webp' => 'assets/lifestyle.png',
          'alt' => 'Student Lifestyle Dashboard',
          'tags' => ['Data Analysis', 'Dashboard', 'Visualization'],
          'summary' => 'Dashboard interaktif untuk visualisasi dan eksplorasi data yang berkaitan dengan pola hidup, kebiasaan belajar, dan kesejahteraan.',
          'integration' => 'Memberikan wawasan analitik yang bisa disajikan ulang melalui dashboard Laravel.',
          'role' => 'Data Visualization',
          'focus' => 'Exploratory Data Analysis',
          'status' => 'Dashboard Ready',
          'github' => 'https://github.com/Rafli0m/student-lifestyle-dashboard',
          'points' => ['Pembersihan dan manipulasi data', 'Pembuatan chart dan grafik interaktif', 'Identifikasi korelasi kebiasaan belajar'],
        ],
        [
          'id' => 'mindmeter',
          'number' => '05',
          'type' => 'Machine Learning',
          'title' => 'Mindmeter',
          'image' => 'assets/project-ml.png',
          'webp' => 'assets/project-ml.png',
          'alt' => 'Mindmeter',
          'tags' => ['Data Science', 'Python', 'ML'],
          'summary' => 'Platform analisis untuk mengevaluasi parameter kesejahteraan mental menggunakan pendekatan berbasis data dan machine learning.',
          'integration' => 'Sebagai model backend (data layer) untuk sistem pemantauan psikologi.',
          'role' => 'Predictive Modeling',
          'focus' => 'Mental health analytics',
          'status' => 'Model Evaluation',
          'github' => 'https://github.com/Rafli0m/Mindmeter',
          'points' => ['Analisis kumpulan data psikologis', 'Pengembangan model machine learning', 'Evaluasi performa klasifikasi'],
        ],
        [
          'id' => 'clustering',
          'number' => '06',
          'type' => 'Data Clustering',
          'title' => 'Student Interest Clustering',
          'image' => 'assets/clustering.png',
          'webp' => 'assets/clustering.png',
          'alt' => 'Student Interest Clustering',
          'tags' => ['Python', 'K-Means', 'Clustering'],
          'summary' => 'Penerapan K-Means clustering untuk mengelompokkan minat mahasiswa berdasarkan data survei guna memahami pola peminatan.',
          'integration' => 'Mampu menyuplai data segmentasi pengguna untuk personalisasi konten di web aplikasi.',
          'role' => 'Unsupervised Learning',
          'focus' => 'K-Means algorithm, segmentation',
          'status' => 'Analysis Complete',
          'github' => 'https://github.com/Rafli0m/student-interest-clustering',
          'points' => ['Eksplorasi data minat mahasiswa', 'Penentuan nilai K optimal (Elbow method)', 'Visualisasi hasil klaster'],
        ],
      ];
    @endphp

    <section class="section detail-hero">
      <div class="detail-hero-copy">
        <a href="{{ route('home') }}#projects" class="detail-back">
          <span class="material-symbols-outlined">arrow_back</span>
          Back to Projects
        </a>
        <div class="section-label">PROJECT DETAILS</div>
        <h1 class="detail-title">Selected Work, <span class="title-accent">Built for Real Use</span></h1>
        <p class="detail-lead">Ringkasan teknis project pilihan yang menonjolkan Laravel, Python, database, analisis data, dan machine learning dalam satu alur portfolio yang lebih siap dipresentasikan.</p>
        <div class="detail-actions">
          <a href="{{ route('home') }}#contact" class="btn-primary">
            <span>Start a Project</span>
            <span class="material-symbols-outlined">arrow_forward</span>
          </a>
          <a href="{{ route('home') }}#skills" class="btn-secondary">
            <span class="material-symbols-outlined">developer_mode</span>
            <span>View Skills</span>
          </a>
        </div>
      </div>

      <aside class="detail-summary-panel" aria-label="Project summary">
        <div class="detail-summary-item">
          <strong>06</strong>
          <span>Selected Projects</span>
        </div>
        <div class="detail-summary-item">
          <strong>02</strong>
          <span>Primary Stacks</span>
        </div>
        <div class="detail-summary-item">
          <strong>Laravel</strong>
          <span>Web Backend</span>
        </div>
        <div class="detail-summary-item">
          <strong>Python</strong>
          <span>Data & ML Layer</span>
        </div>
      </aside>
    </section>

    <nav class="section project-index" aria-label="Project navigation">
      @foreach ($projects as $project)
        <a href="#{{ $project['id'] }}">
          <span>{{ $project['number'] }}</span>
          {{ $project['title'] }}
        </a>
      @endforeach
    </nav>

    <section class="section project-detail-list" aria-label="Project detail list">
      @foreach ($projects as $project)
        <article class="project-detail-card {{ $loop->even ? 'is-reversed' : '' }}" id="{{ $project['id'] }}">
          <div class="project-detail-media">
            <span class="project-detail-number">{{ $project['number'] }}</span>
            <picture>
              <source srcset="{{ asset($project['webp']) }}" type="image/webp"/>
              <img src="{{ asset($project['image']) }}" alt="{{ $project['alt'] }}" width="1024" height="1024" loading="lazy" decoding="async"/>
            </picture>
          </div>

          <div class="project-detail-content">
            <div class="project-detail-type">{{ $project['type'] }}</div>
            <div class="project-tags">
              @foreach ($project['tags'] as $tag)
                <span>{{ $tag }}</span>
              @endforeach
            </div>
            <h2>{{ $project['title'] }}</h2>
            <p>{{ $project['summary'] }}</p>
            <p>{{ $project['integration'] }}</p>

            <dl class="project-meta">
              <div>
                <dt>Role</dt>
                <dd>{{ $project['role'] }}</dd>
              </div>
              <div>
                <dt>Focus</dt>
                <dd>{{ $project['focus'] }}</dd>
              </div>
              <div>
                <dt>Status</dt>
                <dd>{{ $project['status'] }}</dd>
              </div>
            </dl>

            <ul class="project-points">
              @foreach ($project['points'] as $point)
                <li>
                  <span class="material-symbols-outlined" aria-hidden="true">check</span>
                  {{ $point }}
                </li>
              @endforeach
            </ul>

            <div class="project-detail-actions">
              <a href="{{ route('home') }}#contact" class="btn-project">
                Discuss Project
                <span class="material-symbols-outlined">arrow_forward</span>
              </a>
              @if(isset($project['github']))
              <a href="{{ $project['github'] }}" target="_blank" rel="noopener noreferrer" class="btn-secondary" style="border:1px solid rgba(59,73,76,.6); padding:0 24px; color:var(--cyan); display:inline-flex; align-items:center; justify-content:center; gap:8px; text-decoration:none; font-family:var(--font-mono); font-size:12px; font-weight:700; text-transform:uppercase; letter-spacing:0.1em; transition:all 0.3s; margin-left:12px; height:48px; border-radius:4px; background:transparent;">
                View Code
                <span class="material-symbols-outlined" style="font-size:18px;">open_in_new</span>
              </a>
              <style>
                .project-detail-actions .btn-secondary:hover { border-color:var(--cyan); background:rgba(0,229,255,0.05); }
              </style>
              @endif
            </div>
          </div>
        </article>
      @endforeach
    </section>
  </main>

  <footer class="footer">
    <div class="footer-inner">
      <div class="footer-logo">
        <img src="{{ asset('assets/rafli-logo.svg') }}" alt="Rafli Maulana" class="brand-logo brand-logo--footer" width="58" height="58"/>
      </div>
      <div class="footer-copy">&copy; 2026 RAFLI MAULANA &middot; ENGINEERED FOR PRECISION</div>
      <ul class="footer-links">
        <li><a href="{{ route('home') }}#projects">Projects</a></li>
        <li><a href="{{ route('home') }}#contact">Contact</a></li>
      </ul>
    </div>
  </footer>

  <script src="{{ asset('script.js') }}"></script>
</body>
</html>
