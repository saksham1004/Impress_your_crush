// Get all screen elements
const questionScreen = document.getElementById('question-screen');
const celebrationScreen = document.getElementById('celebration-screen');
const giftSelectionScreen = document.getElementById('gift-selection-screen');
const quizQuestion1Screen = document.getElementById('quiz-question1-screen');
const quizQuestion2Screen = document.getElementById('quiz-question2-screen');
const quizQuestion3Screen = document.getElementById('quiz-question3-screen');
const letterPage1Screen = document.getElementById('letter-page1-screen');
const letterPage2Screen = document.getElementById('letter-page2-screen');
const gift3Screen = document.getElementById('gift3-screen');
const thankyouScreen = document.getElementById('thankyou-screen');

// Get button elements
const yesBtn = document.getElementById('yes-btn');
const noBtn = document.getElementById('no-btn');
const surpriseBtn = document.getElementById('surprise-btn');
const gift1Btn = document.getElementById('gift1-btn');
const gift2Btn = document.getElementById('gift2-btn');
const gift3Btn = document.getElementById('gift3-btn');
const quiz1Next = document.getElementById('quiz1-next');
const quiz2Next = document.getElementById('quiz2-next');
const quiz3Continue = document.getElementById('quiz3-continue');
const turnPageBtn = document.getElementById('turn-page-btn');
const letterContinue = document.getElementById('letter-continue');
const gift3Continue = document.getElementById('gift3-continue');

// Get video elements
const celebrationGif = document.getElementById('celebration-gif');

// Track NO button repositioned state
let isNoButtonRepositioned = false;

// Function to reposition No button
function repositionNoButton() {
    if (!isNoButtonRepositioned) {
        const viewportWidth = window.innerWidth;
        const viewportHeight = window.innerHeight;

        const positions = [
            { left: 50, top: 50 },
            { left: viewportWidth - 150, top: 50 },
            { left: 50, top: viewportHeight - 100 },
            { left: viewportWidth - 150, top: viewportHeight - 100 }
        ];

        const randomPos = positions[Math.floor(Math.random() * positions.length)];

        noBtn.classList.add('repositioned');
        noBtn.style.left = randomPos.left + 'px';
        noBtn.style.top = randomPos.top + 'px';
        noBtn.style.transform = 'scale(0.85)';

        isNoButtonRepositioned = true;
    }
}

function resetNoButton() {
    if (isNoButtonRepositioned) {
        noBtn.classList.remove('repositioned');
        noBtn.style.left = '';
        noBtn.style.top = '';
        noBtn.style.transform = '';
        isNoButtonRepositioned = false;
    }
}

// Event listeners for NO button
if (noBtn) {
    noBtn.addEventListener('mouseenter', repositionNoButton);

    noBtn.addEventListener('click', () => {
        noBtn.style.opacity = '0';
        noBtn.style.pointerEvents = 'none';

        if (yesBtn) {
            yesBtn.style.transform = 'scale(1.3)';
            yesBtn.textContent = 'Yes! 💜✨';
            yesBtn.style.animation = 'mega-pulse 1s ease-in-out infinite';
        }
    });
}

// YES button - Go to Celebration
if (yesBtn) {
    yesBtn.addEventListener('click', () => {
        questionScreen.classList.remove('active');

        setTimeout(() => {
            celebrationScreen.classList.add('active');
            if (celebrationGif) celebrationGif.play();
            createFireworks();
            createFloatingHearts();
            createParticleExplosion();
        }, 400);
    });
}

// SURPRISE button - Go to Gift Selection
if (surpriseBtn) {
    surpriseBtn.addEventListener('click', () => {
        celebrationScreen.classList.remove('active');

        setTimeout(() => {
            giftSelectionScreen.classList.add('active');
            createSparkles();
        }, 400);
    });
}

// Gift 1 - Go to Quiz
if (gift1Btn) {
    gift1Btn.addEventListener('click', () => {
        giftSelectionScreen.classList.remove('active');

        setTimeout(() => {
            quizQuestion1Screen.classList.add('active');
            const video = quizQuestion1Screen.querySelector('.quiz-gif');
            if (video) video.play();
        }, 400);
    });
}

// Gift 2 - Go to Letter
if (gift2Btn) {
    gift2Btn.addEventListener('click', () => {
        giftSelectionScreen.classList.remove('active');

        setTimeout(() => {
            letterPage1Screen.classList.add('active');
            createSparkles();
        }, 400);
    });
}

// Gift 3 - Go to Custom GIF
if (gift3Btn) {
    gift3Btn.addEventListener('click', () => {
        giftSelectionScreen.classList.remove('active');

        setTimeout(() => {
            gift3Screen.classList.add('active');
            createFloatingHearts();
        }, 400);
    });
}

