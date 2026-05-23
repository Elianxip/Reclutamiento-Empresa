/* ============================================
   PIXEL NOVA SOLUTIONS — App Principal
   Router SPA, navegación, inicialización
   ============================================ */

const App = {
    currentSection: 'home',
    sections: ['home', 'test', 'results', 'jobs', 'apply'],

    // ── Inicializar la aplicación ──
    init() {
        this.setupRouter();
        this.setupMobileMenu();
        this.setupScrollEffects();
        this.handleInitialRoute();

        // Inicializar módulos
        TestEngine.init();

        console.log('🚀 Pixel Nova Solutions — Plataforma de Reclutamiento v1.0');
        console.log('📦 Módulos cargados: StorageManager, QuestionsBank, JobsManager, TestEngine, Evaluator, ApplicationForm');
    },

    // ══════════════════════════════════════
    // ROUTER
    // ══════════════════════════════════════

    // ── Configurar router basado en hash ──
    setupRouter() {
        window.addEventListener('hashchange', () => {
            const hash = window.location.hash.slice(1) || 'home';
            this.showSection(hash);
        });
    },

    // ── Manejar ruta inicial ──
    handleInitialRoute() {
        const hash = window.location.hash.slice(1) || 'home';
        this.showSection(hash);
    },

    // ── Navegar a una sección ──
    navigateTo(sectionId, params = {}) {
        // Pre-seleccionar posición si viene con parámetro
        if (params.position) {
            ApplicationForm.selectPosition(params.position);
        }
        window.location.hash = sectionId;
    },

    // ── Mostrar sección y ocultar las demás ──
    showSection(sectionId) {
        // Validar que la sección exista
        if (!this.sections.includes(sectionId)) {
            sectionId = 'home';
        }

        this.currentSection = sectionId;

        // Ocultar todas las secciones
        document.querySelectorAll('.section').forEach(section => {
            section.classList.remove('active');
        });

        // Mostrar sección objetivo
        const target = document.getElementById(sectionId);
        if (target) {
            target.classList.add('active');
        }

        // Actualizar navegación activa
        document.querySelectorAll('.navbar-links a').forEach(link => {
            const linkSection = link.getAttribute('href').replace('#', '');
            link.classList.toggle('active', linkSection === sectionId);
        });

        // Scroll al inicio
        window.scrollTo({ top: 0, behavior: 'smooth' });

        // Inicialización específica por sección
        this.onSectionEnter(sectionId);

        // Cerrar menú móvil si está abierto
        const navLinks = document.querySelector('.navbar-links');
        const navToggle = document.getElementById('nav-toggle');
        if (navLinks) navLinks.classList.remove('active');
        if (navToggle) navToggle.classList.remove('active');
    },

    // ── Acciones al entrar en una sección ──
    onSectionEnter(sectionId) {
        switch (sectionId) {
            case 'home':
                // Animar estadísticas del hero
                this.animateStats();
                break;

            case 'test':
                // Si el test no está activo, mostrar intro
                if (!TestEngine.isActive) {
                    const intro = document.getElementById('test-intro');
                    const area = document.getElementById('test-area');
                    if (intro) intro.style.display = '';
                    if (area) area.style.display = 'none';
                }
                break;

            case 'results':
                // Si hay resultados guardados y no se acaba de terminar el test
                const lastResult = StorageManager.getLastResult();
                const resultsContent = document.getElementById('results-content');
                if (lastResult && resultsContent && resultsContent.querySelector('.results-placeholder')) {
                    Evaluator.renderResults(lastResult);
                }
                break;

            case 'jobs':
                JobsManager.renderFilters('jobs-filters');
                JobsManager.renderJobs('jobs-grid');
                break;

            case 'apply':
                ApplicationForm.init();
                break;
        }
    },

    // ══════════════════════════════════════
    // NAVEGACIÓN Y UI
    // ══════════════════════════════════════

    // ── Menú hamburguesa móvil ──
    setupMobileMenu() {
        const toggle = document.getElementById('nav-toggle');
        const links = document.getElementById('navbar-links');

        if (toggle && links) {
            toggle.addEventListener('click', () => {
                links.classList.toggle('active');
                toggle.classList.toggle('active');

                // Actualizar aria
                const isOpen = links.classList.contains('active');
                toggle.setAttribute('aria-expanded', isOpen);
            });

            // Cerrar al hacer click en un link
            links.querySelectorAll('a').forEach(link => {
                link.addEventListener('click', () => {
                    links.classList.remove('active');
                    toggle.classList.remove('active');
                    toggle.setAttribute('aria-expanded', 'false');
                });
            });

            // Cerrar al hacer click fuera
            document.addEventListener('click', (e) => {
                if (!toggle.contains(e.target) && !links.contains(e.target)) {
                    links.classList.remove('active');
                    toggle.classList.remove('active');
                }
            });
        }
    },

    // ── Efecto de scroll en navbar ──
    setupScrollEffects() {
        let ticking = false;

        window.addEventListener('scroll', () => {
            if (!ticking) {
                requestAnimationFrame(() => {
                    const navbar = document.querySelector('.navbar');
                    if (navbar) {
                        navbar.classList.toggle('scrolled', window.scrollY > 50);
                    }
                    ticking = false;
                });
                ticking = true;
            }
        });
    },

    // ══════════════════════════════════════
    // UTILIDADES
    // ══════════════════════════════════════

    // ── Aplicar a un empleo específico ──
    applyToJob(jobId) {
        ApplicationForm.selectPosition(jobId);
        this.navigateTo('apply', { position: jobId });
    },

    // ── Reiniciar test ──
    restartTest() {
        TestEngine.reset();
        this.navigateTo('test');
    },

    // ── Animar números en las estadísticas del hero ──
    animateStats() {
        const statNumbers = document.querySelectorAll('.stat-number[data-count]');
        
        statNumbers.forEach(el => {
            const target = parseInt(el.dataset.count);
            const suffix = el.textContent.replace(/[0-9]/g, '').trim();
            let current = 0;
            const increment = Math.ceil(target / 40);
            const duration = 1500;
            const stepTime = duration / (target / increment);

            const timer = setInterval(() => {
                current += increment;
                if (current >= target) {
                    current = target;
                    clearInterval(timer);
                }
                el.textContent = current + suffix;
            }, stepTime);
        });
    },

    // ── Mostrar toast global ──
    showToast(message, type = 'info') {
        ApplicationForm.showToast(message, type);
    }
};

// ══════════════════════════════════════
// INICIALIZACIÓN
// ══════════════════════════════════════
document.addEventListener('DOMContentLoaded', () => {
    App.init();
});
