// ==========================================
// SpellQuest Engine
// ==========================================

// --- 1. Audio Engine (Web Audio API) ---
const AudioEngine = (function () {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    let ctx = null;

    function init() {
        if (!ctx) {
            ctx = new AudioContext();
        }
        if (ctx.state === 'suspended') {
            ctx.resume();
        }
    }

    function playTone(frequency, type, duration, vol) {
        if (!ctx) return;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.type = type;
        osc.frequency.setValueAtTime(frequency, ctx.currentTime);

        gain.gain.setValueAtTime(vol, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + duration);

        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.start();
        osc.stop(ctx.currentTime + duration);
    }

    return {
        init,
        // 随机按键音 (机械键盘咔哒声拟真)
        type: () => {
            const freq = 300 + Math.random() * 200;
            playTone(freq, 'triangle', 0.1, 0.2);
        },
        // 正确音 (硬币/升级音)
        correct: () => {
            playTone(600, 'sine', 0.1, 0.3);
            setTimeout(() => playTone(800, 'sine', 0.2, 0.3), 50);
        },
        // 错误音 (低沉蜂鸣)
        wrong: () => playTone(150, 'sawtooth', 0.3, 0.4),
        // 连击音阶上升
        combo: (combos) => {
            const baseFreq = 400;
            const freq = baseFreq + (combos * 50);
            playTone(Math.min(freq, 1200), 'sine', 0.15, 0.3);
        },
        // 游戏结束
        gameOver: () => {
            playTone(400, 'square', 0.2, 0.3);
            setTimeout(() => playTone(300, 'square', 0.4, 0.3), 200);
        }
    };
})();

// --- 2. Visual Effects (Canvas Starfield & Particles) ---
const Visuals = (function () {
    const sfCanvas = document.getElementById('starfield');
    const ptCanvas = document.getElementById('particles-canvas');
    let sfCtx, ptCtx;
    let width, height;
    let stars = [];
    let particles = [];
    let animationId;

    function resize() {
        width = window.innerWidth;
        height = window.innerHeight;
        sfCanvas.width = width;
        sfCanvas.height = height;
        ptCanvas.width = width;
        ptCanvas.height = height;
    }

    function initStars() {
        stars = [];
        for (let i = 0; i < 150; i++) {
            stars.push({
                x: Math.random() * width,
                y: Math.random() * height,
                r: Math.random() * 1.5,
                speed: Math.random() * 0.5 + 0.1,
                alpha: Math.random()
            });
        }
    }

    function createExplosion(x, y, color) {
        for (let i = 0; i < 20; i++) {
            const angle = Math.random() * Math.PI * 2;
            const velocity = Math.random() * 5 + 2;
            particles.push({
                x: x,
                y: y,
                vx: Math.cos(angle) * velocity,
                vy: Math.sin(angle) * velocity,
                life: 1,
                decay: Math.random() * 0.05 + 0.02,
                size: Math.random() * 4 + 2,
                color: color
            });
        }
    }

    function loop() {
        // 星空背景
        sfCtx.fillStyle = '#0a0b10';
        sfCtx.fillRect(0, 0, width, height);

        stars.forEach(s => {
            s.y += s.speed;
            if (s.y > height) {
                s.y = 0;
                s.x = Math.random() * width;
            }
            sfCtx.beginPath();
            sfCtx.fillStyle = `rgba(255, 255, 255, ${s.alpha})`;
            sfCtx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
            sfCtx.fill();
        });

        // 粒子效果
        ptCtx.clearRect(0, 0, width, height);
        for (let i = particles.length - 1; i >= 0; i--) {
            let p = particles[i];
            p.x += p.vx;
            p.y += p.vy;
            p.life -= p.decay;
            p.size *= 0.95;

            if (p.life <= 0) {
                particles.splice(i, 1);
            } else {
                ptCtx.beginPath();
                ptCtx.fillStyle = `rgba(${p.color}, ${p.life})`;
                ptCtx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
                ptCtx.fill();
            }
        }

        animationId = requestAnimationFrame(loop);
    }

    function init() {
        sfCtx = sfCanvas.getContext('2d');
        ptCtx = ptCanvas.getContext('2d');
        window.addEventListener('resize', resize);
        resize();
        initStars();
        loop();
    }

    return { init, createExplosion };
})();


