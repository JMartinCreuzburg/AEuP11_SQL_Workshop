/**
 * Highlight Link Component
 * Bidirectional hover highlighting between mock frontend data and the logical data model.
 */

function initHighlightLinks() {
    // Re-bind on every slide change
    Reveal.on('slidechanged', () => {
        requestAnimationFrame(bindHighlights);
    });
    requestAnimationFrame(bindHighlights);

    // Execution-order demo: toggle highlight classes on fragment show/hide
    Reveal.on('fragmentshown', ({ fragment }) => {
        const step = fragment.dataset.execStep;
        if (!step) return;
        const demo = fragment.closest('.sql-exec-demo');
        if (demo) demo.classList.add('exec-step-' + step);
    });

    Reveal.on('fragmenthidden', ({ fragment }) => {
        const step = fragment.dataset.execStep;
        if (!step) return;
        const demo = fragment.closest('.sql-exec-demo');
        if (demo) demo.classList.remove('exec-step-' + step);
    });

    // Clean up exec-step classes when leaving the slide
    Reveal.on('slidechanged', () => {
        document.querySelectorAll('.sql-exec-demo').forEach(demo => {
            demo.className = demo.className.replace(/\bexec-step-\S+/g, '').trim();
        });
    });
}

function bindHighlights() {
    const currentSlide = Reveal.getCurrentSlide();
    if (!currentSlide) return;

    const elements = currentSlide.querySelectorAll('.hl-source, .hl-target');

    elements.forEach(el => {
        // Remove old listeners by cloning
        const clone = el.cloneNode(true);
        el.parentNode.replaceChild(clone, el);

        clone.addEventListener('mouseenter', () => {
            const group = clone.dataset.hlGroup;
            if (!group) return;
            document.querySelectorAll(`[data-hl-group="${group}"]`).forEach(match => {
                match.classList.add('hl-active');
            });
        });

        clone.addEventListener('mouseleave', () => {
            document.querySelectorAll('.hl-active').forEach(match => {
                match.classList.remove('hl-active');
            });
        });
    });
}
