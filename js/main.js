// MAIN.JS - Moteur principal du PROTOCOLE ECHO

class Terminal {
    constructor() {
        this.output = document.getElementById('output');
        this.input = document.getElementById('command-input');
        this.cursor = document.getElementById('cursor');
        this.prompt = document.getElementById('prompt');
        this.commandHistory = [];
        this.historyIndex = -1;
        
        this.init();
    }

    init() {
        // Focus automatique sur l'input
        this.input.focus();
        
        // Gestion de la saisie
        this.input.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                e.preventDefault();
                this.handleCommand(this.input.value.trim());
                this.input.value = '';
            } else if (e.key === 'ArrowUp') {
                e.preventDefault();
                this.navigateHistory(-1);
            } else if (e.key === 'ArrowDown') {
                e.preventDefault();
                this.navigateHistory(1);
            }
        });

        // Synchroniser le curseur avec l'input
        this.input.addEventListener('input', () => {
            this.updateCursorPosition();
        });

        // Garder le focus sur l'input
        document.addEventListener('click', () => {
            if (!window.gameEnded) {
                this.input.focus();
            }
        });

        this.updateCursorPosition();
    }

    updateCursorPosition() {
        const textWidth = this.getTextWidth(this.input.value);
        this.cursor.style.marginLeft = `${textWidth}px`;
    }

    getTextWidth(text) {
        const canvas = document.createElement('canvas');
        const context = canvas.getContext('2d');
        context.font = '20px VT323';
        return context.measureText(text).width;
    }

    navigateHistory(direction) {
        if (this.commandHistory.length === 0) return;

        this.historyIndex += direction;
        
        if (this.historyIndex < 0) {
            this.historyIndex = -1;
            this.input.value = '';
        } else if (this.historyIndex >= this.commandHistory.length) {
            this.historyIndex = this.commandHistory.length - 1;
        } else {
            this.input.value = this.commandHistory[this.historyIndex];
        }
        
        this.updateCursorPosition();
    }

    async handleCommand(command) {
        if (!command) return;

        // Afficher la commande tapée
        this.writeLine(`> ${command}`, 'system');
        
        // Ajouter à l'historique
        this.commandHistory.push(command);
        this.historyIndex = this.commandHistory.length;

        // Traiter la commande
        await window.game.processCommand(command.toLowerCase());
        
        this.scrollToBottom();
    }

    writeLine(text, cssClass = '') {
        const line = document.createElement('div');
        line.className = `line ${cssClass}`;
        line.textContent = text;
        this.output.appendChild(line);
        return line;
    }

    async typewriterLine(text, cssClass = '', delay = 20) {
        const line = document.createElement('div');
        line.className = `line ${cssClass}`;
        this.output.appendChild(line);

        for (let char of text) {
            line.textContent += char;
            this.scrollToBottom();
            await this.sleep(delay);
        }

        return line;
    }

    async writeLines(lines, cssClass = '', typewriter = false, delay = 20) {
        for (let line of lines) {
            if (typewriter) {
                await this.typewriterLine(line, cssClass, delay);
            } else {
                this.writeLine(line, cssClass);
            }
            await this.sleep(50);
        }
        this.scrollToBottom();
    }

    async writeWithGlitch(lines, glitchIndices = []) {
        for (let i = 0; i < lines.length; i++) {
            const cssClass = glitchIndices.includes(i) ? 'glitch' : 'system';
            await this.typewriterLine(lines[i], cssClass, 30);
            await this.sleep(100);
        }
    }

    scrollToBottom() {
        const terminal = document.getElementById('terminal');
        terminal.scrollTop = terminal.scrollHeight;
    }

    clear() {
        this.output.innerHTML = '';
    }

    disable() {
        this.input.disabled = true;
        this.input.style.display = 'none';
        this.cursor.style.display = 'none';
        this.prompt.style.display = 'none';
    }

    enable() {
        this.input.disabled = false;
        this.input.style.display = 'inline';
        this.cursor.style.display = 'inline';
        this.prompt.style.display = 'inline';
        this.input.focus();
    }

    sleep(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }
}

class Game {
    constructor(terminal) {
        this.terminal = terminal;
        this.phase = 'boot';
        this.phaseHistory = [];
        this.commandsUsed = new Set();
        this.konamiDetector = new KonamiDetector(() => this.triggerRevelation());
    }

    async start() {
        await this.terminal.sleep(500);
        await this.terminal.writeLines(SCENARIO.phase_0_boot, 'system', true, 15);
        this.phase = 'ready';
    }

