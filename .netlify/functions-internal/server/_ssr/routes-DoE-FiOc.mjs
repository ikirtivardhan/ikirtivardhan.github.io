import { r as __toESM } from "../_runtime.mjs";
import { n as require_jsx_runtime, r as require_react } from "../_libs/react+tanstack__react-query.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-DoE-FiOc.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var editorialBody = `
  <!-- ======================================================================= -->
  <!-- STICKY TOP NAVIGATION                                                   -->
  <!-- ======================================================================= -->
  <header class="sticky top-0 z-40 backdrop-blur-md border-b editorial-divider bg-[#F5F0E3]/88 dark:bg-[#111318]/88 transition-colors duration-200">
    <div class="max-w-4xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-4">
      <a href="#top" class="font-serif text-lg font-semibold tracking-tight text-[var(--text-primary)] hover:opacity-80 transition-opacity">
        Kirtivardhan Singh
      </a>

      <!-- Desktop Links -->
      <nav aria-label="Primary Navigation" class="hidden md:flex items-center gap-7 text-sm font-medium text-[var(--text-secondary)]">
        <a href="#research" class="hover:text-[var(--text-primary)] transition-colors py-2">Research</a>
        <a href="#experience" class="hover:text-[var(--text-primary)] transition-colors py-2">Experience</a>
        <a href="#projects" class="hover:text-[var(--text-primary)] transition-colors py-2">Projects</a>
        <a href="#education" class="hover:text-[var(--text-primary)] transition-colors py-2">Education</a>
        <a href="#contact" class="hover:text-[var(--text-primary)] transition-colors py-2">Contact</a>
      </nav>

      <!-- Controls: Theme Toggle + Mobile Menu -->
      <div class="flex items-center gap-2">
        <button
          id="theme-toggle"
          type="button"
          aria-label="Toggle Light and Dark Mode"
          class="p-2.5 rounded-xl border editorial-divider bg-[var(--bg-card)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
        >
          <svg id="icon-sun" class="hidden w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="12" cy="12" r="4"></circle>
            <path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32l1.41 1.41M2 12h2m16 0h2M4.93 19.07l1.41-1.41m11.32-11.32l1.41-1.41"></path>
          </svg>
          <svg id="icon-moon" class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
          </svg>
        </button>

        <button
          id="mobile-menu-btn"
          type="button"
          aria-label="Toggle navigation menu"
          aria-expanded="false"
          class="md:hidden p-2.5 rounded-xl border editorial-divider bg-[var(--bg-card)] text-[var(--text-secondary)]"
        >
          <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" aria-hidden="true">
            <path stroke-linecap="round" stroke-linejoin="round" d="M4 6h16M4 12h16M4 18h16"></path>
          </svg>
        </button>
      </div>
    </div>

    <!-- Mobile Navigation Drawer -->
    <div id="mobile-menu" class="hidden md:hidden border-t editorial-divider bg-[var(--bg-card)] px-5 py-3 space-y-1">
      <a href="#research" class="mobile-nav-link block px-3 py-2.5 rounded-lg text-sm font-medium text-[var(--text-primary)] hover:bg-[var(--bg-tag)]">Research</a>
      <a href="#experience" class="mobile-nav-link block px-3 py-2.5 rounded-lg text-sm font-medium text-[var(--text-primary)] hover:bg-[var(--bg-tag)]">Experience</a>
      <a href="#projects" class="mobile-nav-link block px-3 py-2.5 rounded-lg text-sm font-medium text-[var(--text-primary)] hover:bg-[var(--bg-tag)]">Projects</a>
      <a href="#education" class="mobile-nav-link block px-3 py-2.5 rounded-lg text-sm font-medium text-[var(--text-primary)] hover:bg-[var(--bg-tag)]">Education</a>
      <a href="#contact" class="mobile-nav-link block px-3 py-2.5 rounded-lg text-sm font-medium text-[var(--text-primary)] hover:bg-[var(--bg-tag)]">Contact</a>
    </div>
  </header>

  <main id="top" class="max-w-4xl mx-auto px-5 sm:px-8 py-14 sm:py-20 space-y-20 sm:space-y-24">

    <!-- ===================================================================== -->
    <!-- HERO SECTION                                                          -->
    <!-- ===================================================================== -->
    <section aria-labelledby="hero-name" class="max-w-3xl">
      <!-- Location Eyebrow in Editorial Forest Green -->
      <div class="inline-flex items-center gap-2 text-xs font-mono font-medium tracking-wide uppercase text-[#2D6A4F] dark:text-[#52B788] mb-3.5">
        <span class="w-2 h-2 rounded-full bg-[#2D6A4F] dark:bg-[#52B788]"></span>
        <span>Gurugram, India</span>
      </div>

      <!-- Display Name -->
      <h1 id="hero-name" class="font-serif text-4xl sm:text-5xl font-semibold tracking-tight text-[var(--text-primary)] leading-[1.12]">
        Kirtivardhan Singh
      </h1>

      <!-- Italicized Subtitle -->
      <p class="mt-2.5 font-serif italic text-lg sm:text-xl text-[var(--text-secondary)]">
        Software Engineering · Natural Language Processing · Computational Philology
      </p>

      <!-- Identity-Focused Introduction -->
      <p class="mt-6 text-base sm:text-[1.05rem] text-[var(--text-secondary)] leading-[1.78]">
        Kirtivardhan is a software engineer and an independent researcher working across machine learning optimization methods and, natural language processing, primarily around low-resource languages. His research explores the intersection of formal linguistic structure and statistical learning, building grounded, interpretable NLP systems beyond standard high-resource corpora.
      </p>

      <!-- 5 Hero Action Buttons -->
      <div class="hero-actions">
        <a href="#resume-pdf" class="btn btn-primary" target="_blank" rel="noopener">
          Resume (PDF)
        </a>
        <a href="https://github.com/ikirtivardhansingh" class="btn btn-secondary" target="_blank" rel="noopener">
          GitHub <span class="btn-arrow">↗</span>
        </a>
        <a href="https://vanic.org" class="btn btn-secondary" target="_blank" rel="noopener">
          Vanic <span class="btn-arrow">↗</span>
        </a>
        <a href="https://linkedin.com/in/ikirtivardhan" class="btn btn-secondary" target="_blank" rel="noopener">
          LinkedIn <span class="btn-arrow">↗</span>
        </a>
        <a href="mailto:ikirtivardhan@gmail.com" class="btn btn-secondary">
          Email
        </a>
      </div>
    </section>

    <!-- ===================================================================== -->
    <!-- RESEARCH SECTION                                                      -->
    <!-- ===================================================================== -->
    <section id="research" aria-labelledby="research-heading" class="scroll-mt-24 space-y-6">
      <div class="flex items-baseline justify-between border-b editorial-divider pb-3">
        <h2 id="research-heading" class="font-serif text-2xl sm:text-3xl font-semibold text-[var(--text-primary)]">
          Research
        </h2>
        <span class="font-mono text-xs text-[var(--text-muted)]">Corpora &amp; Systems ML</span>
      </div>

      <div class="space-y-5">
        <!-- VANIC CARD WITH FLOATING DEVANAGARI & TAMIL HOVER GLYPHS -->
        <div class="vanic-stage">
          <div id="vanic-glyph-layer" class="vanic-glyph-layer" aria-hidden="true"></div>

          <article id="vanic-card" class="editorial-card relative z-10 rounded-2xl p-6 sm:p-7 space-y-4">
            <div class="flex flex-col sm:flex-row sm:items-start justify-between gap-2">
              <div>
                <h3 class="font-serif text-xl sm:text-2xl font-semibold text-[var(--text-primary)]">
                  Vanic · Classical Indic Computational Philology research initiative
                </h3>
                <p class="text-sm text-[var(--text-muted)] mt-0.5">
                  Founder &amp; Lead Architect · Sept. 2025 – Present
                </p>
              </div>
              <div class="flex items-center gap-3 text-xs font-mono shrink-0 pt-0.5">
                <a href="https://vanic.org" target="_blank" rel="noopener noreferrer" class="vanic-trigger text-[#23414D] dark:text-[#7EB8CC] hover:underline">
                  vanic.org ↗
                </a>
                <a href="https://library.vanic.org/manifest" target="_blank" rel="noopener noreferrer" class="vanic-trigger text-[#2D6A4F] dark:text-[#52B788] hover:underline">
                  manifest ↗
                </a>
              </div>
            </div>

            <p class="text-sm sm:text-[0.95rem] text-[var(--text-secondary)] leading-relaxed">
              Built a 7-tier nested commentary ingestion workbench (Studio), an 82-scheme transliteration engine (Lipi), a client-side Sanskrit lexicon of <strong class="font-medium text-[var(--text-primary)]">230,186 headwords</strong> across six reference dictionaries, and a cross-script content-level deduplication pipeline backed by a live SHA-256 provenance manifest.
            </p>

            <p class="text-sm sm:text-[0.95rem] text-[var(--text-secondary)] leading-relaxed">
              As of the <span class="font-mono text-xs">Nov. 2026</span> manifest snapshot, auditing <strong class="font-medium text-[var(--text-primary)]">2,200 archival files</strong> removed <strong class="font-medium text-[var(--text-primary)]">29.5% duplicate verses</strong> and <strong class="font-medium text-[var(--text-primary)]">59 fully redundant books</strong>, yielding <strong class="font-medium text-[var(--text-primary)]">77.8M deduplicated tokens</strong>, <strong class="font-medium text-[var(--text-primary)]">3.42M unique verses</strong>, and <strong class="font-medium text-[var(--text-primary)]">1.93M unique surface forms</strong>. Currently evaluating boundary <em>sandhi</em> and nested <em>samāsa</em> failures on the 701-verse Bhagavad-Gītā subset.
            </p>

            <div class="flex flex-wrap gap-2 pt-1">
              <span class="editorial-tag font-mono text-[11px] px-2.5 py-1 rounded-lg">77.8M Tokens</span>
              <span class="editorial-tag font-mono text-[11px] px-2.5 py-1 rounded-lg">3.42M Unique Verses</span>
              <span class="editorial-tag font-mono text-[11px] px-2.5 py-1 rounded-lg">230K Lexicon</span>
              <span class="editorial-tag font-mono text-[11px] px-2.5 py-1 rounded-lg">SHA-256 Provenance</span>
            </div>
          </article>
        </div>

        <!-- DRDO · INMAS -->
        <article class="editorial-card rounded-2xl p-6 sm:p-7 space-y-3">
          <div class="flex flex-col sm:flex-row sm:items-start justify-between gap-2">
            <div>
              <h3 class="font-serif text-xl font-semibold text-[var(--text-primary)]">
                DRDO · Institute of Nuclear Medicine &amp; Allied Sciences (INMAS)
              </h3>
              <p class="text-sm text-[var(--text-muted)] mt-0.5">
                Research Intern (ML &amp; Cognitive Intelligence) · <span class="whitespace-nowrap">New Delhi</span> · Nov. 2021 – Mar. 2022
              </p>
            </div>
          </div>

          <p class="text-sm sm:text-[0.95rem] text-[var(--text-secondary)] leading-relaxed">
            Engineered a real-time physiological signal-processing pipeline integrating EEG, fNIRS, ECG, and GSR streams on ARM-class embedded hardware to estimate cognitive workload and stress in virtual environments. Built multi-channel acquisition, artifact removal, bandpass filtering, FFT spectral extraction, and a live signal-visualization interface.
          </p>

          <div class="flex flex-wrap gap-2 pt-1">
            <span class="editorial-tag font-mono text-[11px] px-2.5 py-1 rounded-lg">ARM Embedded SoC</span>
            <span class="editorial-tag font-mono text-[11px] px-2.5 py-1 rounded-lg">EEG / fNIRS / ECG / GSR</span>
            <span class="editorial-tag font-mono text-[11px] px-2.5 py-1 rounded-lg">FFT Spectral DSP</span>
          </div>
        </article>
      </div>
    </section>

    <!-- ===================================================================== -->
    <!-- EXPERIENCE SECTION (SOFTWARE DEVELOPER + TEACHING)                    -->
    <!-- ===================================================================== -->
    <section id="experience" aria-labelledby="experience-heading" class="scroll-mt-24 space-y-6">
      <div class="flex items-baseline justify-between border-b editorial-divider pb-3">
        <h2 id="experience-heading" class="font-serif text-2xl sm:text-3xl font-semibold text-[var(--text-primary)]">
          Experience
        </h2>
        <span class="font-mono text-xs text-[var(--text-muted)]">Industry &amp; Teaching</span>
      </div>

      <div class="space-y-5">
        <!-- Deloitte LLP -->
        <article class="editorial-card rounded-2xl p-6 sm:p-7 space-y-3">
          <div class="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
            <h3 class="font-serif text-xl font-semibold text-[var(--text-primary)]">
              Deloitte LLP · Developer
            </h3>
            <span class="font-mono text-xs text-[var(--text-muted)]">Dec. 2022 – Sept. 2025 · Mumbai, India</span>
          </div>
          <p class="text-sm sm:text-[0.95rem] text-[var(--text-secondary)] leading-relaxed">
            Developed full-stack enterprise applications and distributed backend services for large-scale public-sector platforms. Built reusable modular components, delivered 15+ production features across Agile release cycles, and refactored legacy workflows into asynchronous services to improve platform reliability and latency.
          </p>
        </article>

        <!-- Teaching Assistant -->
        <article class="editorial-card rounded-2xl p-6 sm:p-7 space-y-3">
          <div class="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
            <h3 class="font-serif text-xl font-semibold text-[var(--text-primary)]">
              VIPS-TC, GGSIPU · Undergraduate Teaching Assistant (Data Science &amp; ML)
            </h3>
            <span class="font-mono text-xs text-[var(--text-muted)]">Sept. 2021 – Apr. 2022 · <span class="whitespace-nowrap">New Delhi</span></span>
          </div>
          <p class="text-sm sm:text-[0.95rem] text-[var(--text-secondary)] leading-relaxed">
            Mentored 120+ freshman and sophomore students through hands-on Data Science and Machine Learning labs, technical workshops, code reviews, and coursework grading.
          </p>
        </article>
      </div>
    </section>

    <!-- ===================================================================== -->
    <!-- SELECTED PROJECTS SECTION                                             -->
    <!-- ===================================================================== -->
    <section id="projects" aria-labelledby="projects-heading" class="scroll-mt-24 space-y-6">
      <div class="flex items-baseline justify-between border-b editorial-divider pb-3">
        <h2 id="projects-heading" class="font-serif text-2xl sm:text-3xl font-semibold text-[var(--text-primary)]">
          Selected Projects
        </h2>
        <span class="font-mono text-xs text-[var(--text-muted)]">Full-stack, Benchmarks, Robotics &amp; ML Systems</span>
      </div>

      <!-- Projects Grid -->
      <div class="grid grid-cols-1 md:grid-cols-2 gap-5">
        <!-- 1. NormGist -->
        <article class="editorial-card rounded-2xl p-6 flex flex-col justify-between space-y-4">
          <div class="space-y-2.5">
            <div class="flex items-baseline justify-between gap-2">
              <h3 class="font-serif text-xl font-semibold text-[var(--text-primary)]">NormGist</h3>
              <span class="font-mono text-xs text-[var(--text-muted)]">Nov. 2026</span>
            </div>
            <p class="text-sm text-[var(--text-secondary)] leading-relaxed">
              Cross-cultural norm distillation and 6-arm deterministic log-probability benchmark across <strong class="font-medium text-[var(--text-primary)]">2,615 NormAd v2 scenarios</strong> (75 countries) and <strong class="font-medium text-[var(--text-primary)]">22,990 CultureBank entries</strong> on Qwen2.5-7B-Instruct, with automated anti-leakage tests. Cluster-distilled summaries achieved 0.3903 vs. 0.3528 Macro-F1 (<span class="font-mono text-xs font-medium text-[#2D6A4F] dark:text-[#52B788]">+0.0374 unrounded gap</span> over raw RAG, p &lt; 10⁻⁶); showed no statistically significant gain over zero-shot country-aware prompting and exhibited poor confidence calibration.
            </p>
          </div>
          <div class="flex items-center justify-between pt-3 border-t editorial-divider text-xs font-mono">
            <span class="text-[var(--text-muted)]">PyTorch · BGE · Qwen2.5-7B</span>
            <a href="https://github.com/ikirtivardhansingh/NormGist" target="_blank" rel="noopener noreferrer" class="text-[#23414D] dark:text-[#7EB8CC] hover:underline">
              GitHub ↗
            </a>
          </div>
        </article>

        <!-- 2. CIMR -->
        <article class="editorial-card rounded-2xl p-6 flex flex-col justify-between space-y-4">
          <div class="space-y-2.5">
            <div class="flex items-baseline justify-between gap-2">
              <h3 class="font-serif text-xl font-semibold text-[var(--text-primary)]">CIMR</h3>
              <span class="font-mono text-xs text-[var(--text-muted)]">Feb. 2022</span>
            </div>
            <p class="text-sm text-[var(--text-secondary)] leading-relaxed">
              <em>Cognitive Intelligent Mapping Rover</em> · K. Singh, A. Saha · end-to-end autonomous spatial navigation pipeline spanning Unity ML-Agents simulation, deep-learning policy training, and edge deployment on NVIDIA Jetson Nano. Undergraduate Technical Report.
            </p>
          </div>
          <div class="flex items-center justify-between pt-3 border-t editorial-divider text-xs font-mono">
            <span class="text-[var(--text-muted)]">Unity ML-Agents · Deep RL · Jetson Nano</span>
            <a href="https://doi.org/10.5281/zenodo.23215497" target="_blank" rel="noopener noreferrer" class="text-[#23414D] dark:text-[#7EB8CC] hover:underline">
              Zenodo DOI ↗
            </a>
          </div>
        </article>

        <!-- 3. CMEO -->
        <article class="editorial-card rounded-2xl p-6 flex flex-col justify-between space-y-4">
          <div class="space-y-2.5">
            <div class="flex items-baseline justify-between gap-2">
              <h3 class="font-serif text-xl font-semibold text-[var(--text-primary)]">CMEO</h3>
              <span class="font-mono text-xs text-[var(--text-muted)]">ML Orchestration</span>
            </div>
            <p class="text-sm text-[var(--text-secondary)] leading-relaxed">
              <em>Concurrent Model Experiment Orchestrator</em> · decoupled Node.js HTTP orchestrator and Python ML engine supporting config validation, concurrent experiment execution, lifecycle event hooks, UUID experiment tracking, and model persistence/serving.
            </p>
          </div>
          <div class="flex items-center justify-between pt-3 border-t editorial-divider text-xs font-mono">
            <span class="text-[var(--text-muted)]">Node.js · Python · REST / CLI</span>
            <a href="https://github.com/ikirtivardhansingh/CMEO" target="_blank" rel="noopener noreferrer" class="text-[#23414D] dark:text-[#7EB8CC] hover:underline">
              GitHub ↗
            </a>
          </div>
        </article>

        <!-- 4. IFEE -->
        <article class="editorial-card rounded-2xl p-6 flex flex-col justify-between space-y-4">
          <div class="space-y-2.5">
            <div class="flex items-baseline justify-between gap-2">
              <h3 class="font-serif text-xl font-semibold text-[var(--text-primary)]">IFEE</h3>
              <span class="font-mono text-xs text-[var(--text-muted)]">Data Profiling</span>
            </div>
            <p class="text-sm text-[var(--text-secondary)] leading-relaxed">
              <em>Intelligent Feature Engineering Engine</em> · automated dataset-intelligence platform that profiles raw tabular data for types, missingness, high-cardinality columns, and leakage/quality issues to generate reusable preprocessing pipelines with profiling metadata.
            </p>
          </div>
          <div class="flex items-center justify-between pt-3 border-t editorial-divider text-xs font-mono">
            <span class="text-[var(--text-muted)]">Python · FastAPI · Scikit-learn · Pandas</span>
            <a href="https://github.com/ikirtivardhansingh/IFEE" target="_blank" rel="noopener noreferrer" class="text-[#23414D] dark:text-[#7EB8CC] hover:underline">
              GitHub ↗
            </a>
          </div>
        </article>

        <!-- 5. FieldSense -->
        <article class="editorial-card rounded-2xl p-6 sm:p-7 space-y-3 md:col-span-2">
          <div class="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
            <h3 class="font-serif text-xl font-semibold text-[var(--text-primary)]">
              FieldSense · Rule-Based VS Code Schema &amp; Documentation Extension
            </h3>
            <span class="font-mono text-xs text-[var(--text-muted)]">JavaScript · VS Code API · <span class="whitespace-nowrap">Zero-LLM</span></span>
          </div>
          <p class="text-sm text-[var(--text-secondary)] leading-relaxed">
            Built during my time at Deloitte to automate JSON API/schema field documentation and catch schema drift without LLMs. Queries organization metadata APIs, parses recurring sprint specifications (<code class="font-mono text-xs">.docx</code> / <code class="font-mono text-xs">.xlsx</code>), generates rule-based field descriptions, updates files in place, and surfaces type mismatches or missing fields directly as VS Code diagnostics.
          </p>
        </article>
      </div>
    </section>

    <!-- ===================================================================== -->
    <!-- ACADEMIC FOUNDATION (UNBOXED ON PARCHMENT CANVAS)                     -->
    <!-- ===================================================================== -->
    <section id="education" aria-labelledby="education-heading" class="scroll-mt-24">
      <div class="border-t border-b editorial-divider py-9 space-y-4">
        <div class="flex items-baseline justify-between">
          <h2 id="education-heading" class="font-serif text-2xl sm:text-3xl font-semibold text-[var(--text-primary)]">
            Education
          </h2>
          <span class="font-mono text-xs text-[var(--text-muted)]">2019 – 2022</span>
        </div>

        <div class="space-y-1.5">
          <h3 class="font-serif text-xl font-medium text-[var(--text-primary)]">
            Guru Gobind Singh Indraprastha University (GGSIPU), <span class="whitespace-nowrap">New Delhi</span>
          </h3>
          <p class="text-sm sm:text-[0.95rem] text-[var(--text-secondary)]">
            Bachelor of Computer Applications (B.C.A.) · GPA: <strong class="font-medium text-[var(--text-primary)]">8.75 / 10.0</strong>
          </p>
          <p class="font-mono text-xs sm:text-[0.82rem] text-[#2D6A4F] dark:text-[#52B788]">
            WES-Evaluated U.S. Equivalency: Bachelor's Degree | 3.91 / 4.0 (160.0 Semester Credits)
          </p>
        </div>

        <p class="text-sm text-[var(--text-secondary)] leading-relaxed pt-1">
          <span class="font-medium text-[var(--text-primary)]">Coursework:</span>
          Mathematics I–IV (Calculus, Linear Algebra, Discrete Math, Graph Theory, Probability &amp; Statistics, Linear Optimization, Numerical Analysis), Data Structures, Operating Systems, Computer Architecture, Computer Networks, DBMS, Data Warehousing &amp; Data Mining, Artificial Intelligence.
        </p>
      </div>
    </section>

    <!-- ===================================================================== -->
    <!-- LEADERSHIP & SERVICE (MINIMAL, NO HONORS)                             -->
    <!-- ===================================================================== -->
    <section id="leadership" aria-labelledby="leadership-heading" class="space-y-5">
      <h2 id="leadership-heading" class="font-serif text-2xl sm:text-3xl font-semibold text-[var(--text-primary)]">
        Leadership &amp; Service
      </h2>

      <div class="space-y-4 text-sm sm:text-[0.95rem] text-[var(--text-secondary)] leading-relaxed">
        <div class="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
          <div>
            <strong class="font-medium text-[var(--text-primary)]">President &amp; R&amp;D Head, <a href="https://vipsace.org/members" target="_blank" rel="noopener" class="text-[#23414D] dark:text-[#7EB8CC] hover:underline">ACE</a> &amp; CSI Chapter (VIPS-TC)</strong>
            · Led a 1,300+ member student developer community and directed HackVSIT (2,200+ participants).
          </div>
          <span class="font-mono text-xs text-[var(--text-muted)] shrink-0">2019 – 2022</span>
        </div>

        <div class="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
          <div>
            <strong class="font-medium text-[var(--text-primary)]">Teaching Volunteer, National Service Scheme (NSS)</strong>
            · Taught foundational subjects to primary and elementary students from underserved communities in Delhi.
          </div>
          <span class="font-mono text-xs text-[var(--text-muted)] shrink-0">2019 – 2021</span>
        </div>
      </div>
    </section>

  </main>

  <!-- ======================================================================= -->
  <!-- CLEAN FOOTER WITH ONE-CLICK EMAIL COPY                                  -->
  <!-- ======================================================================= -->
  <footer id="contact" class="scroll-mt-24 border-t editorial-divider mt-10">
    <div class="max-w-4xl mx-auto px-5 sm:px-8 py-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
      <div class="space-y-2">
        <div class="font-serif text-lg font-semibold text-[var(--text-primary)]">Kirtivardhan Singh</div>
        <div class="flex flex-wrap items-center gap-2.5">
          <button
            id="copy-email-btn"
            type="button"
            class="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border editorial-divider bg-[var(--bg-card)] text-xs font-mono text-[var(--text-primary)] hover:border-[var(--border-stone-hover)] transition-colors"
          >
            <span>ikirtivardhan@gmail.com</span>
            <span class="font-sans font-medium text-[#2D6A4F] dark:text-[#52B788]">Copy</span>
          </button>
          <span id="copy-toast" role="status" aria-live="polite" class="hidden text-xs font-medium text-[#2D6A4F] dark:text-[#52B788]">
            Copied
          </span>
        </div>
      </div>

      <div class="flex flex-col sm:items-end gap-2">
        <div class="flex flex-wrap items-center gap-5 text-sm font-medium text-[var(--text-secondary)]">
          <a href="https://github.com/ikirtivardhansingh" target="_blank" rel="noopener noreferrer" class="hover:text-[var(--text-primary)] transition-colors">GitHub</a>
          <a href="https://vanic.org" target="_blank" rel="noopener noreferrer" class="hover:text-[var(--text-primary)] transition-colors">Vanic</a>
          <a href="https://library.vanic.org/manifest" target="_blank" rel="noopener noreferrer" class="hover:text-[var(--text-primary)] transition-colors">Manifest</a>
          <a href="https://linkedin.com/in/ikirtivardhan" target="_blank" rel="noopener noreferrer" class="hover:text-[var(--text-primary)] transition-colors">LinkedIn</a>
          <a href="https://vipsace.org/members" target="_blank" rel="noopener" class="hover:text-[var(--text-primary)] transition-colors">ACE</a>
        </div>
        <p class="font-mono text-xs text-[var(--text-muted)]">Gurugram, India · Updated Nov. 2026</p>
      </div>
    </div>
  </footer>
