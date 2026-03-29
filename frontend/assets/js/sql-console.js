/**
 * SQL Console Component
 * Initializes CodeMirror editors and handles query execution.
 */

const editors = new Map();

function initAllConsoles() {
    // Init on current slide and re-init on slide change
    Reveal.on('slidechanged', () => {
        requestAnimationFrame(() => {
            initConsolesOnCurrentSlide();
            refreshVisibleEditors();
        });
    });

    // Re-compensate when window resizes (reveal.js changes scale)
    Reveal.on('resize', () => {
        setTimeout(compensateEditorScale, 200);
    });

    requestAnimationFrame(initConsolesOnCurrentSlide);
}

/**
 * Compensate for reveal.js transform: scale() on CodeMirror containers.
 * reveal.js scales slides via CSS transform which breaks CodeMirror's
 * character width measurements and cursor positioning.
 * We apply an inverse CSS zoom to the editor wrapper so CodeMirror
 * sees true pixel sizes, then let the outer transform scale it back.
 */
function compensateEditorScale() {
    const slide = Reveal.getCurrentSlide();
    if (!slide) return;

    // Find the reveal.js scale transform on the .slides container
    const slidesEl = document.querySelector('.reveal .slides');
    if (!slidesEl) return;

    const transform = window.getComputedStyle(slidesEl).transform;
    let scale = 1;
    if (transform && transform !== 'none') {
        // transform matrix(a, b, c, d, tx, ty) — scale is 'a'
        const match = transform.match(/matrix\(([^,]+)/);
        if (match) scale = parseFloat(match[1]);
    }

    // Apply inverse zoom to all editor wrappers on current slide
    slide.querySelectorAll('.console-editor-wrap').forEach(wrap => {
        if (scale > 0 && scale !== 1) {
            wrap.style.zoom = (1 / scale);
        } else {
            wrap.style.zoom = '';
        }
    });

    // Refresh all editors after zoom change
    editors.forEach((cm) => cm.refresh());
}

function refreshVisibleEditors() {
    compensateEditorScale();
}

function initConsolesOnCurrentSlide() {
    const currentSlide = Reveal.getCurrentSlide();
    if (!currentSlide) return;

    currentSlide.querySelectorAll('[data-sql-console]').forEach(container => {
        const id = container.dataset.taskId;
        if (editors.has(id)) return; // already initialized

        const editorWrap = container.querySelector('.console-editor-wrap');
        if (!editorWrap || !window.CodeMirror) return;

        // Create CodeMirror editor
        const textarea = editorWrap.querySelector('textarea');
        const initialValue = textarea ? textarea.value : '-- Schreibe hier deine SQL-Abfrage\nSELECT ';

        if (textarea) textarea.style.display = 'none';

        const cm = CodeMirror(editorWrap, {
            value: initialValue,
            mode: 'text/x-mariadb',
            theme: 'monokai',
            lineNumbers: true,
            lineWrapping: true,
            autofocus: false,
            viewportMargin: Infinity,
            extraKeys: {
                'Ctrl-Enter': () => executeQuery(container, cm),
                'Shift-Enter': () => executeQuery(container, cm)
            }
        });

        editors.set(id, cm);

        // Compensate for reveal.js scale after layout settles
        setTimeout(() => compensateEditorScale(), 100);
        setTimeout(() => compensateEditorScale(), 500);

        // Execute button
        const execBtn = container.querySelector('.btn-execute');
        if (execBtn) {
            execBtn.addEventListener('click', () => executeQuery(container, cm));
        }

        // Solution button
        const solBtn = container.querySelector('.btn-solution');
        if (solBtn) {
            solBtn.addEventListener('click', () => checkSolution(container, cm));
        }
    });
}

function getResultDiv(container) {
    const target = container.dataset.resultTarget;
    if (target) {
        const slide = Reveal.getCurrentSlide();
        return (slide && slide.querySelector(target)) || container.querySelector('.console-result');
    }
    return container.querySelector('.console-result');
}

async function executeQuery(container, cm) {
    const sql = cm.getValue().trim();
    const resultDiv = getResultDiv(container);
    const solBtn = container.querySelector('.btn-solution');

    if (!sql) {
        resultDiv.innerHTML = '<p style="color:var(--color-warning)">Bitte gib ein SQL-Statement ein.</p>';
        return;
    }

    // Ensure result div is visible (may be initially hidden for external targets)
    resultDiv.style.display = '';
    resultDiv.innerHTML = '<div style="display:flex;align-items:center;gap:12px"><span class="spinner"></span> Abfrage wird ausgefuehrt...</div>';

    try {
        const resp = await fetch('/api/query', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ sql })
        });

        const data = await resp.json();

        if (!resp.ok) {
            resultDiv.innerHTML = `
                <div class="comparison-result incorrect">
                    <strong>${data.error || 'Fehler'}</strong><br>
                    ${escapeHtml(data.message)}
                </div>`;
            const hideTargetErr = container.dataset.hideOnResult;
            if (hideTargetErr) {
                const slide = Reveal.getCurrentSlide();
                if (slide) {
                    const modelEl = slide.querySelector(hideTargetErr);
                    if (modelEl) {
                        modelEl.style.display = 'none';
                        if (!resultDiv.querySelector('.btn-close-result')) {
                            const closeBtn = document.createElement('button');
                            closeBtn.className = 'btn-close-result';
                            closeBtn.textContent = '\u2715 Schliessen';
                            closeBtn.style.cssText = 'position:absolute;top:8px;right:8px;background:#EF4444;color:#fff;border:none;border-radius:4px;padding:4px 12px;cursor:pointer;font-size:16px;z-index:1;';
                            closeBtn.addEventListener('click', function() {
                                resultDiv.style.display = 'none';
                                resultDiv.innerHTML = '';
                                modelEl.style.display = '';
                            });
                            resultDiv.appendChild(closeBtn);
                        }
                    }
                }
            }
            return;
        }

        // Render result table
        let html = '<div class="result-table-wrap" style="overflow-x:auto">';
        html += '<table class="result-table"><thead><tr>';
        data.columns.forEach(col => {
            html += `<th>${escapeHtml(col)}</th>`;
        });
        html += '</tr></thead><tbody>';
        data.rows.forEach(row => {
            html += '<tr>';
            row.forEach(val => {
                html += `<td>${val === null ? '<em style="color:var(--color-text-light)">NULL</em>' : escapeHtml(String(val))}</td>`;
            });
            html += '</tr>';
        });
        html += '</tbody></table></div>';
        html += `<div class="result-info">
            <span><strong>${data.rowCount}</strong> Zeile${data.rowCount !== 1 ? 'n' : ''}</span>
            <span><strong>${data.columns.length}</strong> Spalte${data.columns.length !== 1 ? 'n' : ''}</span>
            <span><strong>${data.executionTime}</strong> ms</span>
        </div>`;

        resultDiv.innerHTML = html;

        // Toggle: hide model, show result with close button
        const hideTarget = container.dataset.hideOnResult;
        if (hideTarget) {
            const slide = Reveal.getCurrentSlide();
            if (slide) {
                const modelEl = slide.querySelector(hideTarget);
                if (modelEl) {
                    modelEl.style.display = 'none';
                    resultDiv.style.display = '';

                    // Add close button if not already present
                    if (!resultDiv.querySelector('.btn-close-result')) {
                        const closeBtn = document.createElement('button');
                        closeBtn.className = 'btn-close-result';
                        closeBtn.textContent = '\u2715 Ergebnis schliessen';
                        closeBtn.style.cssText = 'position:absolute;top:8px;right:8px;background:#EF4444;color:#fff;border:none;border-radius:4px;padding:4px 12px;cursor:pointer;font-size:16px;z-index:1;';
                        closeBtn.addEventListener('click', function() {
                            resultDiv.style.display = 'none';
                            resultDiv.innerHTML = '';
                            modelEl.style.display = '';
                        });
                        resultDiv.appendChild(closeBtn);
                    }
                }
            }
        }

        // Show solution button
        if (solBtn) solBtn.style.display = 'inline-flex';

        // Show prediction comparison if available
        showPredictionComparison(container, data);

    } catch (err) {
        resultDiv.innerHTML = `
            <div class="comparison-result incorrect">
                <strong>Verbindungsfehler</strong><br>
                ${escapeHtml(err.message)}
            </div>`;
    }
}