// --- 3. Game Logic Controller ---
const Game = (function () {
    // State
    let currentWords = [];
    let currentWordObj = null;
    let wordQueue = [];
    let mode = 'spell'; // spell | speed | memory
    let score = 0;
    let combos = 0;
    let maxCombos = 0;
    let correctCount = 0;
    let timeLeft = 60;
    let timerInterval = null;
    let memoryTimeout = null;

    // DOM Elements
    const screens = {
        home: document.getElementById('screen-home'),
        game: document.getElementById('screen-game'),
        result: document.getElementById('screen-result')
    };

    const els = {
        hints: {
            cn: document.getElementById('cn-hint'),
            en: document.getElementById('en-target'),
            phonetic: document.getElementById('phonetic-hint')
        },
        input: document.getElementById('word-input'),
        stats: {
            score: document.getElementById('stat-score').querySelector('.value'),
            comboBadge: document.getElementById('stat-combo'),
            comboVal: document.getElementById('stat-combo').querySelector('.value'),
            timeBadge: document.getElementById('stat-time'),
            timeVal: document.getElementById('stat-time').querySelector('.value')
        },
        resultScore: document.getElementById('final-score-val'),
        resultCombo: document.getElementById('final-max-combo'),
        resultCorrect: document.getElementById('final-correct-words')
    };

    // Utils
    function showScreen(screenId) {
        Object.values(screens).forEach(s => s.classList.remove('active'));
        screens[screenId].classList.add('active');
    }

    function shuffle(array) {
        let currentIndex = array.length, randomIndex;
        while (currentIndex != 0) {
            randomIndex = Math.floor(Math.random() * currentIndex);
            currentIndex--;
            [array[currentIndex], array[randomIndex]] = [array[randomIndex], array[currentIndex]];
        }
        return array;
    }

    function updateInputColor() {
        const val = els.input.value.toLowerCase().trim();
        const target = currentWordObj.en;

        // Check partial match
        if (val.length === 0) {
            els.input.style.color = '#fff';
            return;
        }

        if (target.startsWith(val)) {
            els.input.style.color = 'var(--color-primary)';
        } else {
            els.input.style.color = 'var(--color-error)';
        }
    }

    // Core Mechanics
    function start(selectedGrade, selectedMode) {
        AudioEngine.init();

        mode = selectedMode;
        currentWords = selectedGrade === 'primary' ? PRIMARY_WORDS : MIDDLE_WORDS;
        wordQueue = shuffle([...currentWords]);

        score = 0;
        combos = 0;
        maxCombos = 0;
        correctCount = 0;
        timeLeft = 60;

        updateStatsDOM();

        // UI prep based on mode
        els.stats.comboBadge.classList.toggle('hidden', mode === 'spell');
        els.stats.timeBadge.classList.toggle('hidden', mode !== 'speed');
        els.hints.en.classList.remove('text-hidden');

        showScreen('game');
        els.input.value = '';
        els.input.focus();

        if (mode === 'speed') {
            startTimer();
        }

        nextWord();
    }

    function startTimer() {
        clearInterval(timerInterval);
        els.stats.timeVal.innerText = timeLeft + 's';
        timerInterval = setInterval(() => {
            timeLeft--;
            els.stats.timeVal.innerText = timeLeft + 's';
            if (timeLeft <= 0) {
                endGame();
            }
        }, 1000);
    }

    function nextWord() {
        if (wordQueue.length === 0) {
            if (mode === 'spell' || mode === 'memory') {
                endGame(); // 练习完一整轮
                return;
            }
            wordQueue = shuffle([...currentWords]); // speed 模式无限循环
        }

        currentWordObj = wordQueue.pop();

        els.hints.cn.innerText = currentWordObj.cn;
        els.hints.phonetic.innerText = currentWordObj.phonetic;
        els.hints.en.innerText = mode === 'spell' ? currentWordObj.en : currentWordObj.en.replace(/./g, '_ ');

        els.input.value = '';
        els.input.style.color = '#fff';

        clearTimeout(memoryTimeout);
        els.hints.en.classList.remove('text-hidden');

        if (mode === 'memory') {
            // 记忆模式：展示完整单词3秒后隐藏为下划线
            els.hints.en.innerText = currentWordObj.en;
            els.input.disabled = true;
            els.input.placeholder = "请记忆...";

            memoryTimeout = setTimeout(() => {
                els.hints.en.innerText = currentWordObj.en.replace(/./g, '_ ');
                els.input.disabled = false;
                els.input.placeholder = "输入英文拼写...";
                els.input.focus();
            }, 3000); // 3 seconds to remember
        } else {
            els.input.disabled = false;
            els.input.placeholder = "输入英文拼写...";
            setTimeout(() => els.input.focus(), 50);
        }
    }

    function handleInput(e) {
        const val = els.input.value.toLowerCase().trim();
        if (val.length === 0) return;

        // Hit enter check (or real-time check)
        if (e.key === 'Enter' || val === currentWordObj.en) {
            if (val === currentWordObj.en) {
                handleSuccess();
            } else {
                handleError();
            }
        } else {
            AudioEngine.type();
            updateInputColor();
        }
    }

    function handleSuccess() {
        AudioEngine.correct();
        correctCount++;
        combos++;
        if (combos > maxCombos) maxCombos = combos;

        const basePoints = 10;
        const comboBonus = mode !== 'spell' ? Math.floor(combos / 5) * 5 : 0;
        score += basePoints + comboBonus;

        if (comboBonus > 0) {
            AudioEngine.combo(combos);
            els.stats.comboVal.innerText = 'x' + combos;
            els.stats.comboVal.classList.remove('anim-combo');
            void els.stats.comboVal.offsetWidth; // trigger reflow
            els.stats.comboVal.classList.add('anim-combo');
        }

        updateStatsDOM();

        // DOM Effects
        els.input.classList.remove('anim-pulse-green');
        void els.input.offsetWidth;
        els.input.classList.add('anim-pulse-green');

        const rect = els.input.getBoundingClientRect();
        Visuals.createExplosion(
            rect.left + rect.width / 2,
            rect.top + rect.height / 2,
            '0, 255, 102' // green
        );

        setTimeout(nextWord, 300);
    }

    function handleError() {
        AudioEngine.wrong();
        combos = 0;
        els.stats.comboVal.innerText = 'x0';

        // Visual error
        els.input.classList.remove('anim-shake', 'anim-flash-red');
        void els.input.offsetWidth;
        els.input.classList.add('anim-shake', 'anim-flash-red');

        const rect = els.input.getBoundingClientRect();
        Visuals.createExplosion(
            rect.left + rect.width / 2,
            rect.top + rect.height / 2,
            '255, 51, 102' // red
        );

        els.input.value = ''; // clear for retry
        updateInputColor();
    }

    function updateStatsDOM() {
        els.stats.score.innerText = score;
        els.stats.comboVal.innerText = 'x' + combos;
    }

    function endGame() {
        clearInterval(timerInterval);
        clearTimeout(memoryTimeout);
        AudioEngine.gameOver();

        els.resultScore.innerText = score;
        els.resultCombo.innerText = maxCombos;
        els.resultCorrect.innerText = correctCount;

        showScreen('result');
    }

    // Events binding
    function bindEvents() {
        // Mode selection
        document.querySelectorAll('.mode-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const grade = document.querySelector('input[name="grade"]:checked').value;
                const mode = btn.dataset.mode;
                start(grade, mode);
            });
        });

        // Input handling
        els.input.addEventListener('keyup', handleInput);
        // Prevent mobile keyboard from sending form
        els.input.parentElement.addEventListener('submit', e => e.preventDefault());

        // Quit/Retry
        document.getElementById('btn-quit').addEventListener('click', () => {
            clearInterval(timerInterval);
            showScreen('home');
        });

        document.getElementById('btn-home').addEventListener('click', () => {
            showScreen('home');
        });

        document.getElementById('btn-retry').addEventListener('click', () => {
            const grade = document.querySelector('input[name="grade"]:checked').value;
            start(grade, mode);
        });

        // Auto-focus on touch outside input
        document.getElementById('screen-game').addEventListener('click', (e) => {
            if (e.target !== els.input && e.target.tagName !== 'BUTTON') {
                els.input.focus();
            }
        });
    }

    return { init: bindEvents };
})();

// --- Bootstrap ---
window.onload = () => {
    Visuals.init();
    Game.init();
};
