/**
 * Prediction Component
 * Handles "Predict before Execute" forms and stores predictions in sessionStorage.
 */

function initAllPredictions() {
    Reveal.on('slidechanged', () => {
        requestAnimationFrame(initPredictionsOnCurrentSlide);
    });
    requestAnimationFrame(initPredictionsOnCurrentSlide);
}

function initPredictionsOnCurrentSlide() {
    const currentSlide = Reveal.getCurrentSlide();
    if (!currentSlide) return;

    currentSlide.querySelectorAll('[data-prediction]').forEach(container => {
        const taskId = container.dataset.prediction;
        const form = container.querySelector('.prediction-form');
        const savedDiv = container.querySelector('.prediction-saved');
        const btn = container.querySelector('.btn-predict');

        if (!form || !btn) return;

        // Check if already saved
        const existing = sessionStorage.getItem(`prediction-${taskId}`);
        if (existing && savedDiv) {
            showSavedPrediction(savedDiv, JSON.parse(existing));
            form.style.opacity = '0.5';
            btn.textContent = 'Vorhersage aktualisieren';
        }

        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const columns = container.querySelector('[name="pred-columns"]');
            const rows = container.querySelector('[name="pred-rows"]');
            const desc = container.querySelector('[name="pred-description"]');

            const prediction = {
                columns: columns ? columns.value : '',
                rows: rows ? rows.value : '',
                description: desc ? desc.value : '',
                timestamp: new Date().toISOString()
            };

            sessionStorage.setItem(`prediction-${taskId}`, JSON.stringify(prediction));

            if (savedDiv) {
                showSavedPrediction(savedDiv, prediction);
            }

            btn.textContent = 'Vorhersage gespeichert!';
            btn.style.background = 'var(--color-success)';
            btn.style.color = 'white';
            setTimeout(() => {
                btn.textContent = 'Vorhersage aktualisieren';
                btn.style.background = '';
                btn.style.color = '';
            }, 2000);
        });
    });
}

function showSavedPrediction(div, pred) {
    div.innerHTML = `
        <strong>Gespeicherte Vorhersage:</strong><br>
        Spalten: ${pred.columns || '–'}<br>
        Zeilen: ${pred.rows || '–'}<br>
        ${pred.description ? `Beschreibung: "${pred.description}"` : ''}
    `;
    div.classList.add('visible');
}
