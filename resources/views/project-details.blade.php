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
          'id' => 'smartgrove',
          'number' => '01',
          'type' => 'Information System',
          'title' => 'SmartGrove Village Information System',
          'image' => 'assets/project-smartgrove.png',
          'webp' => 'assets/project-smartgrove.webp',
          'alt' => 'SmartGrove Village Information System',
          'tags' => ['Laravel Ready', 'PHP', 'MySQL', 'Admin Panel'],
          'summary' => 'Sistem informasi desa untuk mengelola data warga, administrasi surat, pengumuman, kegiatan desa, dan kebutuhan operasional digital.',
          'integration' => 'Laravel menjadi fondasi backend, MySQL menyimpan data operasional, dan Python dapat dipakai untuk analitik laporan warga atau prediksi kebutuhan layanan.',
          'role' => 'Full-stack planning',
          'focus' => 'CRUD, reporting, access control',
          'status' => 'Ready for Laravel migration',
          'points' => ['Modul administrasi warga dan surat', 'Dashboard kegiatan desa', 'Basis data terstruktur untuk laporan'],
        ],
        [
          'id' => 'hospital',
          'number' => '02',
          'type' => 'Operational Dashboard',
          'title' => 'Hospital Information System',
          'image' => 'assets/project-hospital.png',
          'webp' => 'assets/project-hospital.webp',
          'alt' => 'Hospital Information System',
          'tags' => ['Python', 'Flask', 'MySQL', 'Bootstrap'],
          'summary' => 'Aplikasi manajemen rumah sakit untuk data pasien, dokter, jadwal, rekam medis, dan administrasi layanan.',
          'integration' => 'Laravel cocok untuk dashboard operasional dan role management, sementara Python dapat menangani analisis antrean, laporan pasien, dan prediksi beban layanan.',
          'role' => 'Backend and data flow',
          'focus' => 'Patient records, scheduling',
          'status' => 'Prototype ready',
          'points' => ['Manajemen pasien dan dokter', 'Jadwal layanan dan rekam medis', 'Ruang pengembangan untuk modul prediksi'],
        ],
        [
          'id' => 'arima',
          'number' => '03',
          'type' => 'Forecasting Model',
          'title' => 'Stock Demand Forecasting with ARIMA',
          'image' => 'assets/project-arima.png',
          'webp' => 'assets/project-arima.webp',
          'alt' => 'Stock Demand Forecasting with ARIMA',
          'tags' => ['Python', 'Pandas', 'Statsmodels', 'Forecasting'],
          'summary' => 'Model time-series untuk memprediksi permintaan stok dan membantu pengambilan keputusan bisnis berbasis data historis.',
          'integration' => 'Laravel dapat menjadi dashboard input dan monitoring, sedangkan Python menjalankan preprocessing, training, evaluasi, dan forecasting.',
          'role' => 'Data modeling',
          'focus' => 'Time-series forecasting',
          'status' => 'Analysis workflow',
          'points' => ['Pipeline data historis stok', 'Evaluasi pola permintaan', 'Output prediksi untuk keputusan bisnis'],
        ],
        [
          'id' => 'ml-analysis',
          'number' => '04',
          'type' => 'Machine Learning',
          'title' => 'Machine Learning Data Analysis',
          'image' => 'assets/project-ml.png',
          'webp' => 'assets/project-ml.webp',
          'alt' => 'Machine Learning Data Analysis',
          'tags' => ['Python', 'Scikit-Learn', 'Seaborn', 'Jupyter'],
          'summary' => 'Eksplorasi data menggunakan klasifikasi, regresi, clustering, feature engineering, dan visualisasi untuk menemukan insight.',
          'integration' => 'Project ini dapat dikembangkan menjadi demo portfolio dengan Laravel sebagai UI publik dan Python sebagai service analitik.',
          'role' => 'Analysis and visualization',
          'focus' => 'Modeling, insight, charts',
          'status' => 'Portfolio demo ready',
          'points' => ['Eksplorasi dan pembersihan data', 'Eksperimen model machine learning', 'Visualisasi insight untuk presentasi'],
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
          <strong>04</strong>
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
