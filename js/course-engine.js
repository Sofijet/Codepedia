// ============================================================
// CodePedia - Moteur de rendu unifié (HTML, CSS, JS, Python, Outils)
// ============================================================

(function (global) {
    'use strict';

    const COURSE_META = {
        html: {
            bal: { icon: '📚', title: 'Balises HTML5', placeholder: 'Filtrer une balise (ex: video, p)...', unit: 'balises', itemLabel: 'La balise' },
            att: { icon: '🔧', title: 'Attributs HTML5', placeholder: 'Filtrer un attribut (ex: class, href)...', unit: 'attributs', itemLabel: "L'attribut" },
            ent: { icon: '🔣', title: 'Entités & Symboles', placeholder: 'Filtrer une entité (ex: copy, euro)...', unit: 'entités', itemLabel: "L'entité" }
        },
        css: {
            prop: { icon: '🎨', title: 'Propriétés CSS3', placeholder: 'Filtrer (ex: color, flex)...', unit: 'propriétés', itemLabel: 'La propriété' },
            sel: { icon: '🎯', title: 'Sélecteurs CSS3', placeholder: 'Filtrer un sélecteur...', unit: 'sélecteurs', itemLabel: 'Le sélecteur' },
            pseudo: { icon: '✨', title: 'Pseudo-classes & éléments', placeholder: 'Filtrer une pseudo-classe...', unit: 'pseudo-classes', itemLabel: 'La pseudo-classe' }
        },
        js: {
            keyword: { icon: '🔑', title: 'Mots-clés JS', placeholder: 'Filtrer (ex: const, async)...', unit: 'mots-clés', itemLabel: 'Le mot-clé' },
            method: { icon: '⚙️', title: 'Méthodes JS', placeholder: 'Filtrer (ex: map, fetch)...', unit: 'méthodes', itemLabel: 'La méthode' },
            dom: { icon: '🌳', title: 'Manipulation du DOM', placeholder: 'Filtrer une API DOM...', unit: 'éléments DOM', itemLabel: "L'élément DOM" },
            event: { icon: '⚡', title: 'Événements JS', placeholder: 'Filtrer un événement (ex: click)...', unit: 'événements', itemLabel: "L'événement" }
        },
        python: {
            keyword: { icon: '🔑', title: 'Mots-clés Python', placeholder: 'Filtrer (ex: def, if)...', unit: 'mots-clés', itemLabel: 'Le mot-clé' },
            builtin: { icon: '🧰', title: 'Fonctions natives', placeholder: 'Filtrer (ex: print, len)...', unit: 'fonctions', itemLabel: 'La fonction' },
            structure: { icon: '📦', title: 'Structures de données', placeholder: 'Filtrer (ex: list, dict)...', unit: 'structures', itemLabel: 'La structure' },
            module: { icon: '📚', title: 'Modules standards', placeholder: 'Filtrer (ex: math, json)...', unit: 'modules', itemLabel: 'Le module' }
        },
        tools: {
            git: { icon: '🌿', title: 'Commandes Git', placeholder: 'Filtrer une commande Git...', unit: 'commandes', itemLabel: 'La commande' },
            bash: { icon: '💻', title: 'Commandes Bash', placeholder: 'Filtrer une commande Bash...', unit: 'commandes', itemLabel: 'La commande' },
            regex: { icon: '🔍', title: 'Expressions Régulières', placeholder: 'Filtrer un motif Regex...', unit: 'motifs', itemLabel: 'Le motif' },
            sql: { icon: '🗄️', title: 'Instructions SQL', placeholder: 'Filtrer une requête SQL...', unit: 'instructions', itemLabel: "L'instruction" }
        }
    };

    const REF_LABELS = {
        mdn: '📘 MDN Web Docs ↗',
        whatwg: '🌐 Spécification WHATWG ↗',
        spec: '📐 Spécification officielle ↗',
        python_docs: '🐍 Documentation Python ↗',
        pep: '📜 PEP Officiel ↗',
        official: '📖 Documentation officielle ↗',
        quickref: '⚡ QuickRef.ME ↗'
    };

    function isValidValue(val) {
        if (val === undefined || val === null) return false;
        if (typeof val === 'string') {
            const trimmed = val.trim();
            return trimmed !== '' && trimmed.toLowerCase() !== 'none';
        }
        if (Array.isArray(val)) return val.length > 0;
        return true;
    }

    function escapeHtml(str) {
        if (str === undefined || str === null) return '';
        return String(str)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#039;');
    }

    function getCategoryTitle(cat) {
        return cat.name || cat.category || 'Catégorie';
    }

    function getCategoryItems(cat) {
        return cat.tags || cat.attributes || cat.entities || cat.items || [];
    }

    function initCourseEngine(options = {}) {
        const mainEl = document.querySelector('main[data-course]');
        const courseKey = options.courseKey || (mainEl ? mainEl.getAttribute('data-course') : null);
        if (!courseKey || typeof CODEPEDIA_DATA === 'undefined' || !CODEPEDIA_DATA[courseKey]) {
            return;
        }

        const courseData = CODEPEDIA_DATA[courseKey];
        const previewGenerators = options.previewGenerators || {};

        // ── Éléments de navigation latérale ──
        const quickCategorySelect = document.getElementById('quick-tag-select');
        const categoriesContainer = document.getElementById('categories-container');
        const searchInput         = document.getElementById('tag-search');
        const clearBtn            = document.getElementById('search-clear');
        const btnExpandAll        = document.getElementById('btn-expand-all');
        const btnCollapseAll      = document.getElementById('btn-collapse-all');
        const tagCounter          = document.getElementById('tag-counter');
        const sidebarIcon         = document.getElementById('sidebar-icon');
        const sidebarTitle        = document.getElementById('sidebar-title');

        if (!categoriesContainer) return;

        // ── Éléments de l'inspecteur ──
        const inspectorCard       = document.getElementById('tag-inspector');
        const introSection        = document.querySelector('.course-text-section');
        const btnBackCourse       = document.getElementById('btn-back-course');
        const modeToggleBtn       = document.getElementById('inspector-mode-toggle');

        const inspectorName       = document.getElementById('inspector-name');
        const inspectorType       = document.getElementById('inspector-type');
        const inspectorCat        = document.getElementById('inspector-cat');
        const statusBadgesRow     = document.getElementById('inspector-status-badges');
        const inspectorTitle      = document.getElementById('inspector-title');
        const inspectorDesc       = document.getElementById('inspector-desc');

        // Compatibilité
        const compatBox           = document.getElementById('inspector-compatibility-box');
        const compatTitle         = document.getElementById('compat-box-title');
        const compatStatus        = document.getElementById('inspector-baseline-status');
        const compatBrowsersGrid  = document.getElementById('compat-browsers-grid');
        const compatPythonGrid    = document.getElementById('compat-python-grid');
        const compatNotes         = document.getElementById('compat-notes');
        const compatChrome        = document.getElementById('compat-chrome');
        const compatEdge          = document.getElementById('compat-edge');
        const compatFirefox       = document.getElementById('compat-firefox');
        const compatSafari        = document.getElementById('compat-safari');

        // Entités HTML
        const entityCodesCard     = document.getElementById('inspector-entity-codes');
        const entityCharEl        = document.getElementById('entity-char-val');
        const entityDecEl         = document.getElementById('entity-dec-val');
        const entityHexEl         = document.getElementById('entity-hex-val');

        // Syntaxe & Structure
        const inspectorSyntaxCard    = document.getElementById('inspector-syntax-card');
        const inspectorSyntaxCode    = document.getElementById('inspector-syntax-code');
        const inspectorStructureList = document.getElementById('inspector-structure-list');

        // Éditeur & Aperçu
        const codeBox             = document.getElementById('inspector-code-box');
        const inspectorExample    = document.getElementById('inspector-example');
        const inspectorExampleCss = document.getElementById('inspector-example-css');
        const inspectorExampleJs  = document.getElementById('inspector-example-js');
        const tabButtons          = document.querySelectorAll('.tab-button');
        const tabPanes            = document.querySelectorAll('.tab-pane');
        const previewWrapper      = document.getElementById('inspector-preview-wrapper');
        const previewContent      = document.getElementById('inspector-preview-content');
        const btnCopy             = document.getElementById('btn-copy-code');

        // Attributs / Paramètres / Valeurs / Options
        const inspectorAttributesCard    = document.getElementById('inspector-attributes-card');
        const inspectorAttributesTitle   = document.getElementById('inspector-attributes-title');
        const inspectorAttributesContent = document.getElementById('inspector-attributes-content');

        // Événements JS
        const inspectorEventsCard = document.getElementById('inspector-events-card');
        const inspectorEventsList = document.getElementById('inspector-events-list');

        // Conseils (Usage & Erreurs fréquentes)
        const inspectorAdviceGrid = document.getElementById('inspector-advice-grid');
        const cardUsage           = document.getElementById('card-usage');
        const listUsage           = document.getElementById('list-usage') || document.getElementById('inspector-usage-list');
        const cardMistakes        = document.getElementById('card-mistakes');
        const listMistakes        = document.getElementById('list-mistakes') || document.getElementById('inspector-mistakes-list');

        // Panneau Expert
        const expertPanel         = document.getElementById('inspector-expert-panel');
        const cardA11y            = document.getElementById('card-a11y');
        const contentA11y         = document.getElementById('content-a11y');
        const cardPerf            = document.getElementById('card-perf');
        const listPerf            = document.getElementById('list-perf');
        const cardBestPractices   = document.getElementById('card-best-practices');
        const contentBestPractices= document.getElementById('content-best-practices');
        const cardPermitted       = document.getElementById('card-permitted');
        const contentPermitted    = document.getElementById('content-permitted');
        const cardExceptions      = document.getElementById('card-exceptions');
        const listExceptions      = document.getElementById('list-exceptions');

        // Pied de fiche (Voir aussi & Références)
        const inspectorFooterBar  = document.getElementById('inspector-footer-bar');
        const blockRelated        = document.getElementById('block-related');
        const listRelatedTags     = document.getElementById('list-related-tags');
        const blockReferences     = document.getElementById('block-references');
        const listReferences      = document.getElementById('list-references');

        // État global
        let currentItems = [];
        let activeSubKey = quickCategorySelect ? quickCategorySelect.value : Object.keys(courseData)[0];
        let isExpertMode = true;
        const itemsById = Object.create(null);

        // ── Construction du dictionnaire global par ID sur tout le pôle ──
        Object.keys(courseData).forEach((subKey) => {
            const categories = courseData[subKey];
            if (!Array.isArray(categories)) return;
            categories.forEach((cat) => {
                const catTitle = getCategoryTitle(cat);
                const list = getCategoryItems(cat);
                list.forEach((item) => {
                    const itemId = (item.id || item.name || '').toString().trim().toLowerCase();
                    if (itemId) {
                        itemsById[itemId] = { item, categoryName: catTitle, subKey, buttonElement: null };
                    }
                    if (item.name) {
                        const cleanName = item.name.replace(/[<>]/g, '').trim().toLowerCase();
                        if (cleanName && !itemsById[cleanName]) {
                            itemsById[cleanName] = { item, categoryName: catTitle, subKey, buttonElement: null };
                        }
                    }
                });
            });
        });

        // ── Gestion du Mode Débutant / Expert ──
        function applyExpertMode() {
            if (!inspectorCard) return;
            inspectorCard.classList.toggle('beginner-mode', !isExpertMode);
            if (modeToggleBtn) {
                modeToggleBtn.setAttribute('aria-pressed', String(isExpertMode));
                modeToggleBtn.innerHTML = isExpertMode
                    ? '<span class="mode-dot expert"></span> Mode Expert'
                    : '<span class="mode-dot beginner"></span> Mode Débutant';
                modeToggleBtn.title = isExpertMode
                    ? 'Cliquer pour passer en Mode Débutant (masque les détails avancés)'
                    : 'Cliquer pour passer en Mode Expert (affiche toutes les sections)';
            }
        }

        if (modeToggleBtn) {
            modeToggleBtn.addEventListener('click', () => {
                isExpertMode = !isExpertMode;
                applyExpertMode();
            });
            applyExpertMode();
        }

        // ── Affichage / Masquage de l'inspecteur ──
        function pulseInspector() {
            if (!inspectorCard) return;
            inspectorCard.classList.remove('pulse-highlight');
            void inspectorCard.offsetWidth;
            inspectorCard.classList.add('pulse-highlight');
            if (window.innerWidth <= 950) {
                inspectorCard.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        }

        function showInspector() {
            if (inspectorCard) inspectorCard.hidden = false;
            if (introSection) introSection.style.display = 'none';
            pulseInspector();
        }

        function hideInspector() {
            if (inspectorCard) inspectorCard.hidden = true;
            if (introSection) introSection.style.display = 'flex';
            document.querySelectorAll('.tag-chip').forEach(b => b.classList.remove('active'));
            if (introSection) {
                introSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        }

        if (btnBackCourse) {
            btnBackCourse.addEventListener('click', hideInspector);
        }

        // ── Génération des badges d'état dynamiques ──
        function renderStatusBadges(item) {
            if (!statusBadgesRow) return;
            const pills = [];

            if (typeof item.deprecated === 'boolean') {
                if (item.deprecated) {
                    pills.push('<span class="meta-pill pill-status deprecated">⚠️ Obsolète</span>');
                } else {
                    pills.push('<span class="meta-pill pill-status standard">✓ Standard</span>');
                }
            }

            if (typeof item.is_void === 'boolean') {
                pills.push(`<span class="meta-pill pill-void">${item.is_void ? 'Balise orpheline' : 'Balise paire'}</span>`);
            }

            if (item.is_boolean === true) {
                pills.push('<span class="meta-pill pill-void">Attribut booléen</span>');
            }

            if (isValidValue(item.display_default)) {
                pills.push(`<span class="meta-pill pill-display">display: ${escapeHtml(item.display_default)}</span>`);
            }

            if (isValidValue(item.introduced_in)) {
                pills.push(`<span class="meta-pill pill-version">${escapeHtml(item.introduced_in)}</span>`);
            }

            if (typeof item.is_inherited === 'boolean') {
                pills.push(`<span class="meta-pill pill-info">${item.is_inherited ? 'Hérité : Oui' : 'Hérité : Non'}</span>`);
            }

            if (typeof item.is_animatable === 'boolean') {
                pills.push(`<span class="meta-pill pill-info">${item.is_animatable ? '✨ Animable' : 'Non animable'}</span>`);
            }

            if (isValidValue(item.initial_value)) {
                pills.push(`<span class="meta-pill pill-display">Initial : ${escapeHtml(item.initial_value)}</span>`);
            }

            if (typeof item.mutates_original === 'boolean') {
                pills.push(`<span class="meta-pill ${item.mutates_original ? 'pill-void' : 'pill-status'}">${item.mutates_original ? "Mute l'original" : 'Immuable'}</span>`);
            }

            if (typeof item.is_mutable === 'boolean') {
                pills.push(`<span class="meta-pill ${item.is_mutable ? 'pill-void' : 'pill-status'}">${item.is_mutable ? 'Mutable' : 'Immuable'}</span>`);
            }

            if (isValidValue(item.return_type)) {
                pills.push(`<span class="meta-pill pill-display">Retourne : ${escapeHtml(item.return_type)}</span>`);
            }

            if (isValidValue(item.module_required)) {
                pills.push(`<span class="meta-pill pill-version">Module : ${escapeHtml(item.module_required)}</span>`);
            }

            if (item.environment && typeof item.environment === 'object') {
                if (item.environment.browser) {
                    pills.push('<span class="meta-pill pill-env">🌐 Navigateur</span>');
                }
                if (item.environment.nodejs) {
                    pills.push('<span class="meta-pill pill-env">🟢 Node.js</span>');
                }
            }

            statusBadgesRow.innerHTML = pills.join('');
            statusBadgesRow.style.display = pills.length > 0 ? 'flex' : 'none';
        }

        // ── Rendu de la compatibilité (Baseline Navigateurs ou Python) ──
        function renderCompatibility(item) {
            if (!compatBox) return;
            const compat = item.compatibility;
            if (!compat || typeof compat !== 'object') {
                compatBox.style.display = 'none';
                return;
            }

            // Cas Python (py38, py310, py312, py313)
            const hasPythonVersions = ['py38', 'py310', 'py312', 'py313'].some(k => k in compat);
            if (hasPythonVersions) {
                compatBox.style.display = 'block';
                if (compatTitle) compatTitle.textContent = 'Compatibilité Python';
                if (compatStatus) compatStatus.textContent = 'PYTHON 3';
                if (compatBrowsersGrid) compatBrowsersGrid.style.display = 'none';
                if (compatPythonGrid) {
                    compatPythonGrid.style.display = 'flex';
                    const versions = [
                        { key: 'py38', label: 'Python 3.8' },
                        { key: 'py310', label: 'Python 3.10' },
                        { key: 'py312', label: 'Python 3.12' },
                        { key: 'py313', label: 'Python 3.13' }
                    ];
                    compatPythonGrid.innerHTML = versions.map(v => {
                        const supported = Boolean(compat[v.key]);
                        return `<span class="py-compat-pill ${supported ? 'supported' : 'unsupported'}">
                            ${supported ? '✓' : '✕'} ${v.label}
                        </span>`;
                    }).join('');
                }
                if (compatNotes) {
                    if (isValidValue(compat.notes)) {
                        compatNotes.textContent = compat.notes;
                        compatNotes.style.display = 'block';
                    } else {
                        compatNotes.style.display = 'none';
                    }
                }
                return;
            }

            // Cas Navigateurs Web (chrome, edge, firefox, safari)
            const hasAnyBrowser = ['chrome', 'edge', 'firefox', 'safari', 'opera'].some(b => isValidValue(compat[b]));
            if (!hasAnyBrowser && !isValidValue(compat.notes)) {
                compatBox.style.display = 'none';
                return;
            }

            compatBox.style.display = 'block';
            if (compatTitle) compatTitle.textContent = 'Baseline';
            if (compatStatus) compatStatus.textContent = 'LARGE DISPONIBILITÉ';
            if (compatPythonGrid) compatPythonGrid.style.display = 'none';
            if (compatBrowsersGrid) compatBrowsersGrid.style.display = hasAnyBrowser ? 'flex' : 'none';

            if (compatChrome)  compatChrome.textContent  = isValidValue(compat.chrome)  ? `${compat.chrome}+`  : '—';
            if (compatEdge)    compatEdge.textContent    = isValidValue(compat.edge)    ? `${compat.edge}+`    : '—';
            if (compatFirefox) compatFirefox.textContent = isValidValue(compat.firefox) ? `${compat.firefox}+` : '—';
            if (compatSafari)  compatSafari.textContent  = isValidValue(compat.safari)  ? `${compat.safari}+`  : '—';

            if (compatNotes) {
                if (isValidValue(compat.notes)) {
                    compatNotes.textContent = compat.notes;
                    compatNotes.style.display = 'block';
                } else {
                    compatNotes.style.display = 'none';
                }
            }
        }

        // ── Rendu des codes d'entités HTML ──
        function renderEntityCodes(item) {
            if (!entityCodesCard) return;
            const hasEntityData = isValidValue(item.character) || isValidValue(item.decimal_code) || isValidValue(item.hex_code);
            if (!hasEntityData) {
                entityCodesCard.style.display = 'none';
                return;
            }
            entityCodesCard.style.display = 'block';
            if (entityCharEl) entityCharEl.textContent = item.character || '';
            if (entityDecEl)  entityDecEl.textContent  = item.decimal_code || '—';
            if (entityHexEl)  entityHexEl.textContent  = item.hex_code || '—';
        }

        // ── Rendu Syntaxe & Structure ──
        function renderSyntaxAndStructure(item) {
            if (!inspectorSyntaxCard) return;
            const hasSyntax = isValidValue(item.syntax);
            const hasStructure = Array.isArray(item.structure) && item.structure.length > 0;

            if (!hasSyntax && !hasStructure) {
                inspectorSyntaxCard.style.display = 'none';
                return;
            }

            inspectorSyntaxCard.style.display = 'block';
            if (inspectorSyntaxCode) {
                inspectorSyntaxCode.textContent = hasSyntax ? item.syntax : item.name;
                inspectorSyntaxCode.parentElement.style.display = hasSyntax ? 'block' : 'none';
            }

            if (inspectorStructureList) {
                if (hasStructure) {
                    inspectorStructureList.style.display = 'flex';
                    inspectorStructureList.innerHTML = item.structure.map(s => `
                        <div class="structure-item">
                            <span class="structure-part"><code>${escapeHtml(s.part)}</code></span>
                            <span class="structure-desc">${escapeHtml(s.desc)}</span>
                        </div>
                    `).join('');
                } else {
                    inspectorStructureList.style.display = 'none';
                    inspectorStructureList.innerHTML = '';
                }
            }
        }

        // ── Rendu Code & Playground ──
        function renderCodeAndPreview(item, subKey) {
            const pg = item.interactive_playground || {};
            const isPython = courseKey === 'python';
            const isTools = courseKey === 'tools';

            // Onglets HTML / CSS / JS (uniquement utiles pour web)
            const tabsHeader = codeBox ? codeBox.querySelector('.tabs-header') : null;
            if (tabsHeader) {
                tabsHeader.style.display = (isPython || isTools) ? 'none' : 'flex';
            }

            if (isPython) {
                const pyCode = isValidValue(pg.python) ? pg.python : (isValidValue(item.example) ? item.example : `# Exemple Python pour ${item.name}`);
                if (inspectorExample) inspectorExample.textContent = pyCode;

                // Réactiver le premier onglet
                tabButtons.forEach((b, i) => b.classList.toggle('active', i === 0));
                tabPanes.forEach((p, i) => p.classList.toggle('active', i === 0));

                if (previewWrapper && previewContent) {
                    if (isValidValue(pg.expected_output) || isValidValue(pg.input) || typeof previewGenerators.python === 'function') {
                        previewWrapper.style.display = 'block';
                        if (isValidValue(pg.expected_output)) {
                            const inputLine = isValidValue(pg.input) ? `<div style="color:#95a5a6; margin-bottom:4px;">Entrée : ${escapeHtml(pg.input)}</div>` : '';
                            previewContent.innerHTML = `<div class="python-terminal-box">
                                <div class="python-terminal-cmd">$ python main.py</div>
                                ${inputLine}
                                <div class="python-terminal-out">${escapeHtml(pg.expected_output)}</div>
                            </div>`;
                        } else if (typeof previewGenerators.python === 'function') {
                            previewContent.innerHTML = previewGenerators.python(item);
                        }
                    } else {
                        previewWrapper.style.display = 'none';
                    }
                }
                return;
            }

            if (isTools) {
                const toolCode = isValidValue(item.example) ? item.example : (isValidValue(item.syntax) ? item.syntax : `# ${item.name}`);
                if (inspectorExample) inspectorExample.textContent = toolCode;
                tabButtons.forEach((b, i) => b.classList.toggle('active', i === 0));
                tabPanes.forEach((p, i) => p.classList.toggle('active', i === 0));
                if (previewWrapper) previewWrapper.style.display = 'none';
                return;
            }

            // Pôles Web : html, css, js
            const cleanName = (item.name || '').replace(/[<>]/g, '').trim().split(' ')[0];
            let primaryCode = '';
            if (courseKey === 'css') {
                primaryCode = isValidValue(pg.css) ? pg.css : (isValidValue(item.example) ? item.example : `/* Exemple CSS pour ${item.name} */`);
            } else if (courseKey === 'js') {
                primaryCode = isValidValue(pg.js) ? pg.js : (isValidValue(item.example) ? item.example : `// Exemple JS pour ${item.name}`);
            } else {
                primaryCode = isValidValue(pg.html) ? pg.html : (isValidValue(item.example) ? item.example : `<${cleanName}>\n  <!-- Exemple -->\n</${cleanName}>`);
            }

            if (inspectorExample) {
                inspectorExample.textContent = (courseKey === 'html')
                    ? primaryCode
                    : (isValidValue(pg.html) ? pg.html : primaryCode);
            }
            if (inspectorExampleCss) {
                inspectorExampleCss.textContent = isValidValue(pg.css)
                    ? pg.css
                    : (courseKey === 'css' && isValidValue(item.example) ? item.example : `/* Aucun style CSS supplémentaire */`);
            }
            if (inspectorExampleJs) {
                inspectorExampleJs.textContent = isValidValue(pg.js)
                    ? pg.js
                    : (courseKey === 'js' && isValidValue(item.example) ? item.example : `// Aucun script JS supplémentaire`);
            }

            // Aperçu visuel
            if (previewWrapper && previewContent) {
                previewWrapper.style.display = 'block';
                if (isValidValue(pg.html)) {
                    const styleTag = isValidValue(pg.css) ? `<style>${pg.css}</style>` : '';
                    previewContent.innerHTML = `${styleTag}${pg.html}`;
                } else if (typeof previewGenerators[subKey] === 'function') {
                    previewContent.innerHTML = previewGenerators[subKey](item);
                } else if (typeof previewGenerators.default === 'function') {
                    previewContent.innerHTML = previewGenerators.default(item);
                } else {
                    previewContent.innerHTML = `<div class="preview-fallback">Aperçu non disponible pour <code>${escapeHtml(item.name)}</code>.</div>`;
                }
            }
        }

        // ── Rendu Attributs / Paramètres / Valeurs / Options ──
        function renderDetailsTable(item) {
            if (!inspectorAttributesCard || !inspectorAttributesContent) return;

            const sections = [];

            // 1. HTML attributes (tableau d'objets ou chaîne)
            if (Array.isArray(item.attributes) && item.attributes.length > 0) {
                if (inspectorAttributesTitle) inspectorAttributesTitle.textContent = 'Attributs & Paramètres';
                sections.push(`
                    <table class="inspector-attributes-table">
                        <thead>
                            <tr>
                                <th>Attribut</th>
                                <th>Obligation</th>
                                <th>Type</th>
                                <th>Description</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${item.attributes.map(attr => `
                                <tr>
                                    <td><code class="attr-code-pill">${escapeHtml(attr.name)}</code></td>
                                    <td><span class="${attr.required ? 'attr-badge-required' : 'attr-badge-optional'}">${attr.required ? 'Obligatoire' : 'Optionnel'}</span></td>
                                    <td><span class="attr-type-pill">${escapeHtml(attr.type || 'Texte')}</span></td>
                                    <td>${escapeHtml(attr.desc || '')}</td>
                                </tr>
                            `).join('')}
                        </tbody>
                    </table>
                `);
            } else if (typeof item.attributes === 'string' && isValidValue(item.attributes)) {
                sections.push(`<div class="inspector-meta"><span class="meta-label">Attributs :</span> <code class="meta-value">${escapeHtml(item.attributes)}</code></div>`);
            }

            // 2. Paramètres JS / Python
            if (Array.isArray(item.parameters) && item.parameters.length > 0) {
                if (inspectorAttributesTitle) inspectorAttributesTitle.textContent = 'Paramètres & Arguments';
                const hasDefault = item.parameters.some(p => 'default_val' in p);
                sections.push(`
                    <table class="inspector-attributes-table">
                        <thead>
                            <tr>
                                <th>Paramètre</th>
                                <th>Obligation</th>
                                <th>Type</th>
                                ${hasDefault ? '<th>Défaut</th>' : ''}
                                <th>Description</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${item.parameters.map(p => `
                                <tr>
                                    <td><code class="attr-code-pill">${escapeHtml(p.name)}</code></td>
                                    <td><span class="${p.required ? 'attr-badge-required' : 'attr-badge-optional'}">${p.required ? 'Obligatoire' : 'Optionnel'}</span></td>
                                    <td><span class="attr-type-pill">${escapeHtml(p.type || 'Any')}</span></td>
                                    ${hasDefault ? `<td><code>${escapeHtml(p.default_val || '—')}</code></td>` : ''}
                                    <td>${escapeHtml(p.desc || '')}</td>
                                </tr>
                            `).join('')}
                        </tbody>
                    </table>
                `);
            }

            // 3. Liste des valeurs CSS (values_list)
            if (Array.isArray(item.values_list) && item.values_list.length > 0) {
                if (inspectorAttributesTitle) inspectorAttributesTitle.textContent = 'Valeurs possibles';
                sections.push(`
                    <table class="inspector-attributes-table">
                        <thead>
                            <tr>
                                <th>Valeur</th>
                                <th>Effet & Description</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${item.values_list.map(v => `
                                <tr>
                                    <td><code class="attr-code-pill">${escapeHtml(v.value || v.name || '')}</code></td>
                                    <td>${escapeHtml(v.desc || '')}</td>
                                </tr>
                            `).join('')}
                        </tbody>
                    </table>
                `);
            }

            // 4. Options / Drapeaux QuickRef (options_flags)
            if (Array.isArray(item.options_flags) && item.options_flags.length > 0) {
                if (inspectorAttributesTitle) inspectorAttributesTitle.textContent = 'Options & Drapeaux';
                sections.push(`
                    <table class="inspector-attributes-table">
                        <thead>
                            <tr>
                                <th>Option</th>
                                <th>Description</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${item.options_flags.map(opt => {
                                if (typeof opt === 'string') {
                                    return `<tr><td colspan="2"><code>${escapeHtml(opt)}</code></td></tr>`;
                                }
                                return `<tr>
                                    <td><code class="attr-code-pill">${escapeHtml(opt.flag || opt.name || '')}</code></td>
                                    <td>${escapeHtml(opt.desc || '')}</td>
                                </tr>`;
                            }).join('')}
                        </tbody>
                    </table>
                `);
            }

            // 5. Valeurs acceptées (HTML att)
            if (isValidValue(item.accepted_values)) {
                sections.push(`<div class="inspector-meta"><span class="meta-label">Valeurs acceptées :</span> <code class="meta-value">${escapeHtml(item.accepted_values)}</code></div>`);
            }

            // 6. S'applique à (applies_to)
            if (Array.isArray(item.applies_to) && item.applies_to.length > 0) {
                sections.push(`
                    <div class="inspector-meta" style="margin-top:8px;">
                        <span class="meta-label">S'applique à :</span>
                        <div class="applies-to-chips">
                            ${item.applies_to.map(el => `<code class="attr-code-pill">${escapeHtml(el)}</code>`).join('')}
                        </div>
                    </div>
                `);
            }

            if (sections.length > 0) {
                inspectorAttributesCard.style.display = 'block';
                inspectorAttributesContent.innerHTML = sections.join('');
            } else {
                inspectorAttributesCard.style.display = 'none';
                inspectorAttributesContent.innerHTML = '';
            }
        }

        // ── Rendu Événements JS courants ──
        function renderEvents(item) {
            if (!inspectorEventsCard || !inspectorEventsList) return;
            if (Array.isArray(item.common_events) && item.common_events.length > 0) {
                inspectorEventsCard.style.display = 'block';
                inspectorEventsList.innerHTML = item.common_events.map(evt => `
                    <span class="event-pill">
                        <span style="color:#00f0ff; opacity:0.8;">⚡</span>
                        <strong>on${escapeHtml(evt)}</strong>
                    </span>
                `).join('');
            } else {
                inspectorEventsCard.style.display = 'none';
                inspectorEventsList.innerHTML = '';
            }
        }

        // ── Rendu Conseils, Expert Panel & Pied de fiche ──
        function renderAdviceAndExpert(item) {
            let hasUsageOrMistakes = false;

            if (cardUsage && listUsage) {
                if (Array.isArray(item.usage) && item.usage.length > 0) {
                    listUsage.innerHTML = item.usage.map(u => `<li>${escapeHtml(u)}</li>`).join('');
                    cardUsage.style.display = 'block';
                    hasUsageOrMistakes = true;
                } else {
                    cardUsage.style.display = 'none';
                    listUsage.innerHTML = '';
                }
            }

            if (cardMistakes && listMistakes) {
                if (Array.isArray(item.common_mistakes) && item.common_mistakes.length > 0) {
                    listMistakes.innerHTML = item.common_mistakes.map(m => `<li>${escapeHtml(m)}</li>`).join('');
                    cardMistakes.style.display = 'block';
                    hasUsageOrMistakes = true;
                } else {
                    cardMistakes.style.display = 'none';
                    listMistakes.innerHTML = '';
                }
            }

            // Expert : Accessibilité
            let hasExpert = false;
            if (cardA11y && contentA11y) {
                let a11yHtml = '';
                if (typeof item.accessibility === 'string' && isValidValue(item.accessibility)) {
                    a11yHtml = `<p style="margin:4px 0 0;">${escapeHtml(item.accessibility)}</p>`;
                } else if (item.accessibility && typeof item.accessibility === 'object') {
                    if (isValidValue(item.accessibility.implicit_role)) {
                        a11yHtml += `<div style="margin-bottom:6px;"><strong>Rôle implicite (ARIA) :</strong> <code class="aria-role-pill">${escapeHtml(item.accessibility.implicit_role)}</code></div>`;
                    }
                    if (isValidValue(item.accessibility.notes)) {
                        a11yHtml += `<div style="color:#bdc3c7;">${escapeHtml(item.accessibility.notes)}</div>`;
                    }
                }
                if (a11yHtml) {
                    contentA11y.innerHTML = a11yHtml;
                    cardA11y.style.display = 'block';
                    hasExpert = true;
                } else {
                    cardA11y.style.display = 'none';
                    contentA11y.innerHTML = '';
                }
            }

            // Expert : Performance & SEO / Complexité
            if (cardPerf && listPerf) {
                const perfItems = item.performance_seo || item.performance_complexity || [];
                if (Array.isArray(perfItems) && perfItems.length > 0) {
                    listPerf.innerHTML = perfItems.map(p => `<li>${escapeHtml(p)}</li>`).join('');
                    cardPerf.style.display = 'block';
                    hasExpert = true;
                } else {
                    cardPerf.style.display = 'none';
                    listPerf.innerHTML = '';
                }
            }

            // Expert : Bonnes pratiques Python (pep8, typing_hint)
            if (cardBestPractices && contentBestPractices) {
                const bp = item.best_practices;
                let bpHtml = '';
                if (bp && typeof bp === 'object') {
                    if (isValidValue(bp.pep8)) {
                        bpHtml += `<div><strong>PEP 8 :</strong> ${escapeHtml(bp.pep8)}</div>`;
                    }
                    if (isValidValue(bp.typing_hint)) {
                        bpHtml += `<div style="margin-top:6px;"><strong>Type Hint :</strong> <code>${escapeHtml(bp.typing_hint)}</code></div>`;
                    }
                }
                if (bpHtml) {
                    contentBestPractices.innerHTML = bpHtml;
                    cardBestPractices.style.display = 'block';
                    hasExpert = true;
                } else {
                    cardBestPractices.style.display = 'none';
                    contentBestPractices.innerHTML = '';
                }
            }

            // Expert : Contenu autorisé (HTML)
            if (cardPermitted && contentPermitted) {
                if (isValidValue(item.permitted_content)) {
                    contentPermitted.textContent = item.permitted_content;
                    cardPermitted.style.display = 'block';
                    hasExpert = true;
                } else {
                    cardPermitted.style.display = 'none';
                    contentPermitted.textContent = '';
                }
            }

            // Expert : Exceptions Python
            if (cardExceptions && listExceptions) {
                if (Array.isArray(item.exceptions) && item.exceptions.length > 0) {
                    listExceptions.innerHTML = item.exceptions.map(ex => `<li><code>${escapeHtml(ex)}</code></li>`).join('');
                    cardExceptions.style.display = 'block';
                    hasExpert = true;
                } else {
                    cardExceptions.style.display = 'none';
                    listExceptions.innerHTML = '';
                }
            }

            if (inspectorAdviceGrid) {
                inspectorAdviceGrid.style.display = (hasUsageOrMistakes || hasExpert) ? 'grid' : 'none';
            }
            if (expertPanel) {
                expertPanel.style.display = hasExpert ? 'contents' : 'none';
            }
        }

        function renderFooter(item) {
            if (!inspectorFooterBar) return;
            let hasFooter = false;

            const relatedList = item.related_tags || item.related_items || [];
            if (blockRelated && listRelatedTags) {
                if (Array.isArray(relatedList) && relatedList.length > 0) {
                    blockRelated.style.display = 'flex';
                    listRelatedTags.innerHTML = '';
                    relatedList.forEach(rel => {
                        const btn = document.createElement('button');
                        btn.type = 'button';
                        btn.className = 'related-tag-chip';
                        const relName = typeof rel === 'string' ? rel : rel.name;
                        const relTarget = typeof rel === 'string' ? rel : (rel.target_id || rel.name);
                        btn.textContent = relName;
                        btn.title = `Consulter la fiche de ${relName}`;
                        btn.addEventListener('click', () => navigateToItem(relTarget, relName));
                        listRelatedTags.appendChild(btn);
                    });
                    hasFooter = true;
                } else {
                    blockRelated.style.display = 'none';
                    listRelatedTags.innerHTML = '';
                }
            }

            if (blockReferences && listReferences) {
                const refs = item.references;
                const refLinks = [];
                if (refs && typeof refs === 'object') {
                    Object.keys(refs).forEach(key => {
                        if (isValidValue(refs[key])) {
                            refLinks.push({
                                url: refs[key],
                                label: REF_LABELS[key] || `🔗 ${key.toUpperCase()} ↗`
                            });
                        }
                    });
                }

                if (refLinks.length > 0) {
                    blockReferences.style.display = 'flex';
                    listReferences.innerHTML = refLinks.map(r =>
                        `<a href="${escapeHtml(r.url)}" target="_blank" rel="noopener noreferrer" class="ref-link-btn">${r.label}</a>`
                    ).join('');
                    hasFooter = true;
                } else {
                    blockReferences.style.display = 'none';
                    listReferences.innerHTML = '';
                }
            }

            inspectorFooterBar.style.display = hasFooter ? 'flex' : 'none';
        }

        // ── Sélection d'un élément ──
        function selectTag(item, categoryName, activeBtn, subKey) {
            document.querySelectorAll('.tag-chip').forEach(b => b.classList.remove('active'));
            if (activeBtn) activeBtn.classList.add('active');

            const meta = (COURSE_META[courseKey] && COURSE_META[courseKey][subKey]) || {};
            const prefix = meta.itemLabel || '';

            if (inspectorName)  inspectorName.textContent = item.name || '';
            if (inspectorType)  inspectorType.textContent = item.type || 'Élément';
            if (inspectorCat)   inspectorCat.textContent  = categoryName || '';
            if (inspectorTitle) inspectorTitle.textContent = prefix ? `${prefix} ${item.name}` : item.name;
            if (inspectorDesc) {
                inspectorDesc.textContent = isValidValue(item.desc)
                    ? item.desc
                    : 'Documentation détaillée en cours de rédaction pour cet élément.';
            }

            renderStatusBadges(item);
            renderCompatibility(item);
            renderEntityCodes(item);
            renderSyntaxAndStructure(item);
            renderCodeAndPreview(item, subKey);
            renderDetailsTable(item);
            renderEvents(item);
            renderAdviceAndExpert(item);
            renderFooter(item);

            showInspector();
        }

        // ── Navigation croisée par ID ──
        function navigateToItem(targetId, targetName) {
            const cleanId = (targetId || '').replace(/[<>]/g, '').trim().toLowerCase();
            const cleanName = (targetName || '').replace(/[<>]/g, '').trim().toLowerCase();

            const entry = itemsById[cleanId] || itemsById[cleanName];
            if (!entry) return;

            if (entry.subKey && entry.subKey !== activeSubKey) {
                if (quickCategorySelect) quickCategorySelect.value = entry.subKey;
                renderSidebarContent(entry.subKey);
            }

            const refreshedEntry = itemsById[cleanId] || itemsById[cleanName];
            const targetBtn = refreshedEntry ? refreshedEntry.buttonElement : null;
            if (targetBtn) {
                const parentDetails = targetBtn.closest('details');
                if (parentDetails) parentDetails.open = true;
                selectTag(entry.item, entry.categoryName, targetBtn, entry.subKey);
                targetBtn.scrollIntoView({ behavior: 'smooth', block: 'center' });
            } else {
                selectTag(entry.item, entry.categoryName, null, entry.subKey);
            }
        }

        // ── Rendu de la barre latérale (polymorphe) ──
        function renderSidebarContent(subKey) {
            activeSubKey = subKey;
            categoriesContainer.innerHTML = '';
            currentItems = [];

            if (searchInput) searchInput.value = '';
            if (clearBtn) clearBtn.style.display = 'none';

            const meta = (COURSE_META[courseKey] && COURSE_META[courseKey][subKey]) || {};
            if (sidebarIcon && meta.icon)   sidebarIcon.textContent = meta.icon;
            if (sidebarTitle && meta.title) sidebarTitle.textContent = meta.title;
            if (searchInput && meta.placeholder) searchInput.placeholder = meta.placeholder;

            const dataArray = courseData[subKey];
            if (!Array.isArray(dataArray)) {
                if (tagCounter) tagCounter.textContent = '0 élément';
                return;
            }

            let totalCount = 0;

            dataArray.forEach((cat, index) => {
                const catTitle = getCategoryTitle(cat);
                const items = getCategoryItems(cat);
                totalCount += items.length;

                const details = document.createElement('details');
                details.className = 'tag-category';
                if (index === 0) details.open = true;

                const summary = document.createElement('summary');
                summary.className = 'category-summary';
                summary.innerHTML = `
                    <span class="cat-title">
                        <span class="cat-icon">${cat.icon || '🏷️'}</span>
                        <span class="cat-name">${escapeHtml(catTitle)}</span>
                    </span>
                    <span class="cat-badge">${items.length}</span>
                `;

                const tagList = document.createElement('div');
                tagList.className = 'tag-grid-list';

                items.forEach(item => {
                    const btn = document.createElement('button');
                    btn.type = 'button';
                    btn.className = 'tag-chip';
                    if (item.deprecated === true) {
                        btn.classList.add('is-deprecated');
                        btn.title = 'Élément obsolète (deprecated)';
                    }

                    const itemId = (item.id || item.name || '').toString().trim();
                    const keywordsStr = Array.isArray(item.keywords) ? item.keywords.join(' ') : '';
                    const searchFull = `${item.name || ''} ${itemId} ${item.character || ''} ${item.desc || ''} ${item.type || ''} ${keywordsStr}`.toLowerCase();

                    btn.setAttribute('data-name', searchFull);
                    btn.setAttribute('data-tag-id', itemId);

                    if (isValidValue(item.character)) {
                        btn.innerHTML = `<span>${escapeHtml(item.name)}</span> <strong style="color:#00f0ff; margin-left:4px;">${escapeHtml(item.character)}</strong>`;
                    } else {
                        btn.textContent = item.name;
                    }

                    // Mettre à jour la référence du bouton dans itemsById
                    const lookupKey = itemId.toLowerCase();
                    if (itemsById[lookupKey]) {
                        itemsById[lookupKey].buttonElement = btn;
                    }

                    btn.addEventListener('click', () => {
                        selectTag(item, catTitle, btn, subKey);
                    });

                    tagList.appendChild(btn);
                    currentItems.push({
                        element: btn,
                        name: searchFull,
                        categoryDetails: details
                    });
                });

                details.appendChild(summary);
                details.appendChild(tagList);
                categoriesContainer.appendChild(details);
            });

            if (tagCounter) {
                const unit = meta.unit || 'éléments';
                tagCounter.textContent = `${totalCount} ${unit}`;
            }
        }

        // ── Écoute du menu déroulant ──
        if (quickCategorySelect) {
            quickCategorySelect.addEventListener('change', (e) => {
                renderSidebarContent(e.target.value);
            });
        }

        // Initialisation
        renderSidebarContent(activeSubKey);

        // ── Filtrage en direct ──
        if (searchInput) {
            searchInput.addEventListener('input', (e) => {
                const query = e.target.value.trim().toLowerCase().replace(/[<>]/g, '');
                if (clearBtn) clearBtn.style.display = query ? 'block' : 'none';

                const allCategories = categoriesContainer.querySelectorAll('details.tag-category');

                if (!query) {
                    currentItems.forEach(item => {
                        item.element.style.display = '';
                        item.element.classList.remove('match-highlight');
                    });
                    allCategories.forEach(d => d.style.display = '');
                    return;
                }

                allCategories.forEach(details => {
                    let hasMatch = false;
                    const buttons = details.querySelectorAll('.tag-chip');
                    buttons.forEach(btn => {
                        const rawName = (btn.getAttribute('data-name') || btn.textContent).toLowerCase().replace(/[<>]/g, '');
                        if (rawName.includes(query)) {
                            btn.style.display = '';
                            btn.classList.add('match-highlight');
                            hasMatch = true;
                        } else {
                            btn.style.display = 'none';
                            btn.classList.remove('match-highlight');
                        }
                    });

                    if (hasMatch) {
                        details.open = true;
                        details.style.display = '';
                    } else {
                        details.style.display = 'none';
                    }
                });
            });
        }

        if (clearBtn && searchInput) {
            clearBtn.addEventListener('click', () => {
                searchInput.value = '';
                searchInput.dispatchEvent(new Event('input'));
                searchInput.focus();
            });
        }

        // ── Boutons Déplier / Replier tout ──
        if (btnExpandAll) {
            btnExpandAll.addEventListener('click', () => {
                categoriesContainer.querySelectorAll('details.tag-category').forEach(d => d.open = true);
            });
        }
        if (btnCollapseAll) {
            btnCollapseAll.addEventListener('click', () => {
                categoriesContainer.querySelectorAll('details.tag-category').forEach(d => d.open = false);
            });
        }

        // ── Onglets de code ──
        tabButtons.forEach(button => {
            button.addEventListener('click', () => {
                tabButtons.forEach(btn => btn.classList.remove('active'));
                tabPanes.forEach(pane => pane.classList.remove('active'));
                button.classList.add('active');
                const targetPane = document.getElementById(button.getAttribute('data-target'));
                if (targetPane) targetPane.classList.add('active');
            });
        });

        // ── Bouton Copier le code actif ──
        if (btnCopy) {
            btnCopy.addEventListener('click', () => {
                const activePane = document.querySelector('.tab-pane.active code');
                const codeToCopy = activePane ? activePane.textContent : (inspectorExample ? inspectorExample.textContent : '');
                if (!codeToCopy) return;

                navigator.clipboard.writeText(codeToCopy).then(() => {
                    const originalText = btnCopy.textContent;
                    btnCopy.textContent = '✅ Copié !';
                    btnCopy.classList.add('copied');
                    setTimeout(() => {
                        btnCopy.textContent = originalText;
                        btnCopy.classList.remove('copied');
                    }, 2000);
                }).catch(() => {
                    btnCopy.textContent = '❌ Erreur';
                });
            });
        }

        // ── Boutons de copie rapide pour entités HTML ──
        document.querySelectorAll('[data-copy-target]').forEach(copyBtn => {
            copyBtn.addEventListener('click', () => {
                const targetEl = document.getElementById(copyBtn.getAttribute('data-copy-target'));
                const text = targetEl ? targetEl.textContent : '';
                if (!text || text === '—') return;
                navigator.clipboard.writeText(text).then(() => {
                    const prev = copyBtn.textContent;
                    copyBtn.textContent = '✅';
                    setTimeout(() => { copyBtn.textContent = prev; }, 1500);
                });
            });
        });
    }

    global.CodePediaEngine = {
        init: initCourseEngine
    };
})(window);
