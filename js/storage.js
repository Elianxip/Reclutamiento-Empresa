/* ============================================
   PIXEL NOVA SOLUTIONS — Storage Manager
   Persistencia con LocalStorage
   ============================================ */

const StorageManager = {
    PREFIX: 'pxn_',

    // ── Generar ID único (UUID v4) ──
    generateId() {
        if (typeof crypto !== 'undefined' && crypto.randomUUID) {
            return crypto.randomUUID();
        }
        // Fallback para navegadores sin crypto.randomUUID
        return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function(c) {
            const r = Math.random() * 16 | 0;
            const v = c === 'x' ? r : (r & 0x3 | 0x8);
            return v.toString(16);
        });
    },

    // ── Obtener clave con prefijo ──
    _key(name) {
        return this.PREFIX + name;
    },

    // ── Guardar dato en localStorage ──
    _set(key, data) {
        try {
            localStorage.setItem(this._key(key), JSON.stringify(data));
            return true;
        } catch (e) {
            console.warn('⚠️ Error guardando en localStorage:', e);
            return false;
        }
    },

    // ── Obtener dato de localStorage ──
    _get(key) {
        try {
            const data = localStorage.getItem(this._key(key));
            return data ? JSON.parse(data) : null;
        } catch (e) {
            console.warn('⚠️ Error leyendo localStorage:', e);
            return null;
        }
    },

    // ── Guardar resultado del test ──
    saveTestResult(result) {
        // Guardar en el historial de resultados
        const results = this.getAllResults();
        results.push(result);
        this._set('test_results', results);

        // Guardar como último resultado
        this._set('last_result', result);

        console.log('✅ Resultado guardado:', result.id);
        return result;
    },

    // ── Obtener último resultado ──
    getLastResult() {
        return this._get('last_result');
    },

    // ── Obtener todos los resultados ──
    getAllResults() {
        return this._get('test_results') || [];
    },

    // ── Verificar si ya completó el test ──
    hasCompletedTest() {
        return this.getLastResult() !== null;
    },

    // ── Guardar candidato (aplicación) ──
    saveCandidate(candidate) {
        const candidates = this.getCandidates();
        candidates.push(candidate);
        this._set('candidates', candidates);
        console.log('✅ Candidato guardado:', candidate.id);
        return candidate;
    },

    // ── Obtener todos los candidatos ──
    getCandidates() {
        return this._get('candidates') || [];
    },

    // ── Obtener candidato por ID ──
    getCandidate(id) {
        const candidates = this.getCandidates();
        return candidates.find(c => c.id === id) || null;
    },

    // ── Limpiar todos los datos ──
    clearAll() {
        const keys = ['test_results', 'last_result', 'candidates'];
        keys.forEach(key => {
            localStorage.removeItem(this._key(key));
        });
        console.log('🧹 Datos limpiados');
    }
};
