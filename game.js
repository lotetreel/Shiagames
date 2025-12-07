// Complete the Wisdom - Game Logic

// ========================================
// Game State
// ========================================
const gameState = {
    currentScreen: 'age',
    theme: 'kids', // 'kids' or 'teen'
    puzzles: [],
    currentPuzzleIndex: 0,
    score: 0,
    streak: 0,
    maxStreak: 0,
    correctCount: 0,
    totalQuestions: 10,
    selectedWord: null,
    isAnimating: false
};

// Load saved stats
const savedStats = JSON.parse(localStorage.getItem('wisdomGameStats') || '{}');
let totalStars = savedStats.totalStars || 0;
let bestStreak = savedStats.bestStreak || 0;
const savedTheme = localStorage.getItem('wisdomGameTheme') || null;

// ========================================
// DOM Elements
// ========================================
const screens = {
    age: document.getElementById('age-screen'),
    start: document.getElementById('start-screen'),
    game: document.getElementById('game-screen'),
    results: document.getElementById('results-screen')
};

const elements = {
    // Age selection
    kidsMode: document.getElementById('kids-mode'),
    teenMode: document.getElementById('teen-mode'),

    // Start screen
    totalStarsDisplay: document.getElementById('total-stars'),
    bestStreakDisplay: document.getElementById('best-streak'),
    categoryTags: document.getElementById('category-tags'),
    playBtn: document.getElementById('play-btn'),
    changeModeBtn: document.getElementById('change-mode-btn'),

    // Game screen
    homeBtn: document.getElementById('home-btn'),
    scoreDisplay: document.getElementById('score'),
    streakDisplay: document.getElementById('streak'),
    currentQuestion: document.getElementById('current-question'),
    totalQuestionsDisplay: document.getElementById('total-questions'),
    categoryBadge: document.getElementById('category-badge'),
    hadithCard: document.getElementById('hadith-card'),
    hadithText: document.getElementById('hadith-text'),
    hadithSpeaker: document.getElementById('hadith-speaker'),
    wordOptions: document.getElementById('word-options'),
    feedback: document.getElementById('feedback'),
    celebration: document.getElementById('celebration'),
    confettiContainer: document.getElementById('confetti-container'),

    // Results screen
    finalScore: document.getElementById('final-score'),
    correctCount: document.getElementById('correct-count'),
    maxStreakDisplay: document.getElementById('max-streak'),
    playAgainBtn: document.getElementById('play-again-btn'),
    homeFromResultsBtn: document.getElementById('home-from-results-btn'),

    // Parent View Modal
    parentViewBtn: document.getElementById('parent-view-btn'),
    parentModal: document.getElementById('parent-modal'),
    closeModalBtn: document.getElementById('close-modal-btn'),
    modalArabic: document.getElementById('modal-arabic'),
    modalEnglish: document.getElementById('modal-english'),
    modalSimplified: document.getElementById('modal-simplified')
};

// ========================================
// Theme Management
// ========================================
function setTheme(theme) {
    gameState.theme = theme;
    localStorage.setItem('wisdomGameTheme', theme);

    if (theme === 'teen') {
        document.body.classList.add('theme-teen');
        // Update UI text for teen mode
        document.querySelector('.logo-emoji').textContent = '📜';
        document.querySelector('.start-content h1').textContent = 'Complete the Wisdom';
        document.querySelector('.subtitle').textContent = 'Test your knowledge of the words of the Ahlul Bayt';
        document.querySelector('#play-btn span:first-child').textContent = 'Begin';
        document.querySelector('#play-btn .btn-icon').textContent = '→';
        document.querySelector('.results-title').textContent = 'Well Done!';
        document.querySelector('#play-again-btn span:first-child').textContent = 'Play Again';
        document.querySelector('#play-again-btn .btn-icon').textContent = '→';
    } else {
        document.body.classList.remove('theme-teen');
        // Update UI text for kids mode
        document.querySelector('.logo-emoji').textContent = '🧩';
        document.querySelector('.start-content h1').textContent = 'Complete the Wisdom';
        document.querySelector('.subtitle').textContent = 'Learn beautiful sayings by filling in the missing words!';
        document.querySelector('#play-btn span:first-child').textContent = 'Play Now!';
        document.querySelector('#play-btn .btn-icon').textContent = '🎮';
        document.querySelector('.results-title').textContent = 'Amazing Work! 🎉';
        document.querySelector('#play-again-btn span:first-child').textContent = 'Play Again!';
        document.querySelector('#play-again-btn .btn-icon').textContent = '🔄';
    }
}

function selectMode(mode) {
    setTheme(mode);
    updateStartScreen();
    showScreen('start');
}

// ========================================
// Screen Management
// ========================================
function showScreen(screenName) {
    Object.entries(screens).forEach(([name, screen]) => {
        screen.classList.toggle('active', name === screenName);
    });
    gameState.currentScreen = screenName;
}