// Quiz option selection handler
function setupQuizOptions(screenElement, nextButton) {
    const options = screenElement.querySelectorAll('.quiz-option');

    options.forEach(option => {
        option.addEventListener('click', () => {
            // Remove selected class from all options
            options.forEach(opt => opt.classList.remove('selected'));
            // Add selected class to clicked option
            option.classList.add('selected');
            // Show next button
            nextButton.style.display = 'inline-block';
        });
    });
}

// Setup quiz options for each question
setupQuizOptions(quizQuestion1Screen, quiz1Next);
setupQuizOptions(quizQuestion2Screen, quiz2Next);
setupQuizOptions(quizQuestion3Screen, quiz3Continue);

// Back button functionality (only at the END of each gift)
const quiz3Back = document.getElementById('quiz3-back');
const letterBack = document.getElementById('letter-back');
const gift3Back = document.getElementById('gift3-back');

function goBackToGifts() {
    // Hide all screens
    document.querySelectorAll('.screen').forEach(screen => {
        screen.classList.remove('active');
    });

    // Show gift selection
    setTimeout(() => {
        giftSelectionScreen.classList.add('active');
        createSparkles();
    }, 200);
}

if (quiz3Back) quiz3Back.addEventListener('click', goBackToGifts);
if (letterBack) letterBack.addEventListener('click', goBackToGifts);
if (gift3Back) gift3Back.addEventListener('click', goBackToGifts);

// Quiz navigation
if (quiz1Next) {
    quiz1Next.addEventListener('click', () => {
        quizQuestion1Screen.classList.remove('active');

        setTimeout(() => {
            quizQuestion2Screen.classList.add('active');
            const video = quizQuestion2Screen.querySelector('.quiz-gif');
            if (video) video.play();
        }, 400);
    });
}

if (quiz2Next) {
    quiz2Next.addEventListener('click', () => {
        quizQuestion2Screen.classList.remove('active');

        setTimeout(() => {
            quizQuestion3Screen.classList.add('active');
            const video = quizQuestion3Screen.querySelector('.quiz-gif');
            if (video) video.play();
        }, 400);
    });
}

if (quiz3Continue) {
    quiz3Continue.addEventListener('click', () => {
        quizQuestion3Screen.classList.remove('active');

        setTimeout(() => {
            thankyouScreen.classList.add('active');
            createFloatingHearts();
            createSparkles();
        }, 400);
    });
}

// Letter navigation
if (turnPageBtn) {
    turnPageBtn.addEventListener('click', () => {
        letterPage1Screen.style.transform = 'rotateY(-90deg)';

        setTimeout(() => {
            letterPage1Screen.classList.remove('active');
            letterPage1Screen.style.transform = '';
            letterPage2Screen.classList.add('active');
            letterPage2Screen.style.animation = 'page-turn-in 0.8s ease';
        }, 400);
    });
}

if (letterContinue) {
    letterContinue.addEventListener('click', () => {
        letterPage2Screen.classList.remove('active');

        setTimeout(() => {
            thankyouScreen.classList.add('active');
            createFloatingHearts();
            createSparkles();
        }, 400);
    });
}

// Gift 3 continue
if (gift3Continue) {
    gift3Continue.addEventListener('click', () => {
        gift3Screen.classList.remove('active');

        setTimeout(() => {
            thankyouScreen.classList.add('active');
            createFloatingHearts();
            createSparkles();
        }, 400);
    });
}

// Animation functions
function createFireworks() {
    const colors = ['#667eea', '#764ba2', '#f093fb', '#f5576c', '#48dbfb', '#feca57'];
    const fireworksCount = 8;

    for (let i = 0; i < fireworksCount; i++) {
        setTimeout(() => {
            const centerX = Math.random() * window.innerWidth;
            const centerY = Math.random() * window.innerHeight * 0.6;

            for (let j = 0; j < 30; j++) {
                const particle = document.createElement('div');
                const angle = (Math.PI * 2 * j) / 30;
                const velocity = 100 + Math.random() * 100;

                particle.style.position = 'fixed';
                particle.style.left = centerX + 'px';
                particle.style.top = centerY + 'px';
                particle.style.width = '8px';
                particle.style.height = '8px';
                particle.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
                particle.style.borderRadius = '50%';
                particle.style.pointerEvents = 'none';
                particle.style.zIndex = '1000';
                particle.style.boxShadow = '0 0 10px currentColor';

                const tx = Math.cos(angle) * velocity;
                const ty = Math.sin(angle) * velocity;

                particle.style.animation = `firework-particle ${1.5 + Math.random()}s ease-out forwards`;
                particle.style.setProperty('--tx', tx + 'px');
                particle.style.setProperty('--ty', ty + 'px');

                document.body.appendChild(particle);

                setTimeout(() => particle.remove(), 2500);
            }
        }, i * 300);
    }
}

