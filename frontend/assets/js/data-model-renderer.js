/**
 * Generates .data-model HTML from the central schema definition.
 *
 * Options (read from data-* attributes on the marker element):
 *   data-model-variant    "compact" | "full" (default: "full")
 *   data-model-hl-prefix  Prefix for hl-target groups, e.g. "tblBenutzer"
 *   data-model-hl-map     JSON object mapping column names to custom hl-group values
 *   data-model-dim        Comma-separated column names to dim (opacity:0.4)
 *   data-model-accent     Comma-separated column names to accent (border-left)
 *   data-model-accent-color  CSS color for accent (default: var(--color-primary))
 *   data-model-bg         Comma-separated column names with background highlight
 *   data-model-bg-color   CSS color for background (default: rgba(59,130,246,0.12))
 *   data-model-hide       Comma-separated column names to omit
 *   data-model-style      Additional inline styles for the outer .data-model div
 *   data-model-show-types "true"|"false" (default: true for full, false for compact)
 */
function renderDataModel(tableName, opts) {
    const schema = window.DATA_MODEL_SCHEMA[tableName];
    if (!schema) return `<div class="data-model"><div class="data-model-header">Unknown: ${tableName}</div></div>`;

    const variant   = opts.variant || 'full';
    const isCompact = variant === 'compact';
    const showTypes = opts.showTypes !== undefined ? opts.showTypes : !isCompact;
    const hlPrefix  = opts.hlPrefix || '';
    const hlMap     = opts.hlMap || {};
    const dimSet    = toSet(opts.dim);
    const accentSet = toSet(opts.accent);
    const bgSet     = toSet(opts.bg);
    const hideSet   = toSet(opts.hide);
    const accentColor = opts.accentColor || 'var(--color-primary)';
    const bgColor     = opts.bgColor || 'rgba(59,130,246,0.12)';
    const extraStyle  = opts.style || '';

    const cssClass = 'data-model' + (isCompact ? ' data-model--compact' : '');

    let html = `<div class="${cssClass}"${extraStyle ? ` style="${extraStyle}"` : ''}>`;
    html += `<div class="data-model-header">${schema.name}</div>`;
    html += '<div class="data-model-columns">';

    for (const col of schema.columns) {
        if (hideSet.has(col.name)) continue;

        const colStyles = [];
        if (dimSet.has(col.name)) colStyles.push('opacity:0.4');
        if (accentSet.has(col.name)) colStyles.push(`border-left:3px solid ${accentColor}`);
        if (bgSet.has(col.name)) colStyles.push(`background:${bgColor}`);

        const styleAttr = colStyles.length ? ` style="${colStyles.join('; ')}"` : '';

        // Determine hl-group
        let hlAttr = '';
        if (hlMap[col.name]) {
            hlAttr = ` class="hl-target" data-hl-group="${hlMap[col.name]}"`;
        } else if (hlPrefix) {
            hlAttr = ` class="hl-target" data-hl-group="${hlPrefix}.${col.name}"`;
        }

        html += `<div class="data-model-column"${hlAttr}${styleAttr}>`;

        if (col.pk) html += '<span class="data-model-pk">PK</span>';
        if (col.fk) html += '<span class="data-model-fk">FK</span>';
        html += `<span class="data-model-colname">${col.name}</span>`;
        if (showTypes) html += `<span class="data-model-coltype">${col.type}</span>`;

        html += '</div>';
    }

    html += '</div></div>';
    return html;
}

/** Parse comma-separated string into a Set */
function toSet(str) {
    if (!str) return new Set();
    return new Set(str.split(',').map(s => s.trim()).filter(Boolean));
}

/** Read all data-model-* attributes from an element into an options object */
function parseDataModelAttrs(el) {
    const opts = {};
    opts.variant    = el.getAttribute('data-model-variant') || 'full';
    opts.hlPrefix   = el.getAttribute('data-model-hl-prefix') || '';
    opts.dim        = el.getAttribute('data-model-dim') || '';
    opts.accent     = el.getAttribute('data-model-accent') || '';
    opts.accentColor= el.getAttribute('data-model-accent-color') || '';
    opts.bg         = el.getAttribute('data-model-bg') || '';
    opts.bgColor    = el.getAttribute('data-model-bg-color') || '';
    opts.hide       = el.getAttribute('data-model-hide') || '';
    opts.style      = el.getAttribute('data-model-style') || '';

    const showTypesAttr = el.getAttribute('data-model-show-types');
    if (showTypesAttr !== null) {
        opts.showTypes = showTypesAttr === 'true';
    }

    const hlMapAttr = el.getAttribute('data-model-hl-map');
    if (hlMapAttr) {
        try { opts.hlMap = JSON.parse(hlMapAttr); } catch (e) { opts.hlMap = {}; }
    }

    return opts;
}
