// KONAMI.JS - Détection de la séquence Konami

class KonamiDetector {
    constructor(callback) {
        this.sequence = [
            'ArrowUp', 'ArrowUp', 
            'ArrowDown', 'ArrowDown',
            'ArrowLeft', 'ArrowRight', 
            'ArrowLeft', 'ArrowRight',
            'KeyB', 'KeyA'
        ];
        this.userSequence = [];
        this.callback = callback;
        this.enabled = false;
        this.sequenceHints = {
            4: "↑ ↑ ↓ ↓",
            8: "↑ ↑ ↓ ↓ ← → ← →",
            9: "↑ ↑ ↓ ↓ ← → ← → B",
            10: "↑ ↑ ↓ ↓ ← → ← → B A"
        };
        
        this.init();
    }

    init() {
        document.addEventListener('keydown', (e) => {
            if (!this.enabled) return;
            
            // Ignorer si l'utilisateur tape dans l'input
            if (e.target.id === 'command-input') return;
            
            // Vérifier si la touche fait partie de la séquence
            const validKeys = [
                'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight',
                'KeyB', 'KeyA'
            ];
            
            if (validKeys.includes(e.code)) {
                e.preventDefault();
                this.addKey(e.code);
            }
        });
    }

    enable() {
        this.enabled = true;
        this.userSequence = [];
    }

    disable() {
        this.enabled = false;
        this.userSequence = [];
    }

    addKey(keyCode) {
        this.userSequence.push(keyCode);
        
        // Vérifier si la séquence est correcte jusqu'ici
        const isCorrect = this.userSequence.every((key, index) => {
            return key === this.sequence[index];
        });

        if (!isCorrect) {
            // Réinitialiser si erreur
            this.userSequence = [];
            this.showFeedback("Séquence incorrecte. Recommence.", 'error');
            return;
        }

        // Afficher progression
        const progress = this.userSequence.length;
        if (this.sequenceHints[progress]) {
            this.showFeedback(`Progression : ${this.sequenceHints[progress]}`, 'system');
        }

        // Vérifier si séquence complète
        if (this.userSequence.length === this.sequence.length) {
            this.disable();
            this.callback();
        }
    }

    showFeedback(message, type = 'system') {
        if (window.terminal) {
            window.terminal.writeLine(`> ${message}`, type);
        }
    }

    reset() {
        this.userSequence = [];
    }
}