`;
function HomePage() {
	(0, import_react.useEffect)(() => {
		new Function(SCRIPT)();
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { dangerouslySetInnerHTML: { __html: editorialBody } });
}
var SCRIPT = `
(function () {
  /* 1. Theme toggle */
  const htmlEl = document.documentElement;
  const themeToggleBtn = document.getElementById('theme-toggle');
  const sunIcon = document.getElementById('icon-sun');
  const moonIcon = document.getElementById('icon-moon');

  function syncThemeIcons() {
    const isDark = htmlEl.classList.contains('dark');
    if (sunIcon && moonIcon) {
      if (isDark) {
        sunIcon.classList.remove('hidden');
        moonIcon.classList.add('hidden');
      } else {
        sunIcon.classList.add('hidden');
        moonIcon.classList.remove('hidden');
      }
    }
  }

  syncThemeIcons();

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', function () {
      htmlEl.classList.toggle('dark');
      syncThemeIcons();
      try {
        localStorage.setItem('ks-parchment-theme', htmlEl.classList.contains('dark') ? 'dark' : 'light');
      } catch (err) {
        /* Ignore storage errors */
      }
    });
  }

  /* --------------------------------------------------------------------- */
  /* 2. Mobile Navigation Drawer                                           */
  /* --------------------------------------------------------------------- */
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');

  if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener('click', function () {
      const isOpen = !mobileMenu.classList.contains('hidden');
      mobileMenu.classList.toggle('hidden');
      mobileMenuBtn.setAttribute('aria-expanded', String(!isOpen));
    });

    mobileNavLinks.forEach(function (link) {
      link.addEventListener('click', function () {
        mobileMenu.classList.add('hidden');
        mobileMenuBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* --------------------------------------------------------------------- */
  /* 3. One-Click Email Copy (iFrame-safe via document.execCommand)        */
  /* --------------------------------------------------------------------- */
  const copyEmailBtn = document.getElementById('copy-email-btn');
  const copyToast = document.getElementById('copy-toast');
  let toastTimer = null;

  if (copyEmailBtn) {
    copyEmailBtn.addEventListener('click', function () {
      try {
        const temp = document.createElement('textarea');
        temp.value = 'ikirtivardhan@gmail.com';
        temp.setAttribute('readonly', '');
        temp.style.position = 'absolute';
        temp.style.left = '-9999px';
        document.body.appendChild(temp);
        temp.select();
        document.execCommand('copy');
        document.body.removeChild(temp);

        if (copyToast) {
          copyToast.classList.remove('hidden');
          if (toastTimer) clearTimeout(toastTimer);
          toastTimer = setTimeout(function () {
            copyToast.classList.add('hidden');
          }, 2000);
        }
      } catch (err) {
        console.error('Copy failed:', err);
      }
    });
  }

  /* --------------------------------------------------------------------- */
  /* 4. Floating Devanagari & Tamil Script Animation on Vanic Hover        */
  /* --------------------------------------------------------------------- */
  const vanicCard = document.getElementById('vanic-card');
  const glyphLayer = document.getElementById('vanic-glyph-layer');
  const prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const GLYPHS = [
    { text: 'वाणी', script: 'devanagari' },
    { text: 'संस्कृत', script: 'devanagari' },
      { text: 'संधि', script: 'devanagari' },
    { text: 'गुरु', script: 'devanagari' },
    { text: 'कर्म', script: 'devanagari' },
    { text: 'ज्ञान', script: 'devanagari' },
    { text: 'श्री', script: 'devanagari' },
    { text: 'अ', script: 'devanagari' },
    { text: 'क', script: 'devanagari' },
    { text: 'அல்லது', script: 'tamil' },
    { text: 'श्लोक', script: 'devanagari' },
    { text: 'पद', script: 'devanagari' },
    { text: 'தமிழ்', script: 'tamil' },
    { text: 'மொழி', script: 'tamil' },
    { text: 'அறிவு', script: 'tamil' },
    { text: 'க', script: 'tamil' },
    { text: 'இலக்கியம்', script: 'tamil' },
    { text: 'சொல்', script: 'tamil' }
  ];

  const MAX_ACTIVE_GLYPHS = 18;
  let spawnInterval = null;
  let activeGlyphCount = 0;
  let lastIndex = -1;

  function rand(min, max) {
    return Math.random() * (max - min) + min;
  }

  function spawnIndicGlyph() {
    if (!glyphLayer || prefersReducedMotion || activeGlyphCount >= MAX_ACTIVE_GLYPHS) return;

    let idx = Math.floor(Math.random() * GLYPHS.length);
    if (idx === lastIndex) idx = (idx + 1) % GLYPHS.length;
    lastIndex = idx;
    const item = GLYPHS[idx];

    const el = document.createElement('span');
    el.className = 'floating-glyph ' + item.script;
    el.textContent = item.text;

    /* Spawns exclusively outside the card margins with outward drift */
    const edgeRoll = Math.random();
    let xPct = 0;
    let yPct = 0;
    let outwardX = 0;

    if (edgeRoll < 0.35) {
      /* Left margin outside card */
      xPct = rand(0, 6);
      yPct = rand(12, 88);
      outwardX = rand(-24, -8);
    } else if (edgeRoll < 0.70) {
      /* Right margin outside card */
      xPct = rand(92, 98);
      yPct = rand(12, 88);
      outwardX = rand(8, 24);
    } else if (edgeRoll < 0.85) {
      /* Top perimeter */
      xPct = rand(8, 90);
      yPct = rand(0, 8);
      outwardX = rand(-12, 12);
    } else {
      /* Bottom perimeter */
      xPct = rand(8, 90);
      yPct = rand(90, 98);
      outwardX = rand(-12, 12);
    }

    const sizeRem = rand(1.05, 1.95).toFixed(2);
    const duration = rand(3.2, 4.6).toFixed(2);
    const peakOpacity = rand(0.24, 0.42).toFixed(2);

    el.style.left = xPct.toFixed(1) + '%';
    el.style.top = yPct.toFixed(1) + '%';
    el.style.fontSize = sizeRem + 'rem';
    el.style.setProperty('--dur', duration + 's');
    el.style.setProperty('--peak-opacity', peakOpacity);
    el.style.setProperty('--rot-start', rand(-8, 8).toFixed(1) + 'deg');
    el.style.setProperty('--rot-mid', rand(-5, 5).toFixed(1) + 'deg');
    el.style.setProperty('--rot-end', rand(-8, 8).toFixed(1) + 'deg');
    el.style.setProperty('--drift-mid-x', (outwardX * 0.6 + rand(-6, 6)).toFixed(1) + 'px');
    el.style.setProperty('--drift-mid-y', (-rand(20, 36)).toFixed(1) + 'px');
    el.style.setProperty('--drift-end-x', (outwardX + rand(-10, 10)).toFixed(1) + 'px');
    el.style.setProperty('--drift-end-y', (-rand(44, 76)).toFixed(1) + 'px');

    glyphLayer.appendChild(el);
    activeGlyphCount++;

    setTimeout(function () {
      if (el.parentNode === glyphLayer) {
        glyphLayer.removeChild(el);
      }
      activeGlyphCount = Math.max(0, activeGlyphCount - 1);
    }, parseFloat(duration) * 1000 + 100);
  }

  function startSpawning() {
    if (spawnInterval) return;
    for (let i = 0; i < 4; i++) {
      setTimeout(spawnIndicGlyph, i * 160);
    }
    spawnInterval = setInterval(spawnIndicGlyph, 340);
  }

  function stopSpawning() {
    if (spawnInterval) {
      clearInterval(spawnInterval);
      spawnInterval = null;
    }
  }

  if (vanicCard) {
    vanicCard.addEventListener('mouseenter', startSpawning);
    vanicCard.addEventListener('mouseleave', stopSpawning);
    vanicCard.addEventListener('focusin', startSpawning);
    vanicCard.addEventListener('focusout', stopSpawning);
  }
})();
`;
//#endregion
export { HomePage as component };
