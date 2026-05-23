/* ============================================
   PIXEL NOVA SOLUTIONS — Motor de Pruebas
   Flujo de preguntas, temporizador, progreso
   ============================================ */

const TestEngine = {
    // ── Estado de la prueba ──
    currentQuestionIndex: 0,
    answers: [],
    availableQuestions: [],
    currentScore: 0,
    isActive: false,
    timerInterval: null,
    timeRemaining: 0,
    timerEnabled: true,
    totalTime: 5 * 60, // 5 minutos en segundos
    isAnswering: false, // Evitar doble-click

    // ── Inicializar el motor ──
    init(options = {}) {
        this.timerEnabled = options.timer !== false;
        this.totalTime = options.time || 5 * 60;
        this.currentQuestionIndex = 0;
        this.answers = [];
        this.currentScore = 0;
        this.isActive = false;
        this.isAnswering = false;

        // Obtener preguntas sin condición al inicio
        this.availableQuestions = QuestionsBank.getAvailableQuestions(0);

        // Limpiar timer si existe
        if (this.timerInterval) {
            clearInterval(this.timerInterval);
            this.timerInterval = null;
        }
    },

    // ── Comenzar la prueba ──
    start() {
        // Verificar si el timer está habilitado por el toggle
        const timerToggle = document.getElementById('timer-toggle');
        this.timerEnabled = timerToggle ? timerToggle.checked : true;

        this.init({ timer: this.timerEnabled });
        this.isActive = true;
        this.timeRemaining = this.totalTime;

        // Mostrar área de test, ocultar intro
        const intro = document.getElementById('test-intro');
        const area = document.getElementById('test-area');
        if (intro) intro.style.display = 'none';
        if (area) area.style.display = 'block';

        // Renderizar primera pregunta
        this.renderQuestion();
        this.updateProgress();

        // Iniciar temporizador si está habilitado
        if (this.timerEnabled) {
            this.startTimer();
        } else {
            const timerEl = document.getElementById('test-timer');
            if (timerEl) timerEl.textContent = '∞';
        }

        console.log('🚀 Prueba iniciada');
    },

    // ── Iniciar temporizador ──
    startTimer() {
        this.updateTimerDisplay();
        this.timerInterval = setInterval(() => {
            this.timeRemaining--;
            this.updateTimerDisplay();

            if (this.timeRemaining <= 0) {
                this.finish();
            }
        }, 1000);
    },

    // ── Actualizar display del timer ──
    updateTimerDisplay() {
        const minutes = Math.floor(this.timeRemaining / 60);
        const seconds = this.timeRemaining % 60;
        const timerEl = document.getElementById('test-timer');

        if (timerEl) {
            timerEl.textContent = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;

            // Clases de advertencia
            timerEl.classList.remove('warning', 'danger');
            if (this.timeRemaining <= 60) {
                timerEl.classList.add('danger');
            } else if (this.timeRemaining <= 300) {
                timerEl.classList.add('warning');
            }
        }
    },

    // ── Renderizar pregunta actual ──
    renderQuestion() {
        const question = this.availableQuestions[this.currentQuestionIndex];
        if (!question) {
            this.finish();
            return;
        }

        const container = document.getElementById('question-container');
        if (!container) return;

        this.isAnswering = false;

        // Mapeo de letras para opciones
        const letters = ['A', 'B', 'C', 'D'];

        // Clase de dificultad
        const difficultyLabel = {
            'easy': 'Fácil',
            'medium': 'Medio',
            'hard': 'Difícil'
        }[question.difficulty] || question.difficulty;

        // Animación de entrada
        container.style.animation = 'none';
        container.offsetHeight; // Forzar reflow
        container.style.animation = 'fadeInUp 0.4s ease';

        container.innerHTML = `
            <div class="question-meta">
                <span class="question-category">${question.category}</span>
                <span class="question-difficulty difficulty-${question.difficulty}">${difficultyLabel}</span>
                ${question.condition ? '<span class="question-difficulty" style="background: rgba(123,47,255,0.1); color: var(--accent-secondary); border: 1px solid rgba(123,47,255,0.2);">🔓 Bonus</span>' : ''}
            </div>
            
            <h2 class="question-text">${question.text}</h2>
            
            <div class="options-list">
                ${question.options.map((option, index) => `
                    <div class="option" 
                         data-index="${index}" 
                         data-question-id="${question.id}"
                         onclick="TestEngine.selectAnswer(${question.id}, ${index})"
                         role="button"
                         tabindex="0"
                         aria-label="Opción ${letters[index]}: ${option}">
                        <span class="option-letter">${letters[index]}</span>
                        <span class="option-text">${option}</span>
                    </div>
                `).join('')}
            </div>
        `;

        // Agregar soporte para teclado
        container.querySelectorAll('.option').forEach(opt => {
            opt.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    opt.click();
                }
            });
        });
    },

    // ── Seleccionar respuesta ──
    selectAnswer(questionId, selectedIndex) {
        // Evitar doble respuesta
        if (this.isAnswering) return;
        this.isAnswering = true;

        const question = this.availableQuestions.find(q => q.id === questionId);
        if (!question) return;

        const isCorrect = selectedIndex === question.correctAnswer;
        const points = isCorrect ? question.points : 0;

        // Registrar respuesta
        this.answers.push({
            questionId,
            selectedIndex,
            isCorrect,
            points,
            category: question.category
        });

        this.currentScore += points;

        // Feedback visual
        const options = document.querySelectorAll('.option');
        options.forEach(opt => {
            opt.classList.add('disabled');
            const idx = parseInt(opt.dataset.index);

            if (idx === question.correctAnswer) {
                opt.classList.add('correct');
            }
            if (idx === selectedIndex && !isCorrect) {
                opt.classList.add('incorrect');
            }
            if (idx === selectedIndex) {
                opt.classList.add('selected');
            }
        });

        // Actualizar preguntas disponibles (pueden desbloquearse condicionales)
        const newAvailable = QuestionsBank.getAvailableQuestions(this.currentScore);
        
        // Si se desbloquearon nuevas preguntas, insertarlas
        if (newAvailable.length > this.availableQuestions.length) {
            const currentIds = new Set(this.availableQuestions.map(q => q.id));
            const newQuestions = newAvailable.filter(q => !currentIds.has(q.id));
            
            // Insertar las nuevas preguntas después de la posición actual
            newQuestions.forEach(q => {
                this.availableQuestions.splice(this.currentQuestionIndex + 1, 0, q);
            });
        }

        // Esperar brevemente y avanzar
        setTimeout(() => {
            if (this.currentQuestionIndex < this.availableQuestions.length - 1) {
                this.currentQuestionIndex++;
                this.renderQuestion();
                this.updateProgress();
            } else {
                this.finish();
            }
        }, 1200);
    },

    // ── Actualizar barra de progreso ──
    updateProgress() {
        const total = this.availableQuestions.length;
        const current = this.currentQuestionIndex + 1;
        const progress = (current / total) * 100;

        const bar = document.getElementById('progress-bar');
        const text = document.getElementById('progress-text');

        if (bar) bar.style.width = progress + '%';
        if (text) text.textContent = `Pregunta ${current} de ${total}`;
    },

    // ── Finalizar la prueba ──
    finish() {
        this.isActive = false;

        // Detener temporizador
        if (this.timerInterval) {
            clearInterval(this.timerInterval);
            this.timerInterval = null;
        }

        // Calcular y guardar resultados
        const result = Evaluator.evaluate(this.answers, this.availableQuestions);
        StorageManager.saveTestResult(result);

        // Renderizar resultados y navegar
        Evaluator.renderResults(result);
        App.navigateTo('results');

        console.log('✅ Prueba finalizada:', result.level, result.percentage + '%');
    },

    // ── Reiniciar (mostrar intro) ──
    reset() {
        this.init();

        const intro = document.getElementById('test-intro');
        const area = document.getElementById('test-area');
        if (intro) intro.style.display = '';
        if (area) area.style.display = 'none';
    }
};
