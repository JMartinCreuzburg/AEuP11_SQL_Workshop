/**
 * Progress Bar Component
 * Shows a custom progress indicator at the bottom of the screen.
 */

function initProgress() {
    const bar = document.getElementById('progressBar');
    if (!bar) return;

    // Create fill element
    const fill = document.createElement('div');
    fill.className = 'custom-progress-fill';
    fill.style.width = '0%';
    bar.appendChild(fill);

    function updateProgress() {
        const totalSlides = Reveal.getTotalSlides();
        const currentIndex = Reveal.getSlidePastCount();
        const percentage = totalSlides > 1 ? (currentIndex / (totalSlides - 1)) * 100 : 0;
        fill.style.width = Math.min(percentage, 100) + '%';
    }

    Reveal.on('slidechanged', updateProgress);
    Reveal.on('ready', updateProgress);
    updateProgress();
}