// ========================================
// Initialization
// ========================================
function init() {
    // Check if theme was previously selected (read fresh from localStorage)
    const currentSavedTheme = localStorage.getItem('wisdomGameTheme');

    if (currentSavedTheme) {
        setTheme(currentSavedTheme);
        updateStartScreen();
        showScreen('start');
    } else {
        showScreen('age');
    }

    setupEventListeners();
    renderCategoryTags();
}

function updateStartScreen() {
    elements.totalStarsDisplay.textContent = totalStars;
    elements.bestStreakDisplay.textContent = bestStreak;
}

function renderCategoryTags() {
    elements.categoryTags.innerHTML = Object.values(HADITHS).map(cat => `
    <span class="category-tag">
      <span>${cat.emoji}</span>
      <span>${cat.name}</span>
    </span>
  `).join('');
}

function setupEventListeners() {
    // Age selection
    elements.kidsMode.addEventListener('click', () => selectMode('kids'));
    elements.teenMode.addEventListener('click', () => selectMode('teen'));

    // Start screen
    elements.playBtn.addEventListener('click', startGame);
    elements.changeModeBtn.addEventListener('click', () => showScreen('age'));

    // Game screen
    elements.homeBtn.addEventListener('click', () => showScreen('start'));

    // Results screen
    elements.playAgainBtn.addEventListener('click', startGame);
    elements.homeFromResultsBtn.addEventListener('click', () => {
        updateStartScreen();
        showScreen('start');
    });

    // Parent View Modal
    elements.parentViewBtn.addEventListener('click', openParentModal);
    elements.closeModalBtn.addEventListener('click', closeParentModal);
    elements.parentModal.addEventListener('click', (e) => {
        if (e.target === elements.parentModal) closeParentModal();
    });
}

// ========================================
// Game Logic
// ========================================
function startGame() {
    // Reset state
    gameState.score = 0;
    gameState.streak = 0;
    gameState.maxStreak = 0;
    gameState.correctCount = 0;
    gameState.currentPuzzleIndex = 0;
    gameState.selectedWord = null;
    gameState.isAnimating = false;

    // Generate puzzles
    const allHadiths = getAllHadiths(gameState.theme);
    gameState.puzzles = shuffleArray(allHadiths).slice(0, gameState.totalQuestions);

    // Update UI
    elements.scoreDisplay.textContent = '0';
    elements.streakDisplay.textContent = '0';
    elements.totalQuestionsDisplay.textContent = gameState.totalQuestions;

    showScreen('game');
    showPuzzle();
}

function showPuzzle() {
    const puzzle = gameState.puzzles[gameState.currentPuzzleIndex];
    if (!puzzle) {
        endGame();
        return;
    }

    // Update progress
    elements.currentQuestion.textContent = gameState.currentPuzzleIndex + 1;

    // Update category badge
    elements.categoryBadge.innerHTML = `
    <span class="category-emoji">${puzzle.emoji}</span>
    <span class="category-name">${puzzle.category}</span>
  `;
    elements.categoryBadge.style.background = puzzle.color + '40';

    // Create hadith text with blank
    const textWithBlank = puzzle.text.replace(
        puzzle.blankWord,
        `<span class="blank-word" id="blank-slot">?</span>`
    );
    elements.hadithText.innerHTML = `"${textWithBlank}"`;
    elements.hadithSpeaker.textContent = `— ${puzzle.speaker}`;

    // Create word options
    const shuffledOptions = shuffleArray([...puzzle.options]);
    elements.wordOptions.innerHTML = shuffledOptions.map(word => `
    <button class="word-btn" data-word="${word}">${word}</button>
  `).join('');

    // Add click listeners to word buttons
    document.querySelectorAll('.word-btn').forEach(btn => {
        btn.addEventListener('click', () => selectWord(btn));
    });

    // Reset feedback
    elements.feedback.classList.remove('show', 'correct', 'wrong');

    // Animate card
    elements.hadithCard.style.animation = 'none';
    elements.hadithCard.offsetHeight; // Trigger reflow
    elements.hadithCard.style.animation = 'cardAppear 0.5s ease-out';
}

function selectWord(btn) {
    if (gameState.isAnimating) return;

    const selectedWord = btn.dataset.word;
    const puzzle = gameState.puzzles[gameState.currentPuzzleIndex];
    const blankSlot = document.getElementById('blank-slot');

    // Fill the blank
    blankSlot.textContent = selectedWord;
    blankSlot.classList.add('filled');

    // Disable all buttons
    document.querySelectorAll('.word-btn').forEach(b => {
        b.disabled = true;
        if (b === btn) b.classList.add('selected');
    });

    gameState.isAnimating = true;

    // Check answer after short delay
    setTimeout(() => {
        checkAnswer(selectedWord, puzzle.blankWord, btn, blankSlot);
    }, 500);
}

