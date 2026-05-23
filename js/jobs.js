/* ============================================
   PIXEL NOVA SOLUTIONS — Jobs Manager
   Datos de empleos y renderizado de tarjetas
   ============================================ */

const JobsManager = {
    // ── 10 posiciones disponibles ──
    positions: [
        {
            id: 'frontend-dev',
            title: 'Frontend Developer',
            icon: '🎨',
            department: 'Desarrollo',
            level: 'Perfil Proactivo',
            levelKey: 'semisenior',
            modality: '🏠 Remoto',
            type: 'Tiempo completo',
            salary: '$2,000 - $3,500 USD/mes',
            description: 'Buscamos un desarrollador frontend apasionado por crear interfaces modernas, responsivas y con excelente UX.',
            requirements: ['React o Vue.js', 'HTML5 / CSS3', 'JavaScript ES6+', 'Responsive Design', 'Git & GitHub'],
            tags: ['React', 'CSS3', 'JavaScript', 'UI/UX'],
            minLevel: 'junior'
        },
        {
            id: 'backend-dev',
            title: 'Backend Developer',
            icon: '⚙️',
            department: 'Desarrollo',
            level: 'Perfil Proactivo',
            levelKey: 'semisenior',
            modality: '🏠 Remoto',
            type: 'Tiempo completo',
            salary: '$2,500 - $4,000 USD/mes',
            description: 'Necesitamos un desarrollador backend con experiencia en APIs REST, bases de datos y arquitectura de servidores.',
            requirements: ['Node.js / Express', 'APIs RESTful', 'MongoDB / PostgreSQL', 'Autenticación JWT', 'Docker'],
            tags: ['Node.js', 'APIs', 'SQL', 'Docker'],
            minLevel: 'junior'
        },
        {
            id: 'fullstack-dev',
            title: 'Full Stack Developer',
            icon: '🚀',
            department: 'Desarrollo',
            level: 'Perfil Líder',
            levelKey: 'senior',
            modality: '🏠 Remoto',
            type: 'Tiempo completo',
            salary: '$3,000 - $5,000 USD/mes',
            description: 'Buscamos un Full Stack con dominio tanto del frontend como del backend, capaz de liderar proyectos técnicos.',
            requirements: ['React + Node.js', 'TypeScript', 'Cloud (AWS/GCP)', 'CI/CD', 'Arquitectura de software'],
            tags: ['Full Stack', 'React', 'Node.js', 'Cloud'],
            minLevel: 'semisenior'
        },
        {
            id: 'ux-designer',
            title: 'Diseñador UX/UI',
            icon: '✏️',
            department: 'Diseño',
            level: 'Perfil Colaborativo',
            levelKey: 'junior',
            modality: '🏠 Remoto',
            type: 'Tiempo completo',
            salary: '$1,500 - $2,800 USD/mes',
            description: 'Creador de experiencias digitales excepcionales. Diseña interfaces intuitivas y visualmente impactantes.',
            requirements: ['Figma / Adobe XD', 'Prototipado', 'User Research', 'Design Systems', 'HTML/CSS básico'],
            tags: ['Figma', 'UI Design', 'UX Research', 'Prototyping'],
            minLevel: 'beginner'
        },
        {
            id: 'wordpress-specialist',
            title: 'Especialista en WordPress',
            icon: '🌐',
            department: 'Desarrollo',
            level: 'Perfil Colaborativo',
            levelKey: 'junior',
            modality: '🌍 Híbrido',
            type: 'Tiempo completo',
            salary: '$1,200 - $2,500 USD/mes',
            description: 'Experto en WordPress para crear, personalizar y optimizar sitios web profesionales con CMS.',
            requirements: ['WordPress avanzado', 'PHP básico', 'WooCommerce', 'Elementor / Divi', 'SEO básico'],
            tags: ['WordPress', 'PHP', 'WooCommerce', 'SEO'],
            minLevel: 'beginner'
        },
        {
            id: 'js-programmer',
            title: 'Programador JavaScript',
            icon: '⚡',
            department: 'Desarrollo',
            level: 'Perfil Proactivo',
            levelKey: 'semisenior',
            modality: '🏠 Remoto',
            type: 'Tiempo completo',
            salary: '$2,000 - $3,500 USD/mes',
            description: 'Desarrollador JavaScript especializado en crear aplicaciones web interactivas y de alto rendimiento.',
            requirements: ['JavaScript avanzado', 'ES6+ / TypeScript', 'Testing (Jest)', 'Performance', 'Patrones de diseño'],
            tags: ['JavaScript', 'TypeScript', 'Testing', 'Performance'],
            minLevel: 'junior'
        },
        {
            id: 'tech-support',
            title: 'Soporte Técnico Web',
            icon: '🛠️',
            department: 'Soporte',
            level: 'Perfil Colaborativo',
            levelKey: 'junior',
            modality: '🌍 Híbrido',
            type: 'Tiempo completo',
            salary: '$1,000 - $2,000 USD/mes',
            description: 'Brinda soporte técnico a clientes, resuelve incidencias y gestiona hosting y dominios web.',
            requirements: ['HTML/CSS básico', 'Gestión de hosting', 'cPanel / Plesk', 'Resolución de problemas', 'Atención al cliente'],
            tags: ['Soporte', 'Hosting', 'DNS', 'Help Desk'],
            minLevel: 'beginner'
        },
        {
            id: 'project-manager',
            title: 'Project Manager',
            icon: '📋',
            department: 'Gestión',
            level: 'Perfil Líder',
            levelKey: 'senior',
            modality: '🏠 Remoto',
            type: 'Tiempo completo',
            salary: '$2,500 - $4,500 USD/mes',
            description: 'Lidera proyectos de desarrollo web de principio a fin con metodologías ágiles y gestión de equipos.',
            requirements: ['Metodologías ágiles', 'Scrum / Kanban', 'Jira / Notion', 'Liderazgo de equipos', 'Comunicación efectiva'],
            tags: ['Scrum', 'Agile', 'Liderazgo', 'Jira'],
            minLevel: 'semisenior'
        },
        {
            id: 'marketing-digital',
            title: 'Marketing Digital',
            icon: '📈',
            department: 'Marketing',
            level: 'Perfil Colaborativo',
            levelKey: 'junior',
            modality: '🏠 Remoto',
            type: 'Medio tiempo',
            salary: '$1,200 - $2,500 USD/mes',
            description: 'Impulsa la presencia digital de nuestros clientes con estrategias de marketing, SEO y campañas publicitarias.',
            requirements: ['SEO / SEM', 'Google Analytics', 'Redes sociales', 'Email marketing', 'Copywriting'],
            tags: ['SEO', 'Google Ads', 'Analytics', 'Social Media'],
            minLevel: 'beginner'
        },
        {
            id: 'content-creator',
            title: 'Creador de Contenido Tech',
            icon: '🎬',
            department: 'Marketing',
            level: 'Perfil Colaborativo',
            levelKey: 'junior',
            modality: '🏠 Remoto',
            type: 'Medio tiempo',
            salary: '$1,000 - $2,200 USD/mes',
            description: 'Crea contenido educativo sobre tecnología: blogs, tutoriales, videos y posts para nuestra comunidad.',
            requirements: ['Redacción técnica', 'Creación de video', 'Redes sociales', 'Conocimiento tech', 'Storytelling'],
            tags: ['Contenido', 'Video', 'Blog', 'Tech'],
            minLevel: 'beginner'
        }
    ],

    // ── Obtener todas las posiciones ──
    getAll() {
        return this.positions;
    },

    // ── Obtener posición por ID ──
    getById(id) {
        return this.positions.find(p => p.id === id) || null;
    },

    // ── Filtrar por nivel ──
    filterByLevel(level) {
        if (!level || level === 'all') return this.positions;
        return this.positions.filter(p => p.levelKey === level);
    },

    // ── Recomendar posiciones según resultados del test (Soft Skills) ──
    getRecommended(categoryScores, levelKey) {
        const recommendations = [];

        if (levelKey === 'beginner') {
            return ['tech-support', 'content-creator'];
        }

        const teamwork = categoryScores['Trabajo en Equipo'] || 0;
        const problemSolving = categoryScores['Resolución de Problemas'] || 0;
        const adaptability = categoryScores['Adaptabilidad'] || 0;
        const leadership = categoryScores['Liderazgo'] || 0;

        // Recomendaciones según afinidad de soft skills
        if (leadership >= 70) {
            recommendations.push('project-manager', 'fullstack-dev');
        }
        if (problemSolving >= 70) {
            recommendations.push('backend-dev', 'js-programmer');
        }
        if (adaptability >= 70) {
            recommendations.push('frontend-dev', 'ux-designer');
        }
        if (teamwork >= 70) {
            recommendations.push('marketing-digital', 'tech-support');
        }

        // Si no hay recomendaciones específicas, sugerimos según el nivel general
        if (recommendations.length === 0) {
            if (levelKey === 'junior') {
                recommendations.push('wordpress-specialist', 'tech-support');
            } else if (levelKey === 'semisenior') {
                recommendations.push('frontend-dev', 'js-programmer');
            } else {
                recommendations.push('project-manager', 'fullstack-dev');
            }
        }

        return [...new Set(recommendations)];
    },

    // ── Estado actual del filtro ──
    currentFilter: 'all',

    // ── Renderizar filtros ──
    renderFilters(containerId) {
        const container = document.getElementById(containerId);
        if (!container) return;

        const filters = [
            { key: 'all', label: 'Todos' },
            { key: 'junior', label: 'Perfil Colaborativo' },
            { key: 'semisenior', label: 'Perfil Proactivo' },
            { key: 'senior', label: 'Perfil Líder' }
        ];

        container.innerHTML = filters.map(f => `
            <button class="btn btn-ghost btn-sm ${f.key === this.currentFilter ? 'active' : ''}" 
                    data-filter="${f.key}"
                    onclick="JobsManager.applyFilter('${f.key}')">
                ${f.label}
            </button>
        `).join('');
    },

    // ── Aplicar filtro ──
    applyFilter(filterKey) {
        this.currentFilter = filterKey;
        this.renderFilters('jobs-filters');
        this.renderJobs('jobs-grid');
    },

    // ── Renderizar tarjetas de empleo ──
    renderJobs(containerId, options = {}) {
        const container = document.getElementById(containerId);
        if (!container) return;

        let jobs = this.currentFilter === 'all' 
            ? this.getAll() 
            : this.filterByLevel(this.currentFilter);

        const lastResult = StorageManager.getLastResult();
        let recommendedIds = options.recommendedIds || [];
        
        if (lastResult && lastResult.recommendations && recommendedIds.length === 0) {
            recommendedIds = lastResult.recommendations.filter(r => typeof r === 'string');
        }

        container.innerHTML = jobs.map((job, index) => {
            const isRecommended = recommendedIds.includes(job.id);
            const levelBadgeClass = {
                'junior': 'badge-junior',
                'semisenior': 'badge-semi-senior',
                'senior': 'badge-senior'
            }[job.levelKey] || 'badge-junior';

            return `
                <div class="job-card ${isRecommended ? 'recommended' : ''} animate-fade-in-up" 
                     style="animation-delay: ${index * 0.08}s"
                     data-level="${job.levelKey}">
                    
                    ${isRecommended ? '<span class="job-recommended-badge">⭐ Alta Afinidad</span>' : ''}
                    
                    <div class="job-header">
                        <div class="job-icon">${job.icon}</div>
                        <div class="job-header-text">
                            <h3 class="job-title">${job.title}</h3>
                            <span class="job-department">${job.department}</span>
                        </div>
                    </div>
                    
                    <p class="job-description">${job.description}</p>
                    
                    <div class="job-tags">
                        ${job.tags.map(tag => `<span class="job-tag">${tag}</span>`).join('')}
                    </div>
                    
                    <div class="job-details">
                        <span class="job-detail">${job.modality}</span>
                        <span class="job-detail">📅 ${job.type}</span>
                        <span class="job-detail"><span class="badge ${levelBadgeClass}">${job.level}</span></span>
                    </div>
                    
                    <div class="job-footer">
                        <span class="job-salary">${job.salary}</span>
                        <button class="btn btn-sm btn-primary" 
                                onclick="App.applyToJob('${job.id}')">
                            Aplicar
                        </button>
                    </div>
                </div>
            `;
        }).join('');

        if (jobs.length === 0) {
            container.innerHTML = `
                <div class="results-placeholder" style="grid-column: 1 / -1;">
                    <div class="placeholder-icon">🔍</div>
                    <h3>No hay posiciones con este filtro</h3>
                    <p>Intenta con otro tipo de perfil</p>
                </div>
            `;
        }
    }
};
