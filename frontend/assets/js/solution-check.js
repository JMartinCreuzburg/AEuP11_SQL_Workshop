/**
 * Solution Check Component
 * Handles comparison of student results with model solutions.
 */

async function checkSolution(container, cm) {
    const taskId = container.dataset.taskId;
    const sql = cm.getValue().trim();
    const compDiv = container.querySelector('.console-comparison');

    if (!compDiv) return;

    compDiv.innerHTML = '<div style="display:flex;align-items:center;gap:12px"><span class="spinner"></span> Loesung wird geprueft...</div>';
    compDiv.style.display = 'block';

    try {
        const resp = await fetch('/api/solution/check', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ taskId, sql })
        });

        const data = await resp.json();

        if (!resp.ok) {
            compDiv.innerHTML = `
                <div class="comparison-result incorrect">
                    <strong>${data.error || 'Fehler'}</strong><br>
                    ${escapeHtml(data.message)}
                </div>`;
            return;
        }

        if (data.correct) {
            compDiv.innerHTML = `
                <div class="comparison-result correct">
                    <span style="font-size:36px">&#10003;</span>
                    <strong style="font-size:32px">Perfekt!</strong><br>
                    Deine Abfrage liefert das korrekte Ergebnis.
                    (${data.studentResult.rowCount} Zeilen, ${data.studentResult.columns.length} Spalten)
                </div>`;
        } else {
            let hintsHtml = '';
            if (data.hints && data.hints.length > 0) {
                hintsHtml = '<ul class="comparison-hints">';
                data.hints.forEach(h => {
                    hintsHtml += `<li>${escapeHtml(h)}</li>`;
                });
                hintsHtml += '</ul>';
            }

            compDiv.innerHTML = `
                <div class="comparison-result incorrect">
                    <strong style="font-size:32px">Noch nicht ganz richtig</strong>
                    ${hintsHtml}
                    <button class="spoiler-btn" onclick="toggleSpoiler(this)">
                        Musterloesung anzeigen
                    </button>
                    <div class="spoiler-content">
                        <pre><code>${escapeHtml(data.modelSql || '')}</code></pre>
                    </div>
                </div>`;
        }

    } catch (err) {
        compDiv.innerHTML = `
            <div class="comparison-result incorrect">
                <strong>Verbindungsfehler</strong><br>
                ${escapeHtml(err.message)}
            </div>`;
    }
}

function toggleSpoiler(btn) {
    const content = btn.nextElementSibling;
    if (content) {
        content.classList.toggle('visible');
        btn.textContent = content.classList.contains('visible')
            ? 'Musterloesung ausblenden'
            : 'Musterloesung anzeigen';
    }
}