function createParticleExplosion() {
    const particles = ['✨', '⭐', '💫', '🌟', '💖', '💜', '💙'];
    const particleCount = 40;

    for (let i = 0; i < particleCount; i++) {
        setTimeout(() => {
            const particle = document.createElement('div');
            particle.textContent = particles[Math.floor(Math.random() * particles.length)];
            particle.style.position = 'fixed';
            particle.style.left = '50%';
            particle.style.top = '50%';
            particle.style.fontSize = (20 + Math.random() * 30) + 'px';
            particle.style.pointerEvents = 'none';
            particle.style.zIndex = '1000';

            const angle = (Math.PI * 2 * i) / particleCount;
            const distance = 200 + Math.random() * 300;
            const tx = Math.cos(angle) * distance;
            const ty = Math.sin(angle) * distance;

            particle.style.animation = `particle-burst ${2 + Math.random()}s ease-out forwards`;
            particle.style.setProperty('--tx', tx + 'px');
            particle.style.setProperty('--ty', ty + 'px');

            document.body.appendChild(particle);

            setTimeout(() => particle.remove(), 3000);
        }, i * 20);
    }
}

function createFloatingHearts() {
    const hearts = ['💕', '💖', '💗', '💓', '💝', '💜', '💙', '🤍'];
    const heartCount = 30;

    for (let i = 0; i < heartCount; i++) {
        setTimeout(() => {
            const heart = document.createElement('div');
            heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
            heart.style.position = 'fixed';
            heart.style.left = Math.random() * 100 + '%';
            heart.style.bottom = '-50px';
            heart.style.fontSize = (25 + Math.random() * 40) + 'px';
            heart.style.pointerEvents = 'none';
            heart.style.zIndex = '1000';
            heart.style.animation = `heart-rise ${4 + Math.random() * 3}s ease-out forwards`;
            heart.style.filter = 'drop-shadow(0 0 10px rgba(255, 255, 255, 0.8))';

            document.body.appendChild(heart);

            setTimeout(() => heart.remove(), 7000);
        }, i * 80);
    }
}

function createSparkles() {
    const sparkleCount = 50;

    for (let i = 0; i < sparkleCount; i++) {
        setTimeout(() => {
            const sparkle = document.createElement('div');
            sparkle.textContent = '✨';
            sparkle.style.position = 'fixed';
            sparkle.style.left = Math.random() * 100 + '%';
            sparkle.style.top = Math.random() * 100 + '%';
            sparkle.style.fontSize = (15 + Math.random() * 25) + 'px';
            sparkle.style.pointerEvents = 'none';
            sparkle.style.zIndex = '1000';
            sparkle.style.animation = `sparkle-twinkle ${1 + Math.random() * 2}s ease-in-out forwards`;

            document.body.appendChild(sparkle);

            setTimeout(() => sparkle.remove(), 3000);
        }, i * 30);
    }
}

// Add dynamic keyframe animations
const style = document.createElement('style');
style.textContent = `
    @keyframes firework-particle {
        0% {
            transform: translate(0, 0) scale(1);
            opacity: 1;
        }
        100% {
            transform: translate(var(--tx), var(--ty)) scale(0);
            opacity: 0;
        }
    }
    
    @keyframes particle-burst {
        0% {
            transform: translate(-50%, -50%) translate(0, 0) scale(1) rotate(0deg);
            opacity: 1;
        }
        100% {
            transform: translate(-50%, -50%) translate(var(--tx), var(--ty)) scale(0.5) rotate(720deg);
            opacity: 0;
        }
    }
    
    @keyframes heart-rise {
        0% {
            transform: translateY(0) scale(0) rotate(0deg);
            opacity: 0;
        }
        20% {
            opacity: 1;
        }
        100% {
            transform: translateY(-120vh) scale(1.5) rotate(360deg);
            opacity: 0;
        }
    }
    
    @keyframes sparkle-twinkle {
        0%, 100% {
            transform: scale(0) rotate(0deg);
            opacity: 0;
        }
        50% {
            transform: scale(1.5) rotate(180deg);
            opacity: 1;
        }
    }
    
    @keyframes no-wiggle {
        0%, 100% { transform: rotate(0deg) scale(0.85); }
        25% { transform: rotate(-10deg) scale(0.8); }
        75% { transform: rotate(10deg) scale(0.9); }
    }
    
    @keyframes mega-pulse {
        0%, 100% { transform: scale(1.3); }
        50% { transform: scale(1.4); box-shadow: 0 0 50px rgba(102, 126, 234, 0.8); }
    }
    
    @keyframes page-turn-in {
        0% {
            transform: rotateY(90deg);
            opacity: 0;
        }
        100% {
            transform: rotateY(0);
            opacity: 1;
        }
    }
`;
document.head.appendChild(style);
