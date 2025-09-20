const filledGlassCup = document.getElementById('filled-glass-cup');
const glassCup = document.getElementById('glass-cup');
const welcomeText = document.getElementById('welcome');
const glassContainer = document.getElementById('glass-container');

function fillUpToRight() {
    const scrollToTop = window.scrollY || document.documentElement.scrollTop;
    const documentHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = Math.min(scrollToTop / documentHeight, 1);

    const percentage = 100 - (progress * 100);
    filledGlassCup.style.clipPath = `inset(${percentage}% 0 0 0)`;
    glassContainer.style.transform = `translate(-${percentage}%, -50%)`;
    filledGlassCup.style.opacity = progress + 2;
    glassCup.style.opacity = progress;
    
    if (progress > 0.3) {
        welcomeText.style.opacity = Math.min((progress - 0.3) / 0.7, 1);
    } else {
        welcomeText.style.opacity = 0;
    }
}

window.addEventListener('scroll', fillUpToRight);
fillUpToRight();