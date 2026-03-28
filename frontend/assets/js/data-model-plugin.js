/**
 * Reveal.js plugin that replaces [data-include-model] markers
 * with generated data-model HTML from the central schema.
 *
 * Must be registered AFTER ExternalSlides in the plugins array
 * so that slide HTML is already loaded when this plugin runs.
 */
const DataModelPlugin = {
    id: 'data-model-include',
    init: (deck) => {
        const markers = deck.getRevealElement().querySelectorAll('[data-include-model]');
        markers.forEach((el) => {
            const tableName = el.getAttribute('data-include-model');
            const opts = parseDataModelAttrs(el);
            const html = renderDataModel(tableName, opts);

            // Transfer id from marker to generated element
            const id = el.getAttribute('id');
            if (id) {
                el.outerHTML = html.replace('<div class="data-model', `<div id="${id}" class="data-model`);
            } else {
                el.outerHTML = html;
            }
        });
    }
};