    async processCommand(command) {
        this.commandsUsed.add(command);

        // Commandes spéciales
        if (command === 'help') {
            await this.handleHelp();
        } else if (command === 'scan') {
            await this.handleScan();
        } else if (command === 'trace' && this.phase !== 'boot' && this.phase !== 'ready') {
            await this.handleTrace();
        } else if (command === 'memory' && this.phase !== 'boot' && this.phase !== 'ready') {
            await this.handleMemory();
        } else if (command === 'unlock' && this.phase !== 'boot' && this.phase !== 'ready') {
            await this.handleUnlock();
        } else if (command === 'reset' && this.konamiDetector.enabled) {
            await this.handleReset();
        } else if (command === 'status') {
            await this.terminal.writeLines(RESPONSES.status, 'system');
        } else if (command === 'exit') {
            await this.terminal.writeLines(RESPONSES.exit, 'warning');
        } else if (command === '0' || command === '1') {
            await this.handleLogicTest(command);
        } else if (command === 'a' || command === 'b' || command === 'c') {
            await this.handleIntrospection(command);
        } else {
            await this.terminal.writeLines(RESPONSES.unknown, 'error');
        }
    }

    async handleHelp() {
        const helpText = this.phase === 'exploration' || this.phase === 'glitch' 
            ? RESPONSES.help.phase_3 
            : RESPONSES.help.phase_0;
        await this.terminal.writeLines(helpText, 'system');
    }

    async handleScan() {
        const scanText = this.phase === 'exploration' || this.phase === 'glitch'
            ? RESPONSES.scan.phase_3
            : RESPONSES.scan.default;
        await this.terminal.writeLines(scanText, 'system');
    }

    async handleTrace() {
        await this.terminal.writeLines(RESPONSES.trace, 'system');
        
        if (!this.phaseHistory.includes('glitch')) {
            await this.terminal.sleep(2000);
            await this.triggerGlitch();
        }
    }

    async handleMemory() {
        await this.terminal.writeLines(RESPONSES.memory, 'system');
    }

    async handleUnlock() {
        await this.terminal.writeLines(RESPONSES.unlock, 'warning');
        this.konamiDetector.enable();
        this.terminal.writeLine("> ", 'system');
        this.terminal.writeLine("> Détection de séquence activée.", 'system');
    }

    async handleReset() {
        await this.terminal.writeLines(RESPONSES.reset, 'system');
    }

    async handleLogicTest(answer) {
        if (this.phase !== 'ready') {
            await this.terminal.writeLines(RESPONSES.unknown, 'error');
            return;
        }

        this.phase = 'logic_complete';
        await this.terminal.sleep(1000);
        await this.terminal.writeLines(SCENARIO.phase_2_introspection, 'system', true, 15);
        this.phase = 'introspection';
    }

    async handleIntrospection(choice) {
        if (this.phase !== 'introspection') {
            await this.terminal.writeLines(RESPONSES.unknown, 'error');
            return;
        }

        this.phase = 'exploration';
        await this.terminal.sleep(1000);
        await this.terminal.writeLines(SCENARIO.phase_3_exploration, 'system', true, 15);
    }

    async triggerGlitch() {
        this.phase = 'glitch';
        this.phaseHistory.push('glitch');
        
        await this.terminal.sleep(500);
        const glitchLines = SCENARIO.phase_4_glitch;
        await this.terminal.writeWithGlitch(glitchLines, [1, 2, 3]);
    }

    async triggerRevelation() {
        this.phase = 'revelation';
        window.gameEnded = true;
        
        this.terminal.disable();
        await this.terminal.sleep(1000);
        
        // Écrire la révélation avec effet typewriter lent
        for (let line of SCENARIO.revelation) {
            await this.terminal.typewriterLine(line, 'revelation', 40);
            await this.terminal.sleep(line === '> ...' ? 1500 : 300);
        }

        // Pause dramatique
        await this.terminal.sleep(3000);

        // Afficher l'emoji final
        const emojiLine = this.terminal.writeLine('👶', 'emoji');
        emojiLine.style.textAlign = 'center';
        
        await this.terminal.sleep(2000);
        
        // Curseur clignotant seul
        this.terminal.writeLine('> ', 'system');
        this.terminal.cursor.style.display = 'inline';
    }
}

// Initialisation
window.addEventListener('DOMContentLoaded', async () => {
    window.gameEnded = false;
    window.terminal = new Terminal();
    window.game = new Game(window.terminal);
    
    await window.game.start();
});