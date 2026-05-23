/* ============================================
   PIXEL NOVA SOLUTIONS — Evaluador (RRHH)
   Clasificación de perfil y recomendaciones
   ============================================ */

const Evaluator = {
    // ── Definición de perfiles (Niveles) ──
    levels: {
        beginner: {
            name: 'Perfil en Desarrollo',
            min: 0,
            max: 30,
            color: '#ff3366',
            icon: '🌱',
            badge: 'badge-beginner'
        },
        junior: {
            name: 'Perfil Colaborativo',
            min: 31,
            max: 55,
            color: '#ffaa00',
            icon: '🤝',
            badge: 'badge-junior'
        },
        semisenior: {
            name: 'Perfil Proactivo',
            min: 56,
            max: 75,
            color: '#00d4ff',
            icon: '🚀',
            badge: 'badge-semi-senior'
        },
        senior: {
            name: 'Perfil Líder / Excelente Fit',
            min: 76,
            max: 100,
            color: '#00ff88',
            icon: '💎',
            badge: 'badge-senior'
        }
    },

    // ── Evaluar respuestas y generar resultado completo ──
    evaluate(answers, questions) {
        // Calcular puntuación total
        const totalPossible = questions.reduce((sum, q) => sum + q.points, 0);
        const totalScore = answers.reduce((sum, a) => sum + a.points, 0);
        const percentage = Math.round((totalScore / totalPossible) * 100);

        // Desglose por categoría (Habilidades Blandas)
        const categories = {};
        questions.forEach(q => {
            if (!categories[q.category]) {
                categories[q.category] = { total: 0, earned: 0, correct: 0, count: 0 };
            }
            categories[q.category].total += q.points;
            categories[q.category].count++;
            const answer = answers.find(a => a.questionId === q.id);
            if (answer) {
                categories[q.category].earned += answer.points;
                if (answer.isCorrect) categories[q.category].correct++;
            }
        });

        // Porcentajes por categoría
        const categoryScores = {};
        Object.entries(categories).forEach(([cat, data]) => {
            categoryScores[cat] = Math.round((data.earned / data.total) * 100);
        });

        // Clasificar nivel
        const level = this.classify(percentage);

        // Generar recomendaciones de puestos
        const recommendations = JobsManager.getRecommended(categoryScores, level.key);

        // Mensaje personalizado
        const message = this.generateMessage(level.key, percentage);

        return {
            id: StorageManager.generateId(),
            totalScore,
            totalPossible,
            percentage,
            level: level.key,
            levelInfo: level,
            categoryScores,
            categoryDetails: categories,
            recommendations,
            message,
            answers,
            questionsCount: questions.length,
            correctCount: answers.filter(a => a.isCorrect).length,
            timestamp: new Date().toISOString()
        };
    },

    // ── Clasificar porcentaje en nivel ──
    classify(percentage) {
        if (percentage <= 30) return { key: 'beginner', ...this.levels.beginner };
        if (percentage <= 55) return { key: 'junior', ...this.levels.junior };
        if (percentage <= 75) return { key: 'semisenior', ...this.levels.semisenior };
        return { key: 'senior', ...this.levels.senior };
    },

    // ── Generar mensaje personalizado ──
    generateMessage(levelKey, percentage) {
        const messages = {
            beginner: `Obtuviste un ${percentage}% de afinidad. Tu perfil profesional está en desarrollo. Te animamos a reflexionar sobre tus respuestas y continuar fortaleciendo tus habilidades blandas y enfoque hacia el trabajo en equipo.`,
            junior: `¡Buen perfil! Con un ${percentage}% de afinidad, muestras una buena disposición colaborativa y bases sólidas para adaptarte a nuestra cultura empresarial.`,
            semisenior: `¡Excelente afinidad cultural! Con un ${percentage}%, destacas por ser una persona proactiva y orientada a la resolución de problemas. Tienes un perfil que encaja muy bien con nosotros.`,
            senior: `¡Impresionante! Tienes un ${percentage}% de afinidad. Muestras excelentes habilidades de liderazgo, alta motivación y gran adaptabilidad. Eres exactamente el tipo de talento que buscamos para nuestra cultura.`
        };
        return messages[levelKey];
    },

    // ── Renderizar resultados en la sección de resultados ──
    renderResults(result) {
        const container = document.getElementById('results-content');
        if (!container) return;

        const levelInfo = this.levels[result.level];

        // Construir HTML de resultados
        container.innerHTML = `
            <div class="results-card animate-scale-in">
                <div class="results-score-circle" 
                     style="--score-color: ${levelInfo.color}; --score-percent: ${result.percentage}">
                    <span class="results-score-number">${result.percentage}%</span>
                    <span class="results-score-label">Afinidad</span>
                </div>

                <div class="results-level">
                    <span class="badge ${levelInfo.badge}" style="font-size: 1rem; padding: 0.5rem 1.25rem;">
                        ${levelInfo.icon} ${levelInfo.name}
                    </span>
                </div>

                <p class="results-message">${result.message}</p>

                <div class="results-breakdown stagger-children">
                    ${Object.entries(result.categoryScores).map(([cat, score]) => `
                        <div class="breakdown-item animate-fade-in-up">
                            <span class="breakdown-category">${cat}</span>
                            <span class="breakdown-score">${score}%</span>
                            <div class="breakdown-bar-container">
                                <div class="breakdown-bar" style="width: ${score}%; background: ${
                                    score >= 70 ? 'var(--accent-tertiary)' : 
                                    score >= 40 ? 'var(--accent-primary)' : 
                                    'var(--accent-danger)'
                                };"></div>
                            </div>
                        </div>
                    `).join('')}
                </div>

                ${result.level !== 'beginner' ? `
                    <div class="results-recommendation">
                        <h3>💼 Puestos Recomendados según tus Habilidades</h3>
                        <div class="recommended-positions">
                            ${result.recommendations.filter(r => typeof r === 'string').map(posId => {
                                const pos = JobsManager.getById(posId);
                                if (!pos) return '';
                                return `<span class="recommended-tag">${pos.icon} ${pos.title}</span>`;
                            }).join('')}
                        </div>
                    </div>
                ` : `
                    <div class="results-recommendation learning">
                        <h3>💡 Sugerencia para tu desarrollo</h3>
                        <p style="color: var(--text-secondary); margin-bottom: 0.75rem;">
                            Sigue practicando tu enfoque ante la resolución de problemas y la adaptabilidad. Puedes intentar aplicar a nuestros puestos de nivel de entrada o de prácticas.
                        </p>
                    </div>
                `}

                <div class="results-actions">
                    ${result.level !== 'beginner' ? `
                        <button class="btn btn-primary" onclick="App.navigateTo('jobs')">
                            💼 Ver Empleos
                        </button>
                        <button class="btn btn-secondary" onclick="App.navigateTo('apply')">
                            📝 Aplicar Ahora
                        </button>
                    ` : ''}
                    <button class="btn btn-ghost" onclick="App.restartTest()">
                        🔄 Reintentar
                    </button>
                </div>
            </div>
        `;
    }
};
