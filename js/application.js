/* ============================================
   PIXEL NOVA SOLUTIONS — Formulario de Aplicación
   Validaciones, envío y estado de éxito
   ============================================ */

const ApplicationForm = {
    selectedPosition: null,

    // ── Inicializar el formulario ──
    init() {
        this.populatePositions();
        this.loadTestResults();
        this.setupValidation();
        this.setupCharCounter();
    },

    // ── Llenar el select de posiciones ──
    populatePositions() {
        const positionSelect = document.getElementById('apply-position');
        if (!positionSelect) return;

        // Limpiar opciones existentes (excepto la primera)
        const firstOption = positionSelect.querySelector('option');
        positionSelect.innerHTML = '';
        if (firstOption) positionSelect.appendChild(firstOption);

        // Agregar todas las posiciones
        JobsManager.getAll().forEach(pos => {
            const option = document.createElement('option');
            option.value = pos.id;
            option.textContent = `${pos.icon} ${pos.title} — ${pos.level}`;
            positionSelect.appendChild(option);
        });

        // Pre-seleccionar si viene de la sección de empleos
        if (this.selectedPosition) {
            positionSelect.value = this.selectedPosition;
        }
    },

    // ── Pre-seleccionar una posición (desde jobs) ──
    selectPosition(positionId) {
        this.selectedPosition = positionId;
        const select = document.getElementById('apply-position');
        if (select) select.value = positionId;
    },

    // ── Mostrar resultados del test si existen ──
    loadTestResults() {
        const result = StorageManager.getLastResult();
        const summaryContainer = document.getElementById('test-results-summary');

        if (!summaryContainer) return;

        if (result) {
            const levelInfo = Evaluator.levels[result.level];
            summaryContainer.style.display = 'block';
            summaryContainer.innerHTML = `
                <div class="test-summary-card">
                    <h4>📊 Resultado de tu Evaluación</h4>
                    <div class="summary-details">
                        <span class="badge ${levelInfo.badge}">
                            ${levelInfo.icon} ${levelInfo.name}
                        </span>
                        <span class="summary-score">${result.percentage}%</span>
                    </div>
                </div>
            `;
        } else {
            summaryContainer.style.display = 'block';
            summaryContainer.innerHTML = `
                <div class="test-summary-card no-test">
                    <h4>📝 Aún no has realizado la evaluación</h4>
                    <p>Completa la prueba técnica para fortalecer tu aplicación</p>
                    <button class="btn btn-sm btn-secondary" onclick="App.navigateTo('test')">
                        Hacer Evaluación
                    </button>
                </div>
            `;
        }
    },

    // ── Configurar validación en tiempo real ──
    setupValidation() {
        const form = document.getElementById('application-form');
        if (!form) return;

        // Validación en blur e input
        const inputs = form.querySelectorAll('input, select, textarea');
        inputs.forEach(input => {
            input.addEventListener('blur', () => this.validateField(input));
            input.addEventListener('input', () => {
                if (input.classList.contains('error')) {
                    this.validateField(input);
                }
            });
        });

        // Envío del formulario
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            this.handleSubmit();
        });
    },

    // ── Configurar contador de caracteres ──
    setupCharCounter() {
        const textarea = document.getElementById('apply-message');
        const counter = document.getElementById('char-count');

        if (textarea && counter) {
            textarea.addEventListener('input', () => {
                counter.textContent = textarea.value.length;
            });
        }
    },

    // ── Validar un campo individual ──
    validateField(input) {
        const value = input.value.trim();
        const errorEl = input.parentElement.querySelector('.form-error');
        let isValid = true;
        let errorMsg = '';

        switch (input.id) {
            case 'apply-name':
                if (!value) {
                    isValid = false;
                    errorMsg = 'El nombre es requerido';
                } else if (value.length < 3) {
                    isValid = false;
                    errorMsg = 'Mínimo 3 caracteres';
                }
                break;

            case 'apply-email':
                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (!value) {
                    isValid = false;
                    errorMsg = 'El correo electrónico es requerido';
                } else if (!emailRegex.test(value)) {
                    isValid = false;
                    errorMsg = 'Ingresa un correo electrónico válido';
                }
                break;

            case 'apply-experience':
                if (!value) {
                    isValid = false;
                    errorMsg = 'Selecciona tu nivel de experiencia';
                }
                break;

            case 'apply-position':
                if (!value) {
                    isValid = false;
                    errorMsg = 'Selecciona un puesto';
                }
                break;

            case 'apply-portfolio':
                if (value && !this.isValidUrl(value)) {
                    isValid = false;
                    errorMsg = 'Ingresa una URL válida (ej: https://ejemplo.com)';
                }
                break;
        }

        // Aplicar estilos de error
        input.classList.toggle('error', !isValid);
        if (errorEl) {
            errorEl.textContent = errorMsg;
            errorEl.style.display = isValid ? 'none' : 'flex';
        }

        return isValid;
    },

    // ── Validar URL ──
    isValidUrl(string) {
        try {
            new URL(string);
            return true;
        } catch {
            return false;
        }
    },

    // ── Manejar envío del formulario ──
    handleSubmit() {
        const form = document.getElementById('application-form');
        if (!form) return;

        // Validar todos los campos requeridos
        const requiredInputs = form.querySelectorAll('[required]');
        let allValid = true;

        requiredInputs.forEach(input => {
            if (!this.validateField(input)) allValid = false;
        });

        // Validar portfolio si tiene valor
        const portfolio = document.getElementById('apply-portfolio');
        if (portfolio && portfolio.value.trim() && !this.validateField(portfolio)) {
            allValid = false;
        }

        if (!allValid) {
            this.showToast('Por favor corrige los errores en el formulario', 'error');
            return;
        }

        // Recopilar datos del candidato
        const candidateData = {
            id: StorageManager.generateId(),
            name: document.getElementById('apply-name').value.trim(),
            email: document.getElementById('apply-email').value.trim(),
            experience: document.getElementById('apply-experience').value,
            portfolio: document.getElementById('apply-portfolio').value.trim(),
            position: document.getElementById('apply-position').value,
            positionTitle: JobsManager.getById(document.getElementById('apply-position').value)?.title || '',
            message: document.getElementById('apply-message')?.value.trim() || '',
            testResultId: StorageManager.getLastResult()?.id || null,
            testLevel: StorageManager.getLastResult()?.level || 'no-test',
            timestamp: new Date().toISOString()
        };

        // Guardar candidato
        StorageManager.saveCandidate(candidateData);

        // Mostrar estado de éxito
        this.showSuccess(candidateData);

        // Toast de confirmación
        this.showToast('¡Aplicación enviada con éxito!', 'success');
    },

    // ── Mostrar estado de éxito ──
    showSuccess(candidate) {
        const formContainer = document.getElementById('apply-form-container');
        if (!formContainer) return;

        formContainer.innerHTML = `
            <div class="success-state animate-scale-in">
                <div class="success-icon">✅</div>
                <h2>¡Aplicación Enviada!</h2>
                <p>Gracias <strong>${candidate.name}</strong>, hemos recibido tu postulación 
                   para <strong>${candidate.positionTitle}</strong>.</p>
                
                <div class="candidate-id">
                    <span>Tu ID de candidato</span>
                    <code>${candidate.id}</code>
                </div>
                
                <p class="success-note">
                    Te contactaremos pronto al correo <strong>${candidate.email}</strong>. 
                    Guarda tu ID de candidato para seguimiento.
                </p>
                
                <div class="success-actions">
                    <button class="btn btn-primary" onclick="App.navigateTo('home')">
                        🏠 Volver al Inicio
                    </button>
                    <button class="btn btn-secondary" onclick="App.navigateTo('jobs')">
                        💼 Ver más Empleos
                    </button>
                </div>
            </div>
        `;
    },

    // ── Notificación toast ──
    showToast(message, type = 'info') {
        // Remover toast existente
        const existing = document.querySelector('.toast');
        if (existing) existing.remove();

        // Crear nuevo toast
        const toast = document.createElement('div');
        toast.className = `toast toast-${type} animate-fade-in-down`;
        toast.textContent = message;
        document.body.appendChild(toast);

        // Auto-remover después de 3 segundos
        setTimeout(() => {
            toast.classList.add('toast-exit');
            setTimeout(() => toast.remove(), 300);
        }, 3000);
    },

    // ── Resetear formulario ──
    reset() {
        // Restaurar el HTML original del formulario
        const formContainer = document.getElementById('apply-form-container');
        if (!formContainer) return;

        // Solo resetear si hay un formulario
        const form = document.getElementById('application-form');
        if (form) {
            form.reset();
            // Limpiar estados de error
            form.querySelectorAll('.error').forEach(el => el.classList.remove('error'));
            form.querySelectorAll('.form-error').forEach(el => {
                el.style.display = 'none';
            });
        }

        this.selectedPosition = null;
    }
};