function checkAnswer(selected, correct, btn, blankSlot) {
    const isCorrect = selected.toLowerCase() === correct.toLowerCase();

    if (isCorrect) {
        // Correct answer
        gameState.score += 10 + (gameState.streak * 2); // Bonus for streak
        gameState.streak++;
        gameState.correctCount++;
        if (gameState.streak > gameState.maxStreak) {
            gameState.maxStreak = gameState.streak;
        }

        btn.classList.add('correct');
        blankSlot.classList.add('correct');
        showFeedback('correct', '🎉 Correct! +' + (10 + ((gameState.streak - 1) * 2)));

        // Create celebration
        createConfetti();
        createStarBurst(btn);

    } else {
        // Wrong answer
        gameState.streak = 0;

        btn.classList.add('wrong');
        blankSlot.classList.add('wrong');
        showFeedback('wrong', `The answer was: ${correct}`);

        // Show correct answer
        document.querySelectorAll('.word-btn').forEach(b => {
            if (b.dataset.word.toLowerCase() === correct.toLowerCase()) {
                b.classList.add('correct');
            }
        });
    }

    // Update displays
    elements.scoreDisplay.textContent = gameState.score;
    elements.streakDisplay.textContent = gameState.streak;

    // Move to next puzzle after delay
    setTimeout(() => {
        gameState.currentPuzzleIndex++;
        gameState.isAnimating = false;
        showPuzzle();
    }, isCorrect ? 1500 : 2000);
}

function showFeedback(type, message) {
    const feedbackEl = elements.feedback;
    feedbackEl.className = `feedback ${type} show`;
    feedbackEl.querySelector('.feedback-icon').textContent = type === 'correct' ? '✅' : '❌';
    feedbackEl.querySelector('.feedback-text').textContent = message;

    setTimeout(() => {
        feedbackEl.classList.remove('show');
    }, type === 'correct' ? 1200 : 1800);
}

// ========================================
// Celebration Effects
// ========================================
function createConfetti() {
    const colors = gameState.theme === 'teen'
        ? ['#d4a853', '#1a365d', '#2c5282', '#38a169', '#e53e3e', '#f6ad55']
        : ['#FF6B9D', '#6B5BFF', '#00C9A7', '#FFB347', '#FF6B6B', '#FFD700'];
    const container = elements.confettiContainer;
    const count = gameState.theme === 'teen' ? 20 : 30;

    for (let i = 0; i < count; i++) {
        const confetti = document.createElement('div');
        confetti.className = 'confetti';
        confetti.style.left = Math.random() * 100 + '%';
        confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.animationDelay = Math.random() * 0.5 + 's';
        confetti.style.animationDuration = (2 + Math.random()) + 's';
        container.appendChild(confetti);

        // Remove after animation
        setTimeout(() => confetti.remove(), 3500);
    }
}

function createStarBurst(element) {
    const rect = element.getBoundingClientRect();
    const stars = gameState.theme === 'teen' ? ['✨', '🌟'] : ['⭐', '✨', '🌟'];
    const count = gameState.theme === 'teen' ? 3 : 5;

    for (let i = 0; i < count; i++) {
        const star = document.createElement('div');
        star.className = 'star-burst';
        star.textContent = stars[Math.floor(Math.random() * stars.length)];
        star.style.left = (rect.left + rect.width / 2 + (Math.random() - 0.5) * 60) + 'px';
        star.style.top = (rect.top + rect.height / 2 + (Math.random() - 0.5) * 60) + 'px';
        star.style.animationDelay = (i * 0.1) + 's';
        elements.celebration.appendChild(star);

        setTimeout(() => star.remove(), 1200);
    }
}

// ========================================
// End Game
// ========================================
function endGame() {
    // Update total stats
    totalStars += gameState.score;
    if (gameState.maxStreak > bestStreak) {
        bestStreak = gameState.maxStreak;
    }

    // Save to localStorage
    localStorage.setItem('wisdomGameStats', JSON.stringify({
        totalStars,
        bestStreak
    }));

    // Update results screen
    elements.finalScore.textContent = gameState.score;
    elements.correctCount.textContent = gameState.correctCount;
    elements.maxStreakDisplay.textContent = gameState.maxStreak;

    showScreen('results');

    // Celebration for good score
    if (gameState.correctCount >= gameState.totalQuestions * 0.7) {
        createConfetti();
    }
}

// ========================================
// Parent View Modal
// ========================================
function openParentModal() {
    const puzzle = gameState.puzzles[gameState.currentPuzzleIndex];
    if (!puzzle) return;

    elements.modalArabic.textContent = puzzle.arabic || 'Arabic text not available';
    elements.modalEnglish.textContent = puzzle.englishOriginal || puzzle.text;
    elements.modalSimplified.textContent = puzzle.text;

    elements.parentModal.classList.add('active');
}

function closeParentModal() {
    elements.parentModal.classList.remove('active');
}

// ========================================
// Start the game
// ========================================
document.addEventListener('DOMContentLoaded', init);