function showPredictionComparison(container, data) {
    const taskId = container.dataset.taskId;
    const target = container.dataset.resultTarget;
    const slide = Reveal.getCurrentSlide();
    const scope = (target && slide) ? slide : container;
    const predDiv = scope.querySelector('.console-prediction');
    if (!predDiv) return;

    const stored = sessionStorage.getItem(`prediction-${taskId}`);
    if (!stored) return;

    try {
        const pred = JSON.parse(stored);
        predDiv.innerHTML = `
            <div style="margin-top:16px;padding:20px;background:#FEF9C3;border-radius:var(--radius-sm);border:2px solid #FACC15">
                <strong style="font-size:28px">Deine Vorhersage im Vergleich:</strong>
                <div style="display:grid;grid-template-columns:1fr 1fr;gap:20px;margin-top:12px">
                    <div>
                        <div style="font-weight:600;color:var(--color-warning);font-size:28px">Vorhergesagt</div>
                        <div style="font-size:28px">Spalten: ${escapeHtml(pred.columns || '–')}</div>
                        <div style="font-size:28px">Zeilen: ${escapeHtml(pred.rows || '–')}</div>
                    </div>
                    <div>
                        <div style="font-weight:600;color:var(--color-primary);font-size:28px">Tatsaechlich</div>
                        <div style="font-size:28px">Spalten: ${data.columns.length} (${data.columns.join(', ')})</div>
                        <div style="font-size:28px">Zeilen: ${data.rowCount}</div>
                    </div>
                </div>
                ${pred.description ? `<div style="margin-top:12px;font-size:28px"><em>Deine Beschreibung: "${escapeHtml(pred.description)}"</em></div>` : ''}
            </div>`;
    } catch (e) {
        // ignore parse errors
    }
}

function escapeHtml(str) {
    const div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
}
