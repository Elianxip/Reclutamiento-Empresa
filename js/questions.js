/* ============================================
   PIXEL NOVA SOLUTIONS — Banco de Preguntas (RRHH)
   20 preguntas situacionales y de perfil profesional
   ============================================ */

const QuestionsBank = {
    questions: [
        // ═══════════════════════════════════
        // TRABAJO EN EQUIPO
        // ═══════════════════════════════════
        {
            id: 1,
            category: 'Trabajo en Equipo',
            difficulty: 'Situacional',
            text: 'Si notas que un compañero de equipo se está retrasando con sus entregas y afecta tu trabajo, ¿qué haces?',
            options: [
                'Lo reporto inmediatamente con mi supervisor para que tome cartas en el asunto.',
                'Hablo con él en privado para ver si tiene algún bloqueo en el que pueda ayudarle.',
                'Hago su parte del trabajo para no retrasar el proyecto.',
                'No hago nada, solo me enfoco en cumplir con mi parte.'
            ],
            correctAnswer: 1,
            points: 5
        },
        {
            id: 2,
            category: 'Trabajo en Equipo',
            difficulty: 'Situacional',
            text: 'Durante una reunión de lluvia de ideas, tu propuesta es rechazada por el equipo. ¿Cómo reaccionas?',
            options: [
                'Dejo de participar en la reunión ya que no consideraron mi idea.',
                'Defiendo mi idea hasta que la acepten porque sé que es la mejor.',
                'Escucho el razonamiento del equipo y apoyo la idea que decidan en consenso.',
                'Acepto la decisión pero trabajo en mi idea por mi cuenta.'
            ],
            correctAnswer: 2,
            points: 5
        },
        {
            id: 3,
            category: 'Trabajo en Equipo',
            difficulty: 'Cultura',
            text: '¿Qué es lo más importante para ti al trabajar en un equipo?',
            options: [
                'Que cada quien haga su trabajo sin molestar a los demás.',
                'La comunicación abierta y la disposición para ayudarnos mutuamente.',
                'Que siempre haya un líder que nos diga exactamente qué hacer.',
                'Que seamos amigos fuera del trabajo.'
            ],
            correctAnswer: 1,
            points: 5
        },
        {
            id: 4,
            category: 'Trabajo en Equipo',
            difficulty: 'Situacional',
            text: 'Si debes trabajar con alguien con quien has tenido roces personales en el pasado, ¿cómo lo manejas?',
            options: [
                'Pido que me cambien de equipo inmediatamente.',
                'Evito hablar con esa persona lo más posible.',
                'Mantengo la relación estrictamente profesional y me enfoco en los objetivos del proyecto.',
                'Intento forzar una conversación personal para arreglar las cosas antes de trabajar.'
            ],
            correctAnswer: 2,
            points: 10
        },

        // ═══════════════════════════════════
        // RESOLUCIÓN DE PROBLEMAS
        // ═══════════════════════════════════
        {
            id: 5,
            category: 'Resolución de Problemas',
            difficulty: 'Comportamiento',
            text: 'Te asignan una tarea que involucra una herramienta que nunca has usado. ¿Cuál es tu primer paso?',
            options: [
                'Le digo a mi jefe que no puedo hacerlo porque no conozco la herramienta.',
                'Espero a que alguien me enseñe a usarla.',
                'Investigo por mi cuenta, leo la documentación y empiezo a hacer pruebas.',
                'Pido que le asignen la tarea a otro compañero que ya sepa usarla.'
            ],
            correctAnswer: 2,
            points: 5
        },
        {
            id: 6,
            category: 'Resolución de Problemas',
            difficulty: 'Situacional',
            text: 'Faltan dos horas para entregar un proyecto crítico y descubres un error grave. ¿Qué haces?',
            options: [
                'Entrego el proyecto así y espero que no se den cuenta.',
                'Aviso inmediatamente al equipo/cliente, evalúo el impacto y propongo una solución rápida.',
                'Intento arreglarlo solo sin decirle a nadie, aunque me pase de la hora de entrega.',
                'Culpo al compañero que hizo esa parte del proyecto.'
            ],
            correctAnswer: 1,
            points: 10
        },
        {
            id: 7,
            category: 'Resolución de Problemas',
            difficulty: 'Situacional',
            text: 'Un cliente está muy molesto por un retraso en el servicio. ¿Cómo lo abordas?',
            options: [
                'Lo ignoro hasta tener la solución lista para no escuchar sus quejas.',
                'Le digo que el problema fue culpa de otro departamento.',
                'Escucho su molestia con empatía, me disculpo por el inconveniente y le doy un tiempo estimado de solución.',
                'Le ofrezco un descuento sin consultar a mi supervisor.'
            ],
            correctAnswer: 2,
            points: 5
        },
        {
            id: 8,
            category: 'Resolución de Problemas',
            difficulty: 'Comportamiento',
            text: 'Cuando te enfrentas a múltiples tareas urgentes al mismo tiempo, ¿cómo te organizas?',
            options: [
                'Hago la que sea más fácil primero para terminar rápido.',
                'Priorizo según el impacto en el negocio y las fechas de entrega, comunicando los tiempos.',
                'Trato de hacer todas al mismo tiempo.',
                'Espero a que mi jefe me diga exactamente en qué orden hacerlas.'
            ],
            correctAnswer: 1,
            points: 10
        },

        // ═══════════════════════════════════
        // MOTIVACIÓN Y CULTURA
        // ═══════════════════════════════════
        {
            id: 9,
            category: 'Motivación',
            difficulty: 'Cultura',
            text: '¿Por qué te gustaría unirte a Pixel Nova Solutions?',
            options: [
                'Porque necesito un trabajo urgente.',
                'Porque me identifico con los valores de la empresa y busco crecer aportando mis habilidades.',
                'Porque escuché que el salario es bueno.',
                'Porque me queda cerca de casa / es trabajo remoto.'
            ],
            correctAnswer: 1,
            points: 5
        },
        {
            id: 10,
            category: 'Motivación',
            difficulty: 'Cultura',
            text: '¿Cómo te mantienes actualizado en tu área profesional?',
            options: [
                'No estudio nada nuevo a menos que la empresa me pague un curso.',
                'Leo artículos, tomo cursos por mi cuenta y participo en comunidades de mi sector.',
                'Solo aprendo lo que me van enseñando en el día a día del trabajo.',
                'Espero a que cambien las herramientas para aprender.'
            ],
            correctAnswer: 1,
            points: 10
        },
        {
            id: 11,
            category: 'Motivación',
            difficulty: 'Comportamiento',
            text: '¿Qué tipo de ambiente de trabajo te motiva más?',
            options: [
                'Uno donde no tenga que interactuar con nadie.',
                'Uno colaborativo, donde se fomente la innovación y haya retroalimentación constante.',
                'Uno donde no haya ningún tipo de presión ni fechas límite.',
                'Uno donde siempre se haga lo mismo todos los días.'
            ],
            correctAnswer: 1,
            points: 5
        },
        {
            id: 12,
            category: 'Motivación',
            difficulty: 'Comportamiento',
            text: 'Si cometes un error en el trabajo, ¿cómo prefieres recibir la retroalimentación (feedback)?',
            options: [
                'Prefiero que no me digan nada y que alguien más lo corrija.',
                'De forma constructiva y privada, para entender en qué fallé y cómo mejorar.',
                'No me gusta recibir feedback, me frustra mucho.',
                'En público, para que todos aprendan de mi error.'
            ],
            correctAnswer: 1,
            points: 5
        },

        // ═══════════════════════════════════
        // ADAPTABILIDAD
        // ═══════════════════════════════════
        {
            id: 13,
            category: 'Adaptabilidad',
            difficulty: 'Situacional',
            text: 'A mitad de un proyecto, el cliente cambia drásticamente los requerimientos. ¿Qué haces?',
            options: [
                'Me niego a hacer los cambios porque ya habíamos acordado otra cosa.',
                'Me molesto y hago los cambios de mala gana.',
                'Analizo los nuevos requerimientos, evalúo el impacto en tiempo/costos y propongo un nuevo plan de acción.',
                'Hago como si no me hubieran dicho nada y sigo con el plan original.'
            ],
            correctAnswer: 2,
            points: 10
        },
        {
            id: 14,
            category: 'Adaptabilidad',
            difficulty: 'Situacional',
            text: 'La empresa decide cambiar el software principal que usan todos los días por uno nuevo. ¿Cuál es tu actitud?',
            options: [
                'Me resisto al cambio y sigo usando el software viejo.',
                'Tomo la iniciativa de explorar el nuevo software, ver tutoriales y adaptarme rápido.',
                'Me quejo con mis compañeros de que el cambio es innecesario.',
                'Espero semanas hasta que alguien me obligue a usarlo.'
            ],
            correctAnswer: 1,
            points: 10,
            condition: { minScore: 30 } // Solo se muestra si va bien en el test
        },

        // ═══════════════════════════════════
        // LIDERAZGO E INICIATIVA
        // ═══════════════════════════════════
        {
            id: 15,
            category: 'Liderazgo',
            difficulty: 'Situacional',
            text: 'Ves que un proceso en la empresa se hace de forma muy lenta y conoces una forma de automatizarlo. ¿Qué haces?',
            options: [
                'No digo nada, no es mi responsabilidad.',
                'Lo implemento por mi cuenta sin avisarle a nadie.',
                'Preparo una propuesta breve mostrando los beneficios de automatizarlo y se la presento a mi supervisor.',
                'Me quejo de lo lento que es el proceso con mis compañeros.'
            ],
            correctAnswer: 2,
            points: 10
        },
        {
            id: 16,
            category: 'Liderazgo',
            difficulty: 'Situacional',
            text: 'El líder de tu equipo se enferma y hay una entrega importante hoy. ¿Cómo actúas?',
            options: [
                'Espero a que regrese para entregar el proyecto.',
                'Asumo la responsabilidad de coordinar al equipo para asegurar que la entrega se haga a tiempo.',
                'Hago solo mi parte y me voy temprano.',
                'Le escribo al líder enfermo para que él lo resuelva desde su casa.'
            ],
            correctAnswer: 1,
            points: 10
        },
        {
            id: 17,
            category: 'Liderazgo',
            difficulty: 'Comportamiento',
            text: 'Para ti, ¿qué hace a un buen líder?',
            options: [
                'Alguien que da órdenes claras y exige resultados rápidos.',
                'Alguien que sabe más que todos los demás en el equipo.',
                'Alguien que guía, empodera al equipo, escucha y asume responsabilidades.',
                'Alguien que nunca se equivoca.'
            ],
            correctAnswer: 2,
            points: 10
        },
        {
            id: 18,
            category: 'Liderazgo',
            difficulty: 'Situacional',
            text: 'Entra un nuevo compañero al equipo que parece estar perdido con las herramientas. ¿Qué haces?',
            options: [
                'Asumo que alguien de recursos humanos le enseñará.',
                'Le ofrezco mi ayuda para darle un pequeño recorrido por las herramientas que usamos.',
                'Le digo que busque tutoriales en YouTube.',
                'Ignoro la situación, no tengo tiempo para enseñar a otros.'
            ],
            correctAnswer: 1,
            points: 10,
            condition: { minScore: 50 } 
        },

        // ═══════════════════════════════════
        // PREGUNTAS CONDICIONALES (PERFILES ALTOS)
        // ═══════════════════════════════════
        {
            id: 19,
            category: 'Resolución de Problemas',
            difficulty: 'Situacional',
            text: 'Te das cuenta de que tú y tu supervisor tienen opiniones profesionales totalmente opuestas sobre cómo abordar un proyecto. ¿Cómo lo manejas?',
            options: [
                'Hago lo que él dice sin opinar, él es el jefe.',
                'Presento mis argumentos con datos objetivos y respeto; si al final decide su opción, me comprometo al 100% con ella.',
                'Hago lo que yo creo correcto a sus espaldas.',
                'Discuto acaloradamente hasta que me dé la razón.'
            ],
            correctAnswer: 1,
            points: 15,
            condition: { minScore: 60 }
        },
        {
            id: 20,
            category: 'Motivación',
            difficulty: 'Visión',
            text: '¿Dónde te ves profesionalmente en 3 años?',
            options: [
                'Haciendo exactamente lo mismo que hoy.',
                'No he pensado en el futuro, vivo el día a día.',
                'Teniendo mi propia empresa y siendo competencia de ustedes.',
                'Asumiendo mayores retos y responsabilidades, aportando un valor significativo a la organización.'
            ],
            correctAnswer: 3,
            points: 15,
            condition: { minScore: 70 }
        }
    ],

    // ── Puntos totales posibles (sin condicionales) ──
    getBaseTotalPoints() {
        return this.questions
            .filter(q => !q.condition)
            .reduce((sum, q) => sum + q.points, 0);
    },

    // ── Puntos totales posibles (todas las preguntas) ──
    getTotalPoints() {
        return this.questions.reduce((sum, q) => sum + q.points, 0);
    },

    // ── Preguntas disponibles según puntaje actual ──
    getAvailableQuestions(currentScore) {
        return this.questions.filter(q => {
            if (!q.condition) return true;
            return currentScore >= q.condition.minScore;
        });
    },

    // ── Preguntas por categoría ──
    getByCategory(category) {
        return this.questions.filter(q => q.category === category);
    },

    // ── Lista de categorías únicas ──
    getCategories() {
        return [...new Set(this.questions.map(q => q.category))];
    },

    // ── Cantidad total de preguntas base (sin condicionales) ──
    getBaseCount() {
        return this.questions.filter(q => !q.condition).length;
    }
};
