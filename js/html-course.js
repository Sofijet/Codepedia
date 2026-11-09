// ============================================================
// CodePedia - Moteur du Cours & Index Interactif (Balises, Attributs, Entités)
// ============================================================

document.addEventListener('DOMContentLoaded', () => {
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

    // ── Éléments de la fiche d'inspection ──
    const inspectorCard       = document.getElementById('tag-inspector');
    const introSection        = document.querySelector('.course-text-section');
    const btnBackCourse       = document.getElementById('btn-back-course');
    const inspectorName       = document.getElementById('inspector-name');
    const inspectorType       = document.getElementById('inspector-type');
    const inspectorCat        = document.getElementById('inspector-cat');
    const inspectorStatus     = document.getElementById('inspector-status');
    const inspectorVoid       = document.getElementById('inspector-void');
    const inspectorDisplay    = document.getElementById('inspector-display');
    const inspectorVersion    = document.getElementById('inspector-version');
    const inspectorTitle      = document.getElementById('inspector-title');
    const inspectorDesc       = document.getElementById('inspector-desc');

    // Compatibilité navigateurs (Baseline)
    const compatBox           = document.getElementById('inspector-compatibility-box');
    const compatChrome        = document.getElementById('compat-chrome');
    const compatEdge          = document.getElementById('compat-edge');
    const compatFirefox       = document.getElementById('compat-firefox');
    const compatSafari        = document.getElementById('compat-safari');

    // Syntaxe & Décomposition
    const inspectorSyntaxCard   = document.getElementById('inspector-syntax-card');
    const inspectorSyntaxCode   = document.getElementById('inspector-syntax-code');
    const inspectorStructureList= document.getElementById('inspector-structure-list');

    // Éditeur interactif (Playground)
    const inspectorExample    = document.getElementById('inspector-example');
    const inspectorExampleCss = document.getElementById('inspector-example-css');
    const inspectorExampleJs  = document.getElementById('inspector-example-js');
    const previewContent      = document.getElementById('inspector-preview-content');
    const btnCopy             = document.getElementById('btn-copy-code');

    // Attributs
    const inspectorAttributesCard   = document.getElementById('inspector-attributes-card');
    const inspectorAttributesContent= document.getElementById('inspector-attributes-content');
    const inspectorAttributes       = document.getElementById('inspector-attributes');

    // Événements JavaScript
    const inspectorEventsCard = document.getElementById('inspector-events-card');
    const inspectorEventsList = document.getElementById('inspector-events-list');

    // Grille de conseils
    const inspectorAdviceGrid = document.getElementById('inspector-advice-grid');
    const cardUsage           = document.getElementById('card-usage');
    const listUsage           = document.getElementById('list-usage');
    const cardA11y            = document.getElementById('card-a11y');
    const contentA11y         = document.getElementById('content-a11y');
    const cardPerf            = document.getElementById('card-perf');
    const listPerf            = document.getElementById('list-perf');
    const cardMistakes        = document.getElementById('card-mistakes');
    const listMistakes        = document.getElementById('list-mistakes');

    // Pied de fiche (balises associées & liens docs)
    const inspectorFooterBar  = document.getElementById('inspector-footer-bar');
    const blockRelated        = document.getElementById('block-related');
    const listRelatedTags     = document.getElementById('list-related-tags');
    const blockReferences     = document.getElementById('block-references');
    const listReferences     = document.getElementById('list-references');

    // ── Éléments des onglets de code ──
    const tabButtons          = document.querySelectorAll('.tab-button');
    const tabPanes            = document.querySelectorAll('.tab-pane');

    if (!categoriesContainer) return;

    // État courant pour la recherche et le filtrage
    let currentItems = [];

    // ────────────────────────────────────────────────────────
    // 1. GÉNÉRATEURS D'APERÇU VISUEL
    // ────────────────────────────────────────────────────────

    // Aperçu pour les balises HTML
    function generateTagPreview(tagName) {
        const cleanName = tagName.replace(/[<>]/g, '').trim().toLowerCase();

        switch (cleanName) {
            case 'header':
                return `<div style="background:#2c3e50; padding:12px; border-radius:6px; border-bottom:2px solid #42b983; text-align:center;">
                    <strong style="color:#42b983; font-size:1.1rem;">CodePedia Header</strong>
                    <div style="margin-top:6px; font-size:0.85rem; color:#bdc3c7;">Accueil • Cours • Exercices</div>
                </div>`;
            case 'nav':
                return `<nav style="background:#1e2b37; padding:10px 16px; border-radius:6px; display:flex; gap:12px;">
                    <span style="color:#42b983; font-weight:bold;">Home</span>
                    <span style="color:#bdc3c7;">HTML</span>
                    <span style="color:#bdc3c7;">CSS</span>
                    <span style="color:#bdc3c7;">JS</span>
                </nav>`;
            case 'main':
                return `<div style="background:#16222f; padding:14px; border:1px dashed #42b983; border-radius:6px;">
                    <span style="color:#42b983; font-weight:bold;">[ Contenu principal &lt;main&gt; ]</span>
                    <p style="margin:6px 0 0 0; color:#ecf0f1; font-size:0.9rem;">C'est ici que vit le contenu exclusif de la page.</p>
                </div>`;
            case 'footer':
                return `<footer style="background:#17222c; padding:12px; border-radius:6px; text-align:center; color:#95a5a6; font-size:0.85rem;">
                    © 2026 CodePedia — Tous droits réservés.
                </footer>`;
            case 'h1':
            case 'h1 à h6':
                return `<h1 style="color:#42b983; margin:0 0 4px 0; font-size:1.4rem;">Titre Principal h1</h1>
                        <h2 style="color:#5ff5d0; margin:0; font-size:1.1rem;">Sous-titre h2</h2>`;
            case 'p':
                return `<p style="color:#ecf0f1; margin:0; line-height:1.5;">Ceci est un paragraphe standard structuré par la balise <code>&lt;p&gt;</code>.</p>`;
            case 'button':
                return `<button style="background:#42b983; color:#1a252f; border:none; padding:8px 18px; border-radius:6px; font-weight:bold; cursor:pointer;">
                    Bouton Interactif
                </button>`;
            case 'input':
                return `<div style="display:flex; gap:8px; align-items:center;">
                    <input type="text" placeholder="Tapez du texte ici..." style="padding:8px 12px; background:#0d1217; border:1px solid #42b983; color:#fff; border-radius:6px; outline:none;">
                    <input type="checkbox" id="demo-check" checked style="accent-color:#42b983; width:18px; height:18px;">
                    <label for="demo-check" style="color:#ecf0f1; font-size:0.9rem;">Coché</label>
                </div>`;
            case 'progress':
                return `<div style="display:flex; align-items:center; gap:12px;">
                    <progress value="75" max="100" style="width:180px; height:18px; accent-color:#42b983;"></progress>
                    <span style="color:#42b983; font-weight:bold;">75%</span>
                </div>`;
            case 'details':
            case 'summary':
                return `<details style="background:#1e2b37; padding:10px 14px; border-radius:6px; border:1px solid #34495e;">
                    <summary style="cursor:pointer; color:#42b983; font-weight:bold;">Cliquez pour déplier</summary>
                    <p style="margin:8px 0 0 0; color:#bdc3c7; font-size:0.9rem;">Bravo ! Le contenu caché apparaît sans aucun JavaScript !</p>
                </details>`;
            case 'mark':
                return `<p style="color:#ecf0f1; margin:0;">Le mot clé <mark style="background:#ffeb3b; color:#1a252f; padding:2px 6px; border-radius:3px; font-weight:bold;">HTML5</mark> est surligné.</p>`;
            case 'blockquote':
                return `<blockquote style="border-left:4px solid #42b983; margin:0; padding:8px 14px; background:#1e2b37; color:#bdc3c7; font-style:italic;">
                    « Le pouvoir du Web est dans son universalité. »
                </blockquote>`;
            case 'table':
                return `<table style="width:100%; border-collapse:collapse; text-align:left; font-size:0.85rem;">
                    <thead><tr style="background:#202d3a; color:#42b983;"><th style="padding:6px 10px;">Langage</th><th style="padding:6px 10px;">Niveau</th></tr></thead>
                    <tbody><tr style="border-bottom:1px solid #2a3b4c;"><td style="padding:6px 10px; color:#fff;">HTML5</td><td style="padding:6px 10px; color:#5ff5d0;">Standard</td></tr></tbody>
                </table>`;
            case 'figure':
                return `<figure style="margin:0; text-align:center; background:#16222f; padding:10px; border-radius:6px;">
                    <div style="font-size:2rem;">🖼️</div>
                    <figcaption style="color:#bdc3c7; font-size:0.85rem; margin-top:4px;">Figure 1 : Exemple d'illustration avec légende.</figcaption>
                </figure>`;
            case 'a':
                return `<a href="#" onclick="return false;" style="color:#00f0ff; text-decoration:underline; font-weight:bold;">🔗 Visiter un lien hypertexte</a>`;
            case 'img':
                return `<div style="background:#16222f; padding:10px; border-radius:6px; text-align:center;">
                    <div style="font-size:2.2rem;">🖼️</div>
                    <div style="color:#42b983; font-size:0.85rem; margin-top:4px;">Rendu d'image avec balise &lt;img&gt;</div>
                </div>`;
            default:
                return `<div style="color:#bdc3c7; font-size:0.9rem; font-style:italic;">
                    Balise <strong>${tagName}</strong> : Son rendu dépend de son contexte d'intégration.
                </div>`;
        }
    }

    // Aperçu pour les attributs HTML
    function generateAttributePreview(attrName) {
        const n = attrName.toLowerCase().trim();
        switch (n) {
            case 'class':
                return `<div style="background:#1e2b37; padding:12px; border-radius:6px; font-size:0.9rem; color:#ecf0f1;">
                    <code style="color:#42b983;">&lt;div class="badge-special"&gt;</code>Élément stylé par sa classe<code style="color:#42b983;">&lt;/div&gt;</code>
                    <p style="margin:6px 0 0; color:#bdc3c7; font-size:0.82rem;">➤ Le sélecteur CSS <code>.badge-special</code> applique les styles correspondants.</p>
                </div>`;
            case 'id':
                return `<div style="background:#1e2b37; padding:12px; border-radius:6px; font-size:0.9rem; color:#ecf0f1;">
                    <code style="color:#42b983;">&lt;section id="intro"&gt;</code>Section unique<code style="color:#42b983;">&lt;/section&gt;</code>
                    <p style="margin:6px 0 0; color:#bdc3c7; font-size:0.82rem;">➤ Ancre URL : <code style="color:#00f0ff;">href="#intro"</code> ou en JS : <code style="color:#00f0ff;">document.getElementById('intro')</code></p>
                </div>`;
            case 'style':
                return `<p style="color:#42b983; font-weight:bold; margin:0; border-left:3px solid #00f0ff; padding-left:10px; background:#16222f; padding:8px 12px; border-radius:4px;">
                    Paragraphe avec style CSS inline : couleur verte, fond personnalisé.
                </p>`;
            case 'title':
                return `<div style="background:#1e2b37; padding:10px; border-radius:6px;">
                    <span title="Bulle d'aide infobulle (tooltip)" style="cursor:help; border-bottom:1px dashed #42b983; color:#5ff5d0;">
                        Passez votre curseur ici pour voir l'infobulle (attribut title) ℹ️
                    </span>
                </div>`;
            case 'hidden':
                return `<div style="background:#16222f; padding:10px; border-radius:6px;">
                    <p style="color:#e74c3c; margin:0; font-size:0.88rem;">⚠️ L'élément avec <code>hidden</code> est complètement masqué à l'écran.</p>
                </div>`;
            case 'placeholder':
                return `<input type="text" placeholder="Texte d'exemple indicatif..." style="padding:8px 12px; background:#0d1217; border:1px solid #42b983; color:#fff; border-radius:6px; outline:none; width:100%; box-sizing:border-box;">`;
            case 'href':
                return `<a href="#" onclick="return false;" style="color:#00f0ff; text-decoration:underline; font-weight:bold;">
                    🔗 Destination du lien définie avec href="https://..."
                </a>`;
            case 'src':
                return `<div style="background:#16222f; padding:10px; border-radius:6px; text-align:center;">
                    <div style="font-size:2rem;">📁 ➔ 🖼️</div>
                    <code style="color:#42b983; font-size:0.85rem;">&lt;img src="chemin/vers/image.png"&gt;</code>
                </div>`;
            case 'alt':
                return `<div style="background:#1e2b37; padding:10px; border-radius:6px; border:1px dashed #42b983; color:#bdc3c7; font-size:0.88rem; text-align:center;">
                    Texte alternatif d'accessibilité (lu par les lecteurs d'écran) :<br>
                    <strong style="color:#5ff5d0;">alt="Logo officiel de CodePedia"</strong>
                </div>`;
            case 'type':
                return `<div style="display:flex; gap:10px; flex-wrap:wrap;">
                    <input type="text" placeholder="type='text'" style="padding:6px 10px; background:#0d1217; border:1px solid #2e4153; color:#fff; border-radius:5px; font-size:0.82rem;">
                    <input type="password" value="12345" style="padding:6px 10px; background:#0d1217; border:1px solid #2e4153; color:#fff; border-radius:5px; font-size:0.82rem;">
                    <input type="color" value="#42b983" style="border:none; width:36px; height:32px; cursor:pointer;">
                </div>`;
            default:
                return `<div style="color:#bdc3c7; font-size:0.9rem; font-style:italic;">
                    Attribut <strong>${attrName}</strong> : Configure le comportement ou le style de l'élément cible.
                </div>`;
        }
    }

    // Aperçu pour les entités HTML
    function generateEntityPreview(entity) {
        return `<div style="display:flex; align-items:center; justify-content:space-around; background:#16222f; padding:14px; border-radius:8px; border:1px solid #28394a;">
            <div style="text-align:center;">
                <div style="font-size:2.8rem; color:#00f0ff; font-weight:bold; line-height:1;">${entity.character}</div>
                <span style="font-size:0.75rem; color:#bdc3c7; text-transform:uppercase;">Rendu visuel</span>
            </div>
            <div style="width:1px; height:45px; background:#28394a;"></div>
            <div style="text-align:center;">
                <code style="font-size:1.3rem; color:#42b983; font-weight:bold;">${entity.name}</code>
                <div style="font-size:0.75rem; color:#bdc3c7; margin-top:4px;">Code HTML source</div>
            </div>
        </div>`;
    }

    // ────────────────────────────────────────────────────────
    // 2. GESTION DE L'AFFICHAGE DE LA FICHE D'INSPECTION
    // ────────────────────────────────────────────────────────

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

    // ────────────────────────────────────────────────────────
    // 3. SÉLECTION ET AFFICHAGE D'UN ÉLÉMENT
    // ────────────────────────────────────────────────────────

    function escapeHtml(str) {
        if (!str) return '';
        return String(str)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#039;');
    }

    function resetInspectorTagSpecifics() {
        if (inspectorStatus)      inspectorStatus.style.display = 'none';
        if (inspectorVoid)        inspectorVoid.style.display = 'none';
        if (inspectorDisplay)     inspectorDisplay.style.display = 'none';
        if (inspectorVersion)     inspectorVersion.style.display = 'none';
        if (compatBox)            compatBox.style.display = 'none';
        if (inspectorSyntaxCard)  inspectorSyntaxCard.style.display = 'none';
        if (inspectorEventsCard)  inspectorEventsCard.style.display = 'none';
        if (inspectorAdviceGrid)  inspectorAdviceGrid.style.display = 'none';
        if (inspectorFooterBar)   inspectorFooterBar.style.display = 'none';
    }

    function navigateToTag(targetId, targetName) {
        if (typeof HTML_TAGS_CATEGORIES === 'undefined') return;

        if (quickCategorySelect && quickCategorySelect.value !== 'bal') {
            quickCategorySelect.value = 'bal';
            renderCategories('bal');
        }

        const cleanTargetId = (targetId || '').replace(/[<>]/g, '').trim().toLowerCase();
        const cleanTargetName = (targetName || '').replace(/[<>]/g, '').trim().toLowerCase();

        let foundTag = null;
        let foundCategoryName = '';

        for (const cat of HTML_TAGS_CATEGORIES) {
            if (!cat.tags) continue;
            for (const t of cat.tags) {
                const tId = (t.id || t.name.replace(/[<>]/g, '')).trim().toLowerCase();
                const tName = t.name.replace(/[<>]/g, '').trim().toLowerCase();
                if (tId === cleanTargetId || tName === cleanTargetName || tName === cleanTargetId) {
                    foundTag = t;
                    foundCategoryName = cat.name;
                    break;
                }
            }
            if (foundTag) break;
        }

        if (foundTag) {
            const allButtons = categoriesContainer.querySelectorAll('.tag-chip');
            let targetBtn = null;
            allButtons.forEach(btn => {
                const bName = btn.textContent.replace(/[<>]/g, '').trim().toLowerCase();
                const bId = (btn.getAttribute('data-tag-id') || '').toLowerCase();
                if (bName === cleanTargetName || bId === cleanTargetId) {
                    targetBtn = btn;
                }
            });

            if (targetBtn) {
                const parentDetails = targetBtn.closest('details');
                if (parentDetails) parentDetails.open = true;
                selectTag(foundTag, foundCategoryName, targetBtn);
                targetBtn.scrollIntoView({ behavior: 'smooth', block: 'center' });
            } else {
                selectTag(foundTag, foundCategoryName, null);
            }
        }
    }

    function selectTag(tag, categoryName, activeBtn) {
        document.querySelectorAll('.tag-chip').forEach(b => b.classList.remove('active'));
        if (activeBtn) activeBtn.classList.add('active');

        // Métadonnées principales
        if (inspectorName)  inspectorName.textContent = tag.name;
        if (inspectorType)  inspectorType.textContent = tag.type || 'Balise';
        if (inspectorCat)   inspectorCat.textContent  = categoryName;
        if (inspectorTitle) inspectorTitle.textContent= `La balise ${tag.name}`;
        if (inspectorDesc)  inspectorDesc.textContent = tag.desc || '';

        // Badges d'état rapides
        if (inspectorStatus) {
            if (tag.deprecated !== undefined) {
                inspectorStatus.style.display = 'inline-flex';
                if (tag.deprecated) {
                    inspectorStatus.textContent = 'Obsolète';
                    inspectorStatus.className = 'meta-pill pill-status deprecated';
                    inspectorStatus.style.borderColor = 'rgba(231,76,60,0.4)';
                    inspectorStatus.style.color = '#e74c3c';
                } else {
                    inspectorStatus.textContent = 'Standard';
                    inspectorStatus.className = 'meta-pill pill-status standard';
                    inspectorStatus.style.borderColor = '';
                    inspectorStatus.style.color = '';
                }
            } else {
                inspectorStatus.style.display = 'none';
            }
        }

        if (inspectorVoid) {
            if (tag.is_void !== undefined) {
                inspectorVoid.style.display = 'inline-flex';
                inspectorVoid.textContent = tag.is_void ? 'Orpheline' : 'Paire';
            } else if (tag.type && tag.type.toLowerCase().includes('orpheline')) {
                inspectorVoid.style.display = 'inline-flex';
                inspectorVoid.textContent = 'Orpheline';
            } else if (tag.type && tag.type.toLowerCase().includes('paire')) {
                inspectorVoid.style.display = 'inline-flex';
                inspectorVoid.textContent = 'Paire';
            } else {
                inspectorVoid.style.display = 'none';
            }
        }

        if (inspectorDisplay) {
            if (tag.display_default) {
                inspectorDisplay.style.display = 'inline-flex';
                inspectorDisplay.textContent = `display: ${tag.display_default}`;
            } else {
                inspectorDisplay.style.display = 'none';
            }
        }

        if (inspectorVersion) {
            if (tag.introduced_in) {
                inspectorVersion.style.display = 'inline-flex';
                inspectorVersion.textContent = tag.introduced_in;
            } else {
                inspectorVersion.style.display = 'none';
            }
        }

        // Compatibilité navigateurs (Baseline)
        if (compatBox) {
            compatBox.style.display = 'block';
            if (tag.compatibility) {
                if (compatChrome)  compatChrome.textContent  = tag.compatibility.chrome ? `${tag.compatibility.chrome}+` : '1.0+';
                if (compatEdge)    compatEdge.textContent    = tag.compatibility.edge ? `${tag.compatibility.edge}+` : '12.0+';
                if (compatFirefox) compatFirefox.textContent = tag.compatibility.firefox ? `${tag.compatibility.firefox}+` : '1.0+';
                if (compatSafari)  compatSafari.textContent  = tag.compatibility.safari ? `${tag.compatibility.safari}+` : '1.0+';
            } else {
                if (compatChrome)  compatChrome.textContent  = '1.0+';
                if (compatEdge)    compatEdge.textContent    = '12.0+';
                if (compatFirefox) compatFirefox.textContent = '1.0+';
                if (compatSafari)  compatSafari.textContent  = '1.0+';
            }
        }

        // Décomposition de la syntaxe & Anatomie
        if (inspectorSyntaxCard) {
            if (tag.syntax || (Array.isArray(tag.structure) && tag.structure.length > 0)) {
                inspectorSyntaxCard.style.display = 'block';
                if (inspectorSyntaxCode) {
                    inspectorSyntaxCode.textContent = tag.syntax || tag.name;
                }
                if (inspectorStructureList) {
                    if (Array.isArray(tag.structure) && tag.structure.length > 0) {
                        inspectorStructureList.style.display = 'flex';
                        inspectorStructureList.innerHTML = tag.structure.map(s => `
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
            } else {
                inspectorSyntaxCard.style.display = 'none';
            }
        }

        // Éditeur Interactif (Playground)
        const cleanName = tag.name.replace(/[<>]/g, '').trim().split(' ')[0];

        // Code HTML
        let htmlCode = '';
        if (tag.interactive_playground && tag.interactive_playground.html) {
            htmlCode = tag.interactive_playground.html;
        } else {
            htmlCode = tag.example || `<${cleanName}>\n  <!-- Contenu -->\n</${cleanName}>`;
        }
        if (inspectorExample) inspectorExample.textContent = htmlCode;

        // Code CSS
        let cssCode = '';
        if (tag.interactive_playground && tag.interactive_playground.css && tag.interactive_playground.css !== 'none') {
            cssCode = tag.interactive_playground.css;
        } else {
            cssCode = `${cleanName} {\n  /* Style suggéré pour <${cleanName}> */\n  display: ${tag.display_default || 'block'};\n  color: #42b983;\n}`;
        }
        if (inspectorExampleCss) inspectorExampleCss.textContent = cssCode;

        // Code JS
        let jsCode = '';
        if (tag.interactive_playground && tag.interactive_playground.js && tag.interactive_playground.js !== 'none') {
            jsCode = tag.interactive_playground.js;
        } else {
            jsCode = `// Sélectionner l'élément <${cleanName}>\nconst element = document.querySelector('${cleanName}');\nconsole.log(element);`;
        }
        if (inspectorExampleJs) inspectorExampleJs.textContent = jsCode;

        // Rendu visuel interactif en direct
        if (previewContent) {
            if (tag.interactive_playground && tag.interactive_playground.html) {
                let pContent = tag.interactive_playground.html;
                if (tag.interactive_playground.css && tag.interactive_playground.css !== 'none') {
                    pContent = `<style>${tag.interactive_playground.css}</style>` + pContent;
                }
                previewContent.innerHTML = pContent;
            } else {
                previewContent.innerHTML = generateTagPreview(tag.name);
            }
        }

        // Tableau ou résumé des Attributs & Paramètres
        if (inspectorAttributesCard && inspectorAttributesContent) {
            inspectorAttributesCard.style.display = 'block';
            if (Array.isArray(tag.attributes) && tag.attributes.length > 0) {
                inspectorAttributesContent.innerHTML = `
                    <table class="inspector-attributes-table">
                        <thead>
                            <tr>
                                <th>Attribut</th>
                                <th>Obligation</th>
                                <th>Type attendu</th>
                                <th>Description & Rôle</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${tag.attributes.map(attr => `
                                <tr>
                                    <td><code class="attr-code-pill">${escapeHtml(attr.name)}</code></td>
                                    <td><span class="${attr.required ? 'attr-badge-required' : 'attr-badge-optional'}">${attr.required ? 'Obligatoire' : 'Optionnel'}</span></td>
                                    <td><span class="attr-type-pill">${escapeHtml(attr.type || 'Texte')}</span></td>
                                    <td>${escapeHtml(attr.desc || '')}</td>
                                </tr>
                            `).join('')}
                        </tbody>
                    </table>
                `;
            } else if (typeof tag.attributes === 'string' && tag.attributes.trim() !== '') {
                inspectorAttributesContent.innerHTML = `
                    <div class="inspector-meta" id="inspector-attributes-legacy">
                        <span class="meta-label">Attributs :</span>
                        <code id="inspector-attributes" class="meta-value">${escapeHtml(tag.attributes)}</code>
                    </div>
                `;
            } else {
                inspectorAttributesContent.innerHTML = `
                    <p style="color:#8899a6; font-size:0.88rem; margin:0; font-style:italic;">
                        Cette balise utilise principalement les attributs globaux (<code>class</code>, <code>id</code>, <code>style</code>, <code>title</code>, etc.).
                    </p>
                `;
            }
        }

        // Événements JavaScript courants
        if (inspectorEventsCard && inspectorEventsList) {
            if (Array.isArray(tag.common_events) && tag.common_events.length > 0) {
                inspectorEventsCard.style.display = 'block';
                inspectorEventsList.innerHTML = tag.common_events.map(evt => `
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

        // Grille de conseils (Usage, Accessibilité, SEO, Pièges)
        if (inspectorAdviceGrid) {
            let hasAnyAdvice = false;

            // Bonnes pratiques d'utilisation
            if (cardUsage && listUsage) {
                if (Array.isArray(tag.usage) && tag.usage.length > 0) {
                    listUsage.innerHTML = tag.usage.map(u => `<li>${escapeHtml(u)}</li>`).join('');
                    cardUsage.style.display = 'block';
                    hasAnyAdvice = true;
                } else {
                    cardUsage.style.display = 'none';
                    listUsage.innerHTML = '';
                }
            }

            // Accessibilité
            if (cardA11y && contentA11y) {
                if (tag.accessibility) {
                    let a11yHtml = '';
                    if (typeof tag.accessibility === 'string') {
                        a11yHtml = `<p style="margin:4px 0 0;">${escapeHtml(tag.accessibility)}</p>`;
                    } else {
                        if (tag.accessibility.implicit_role) {
                            a11yHtml += `<div style="margin-bottom:6px;"><strong>Rôle implicite (ARIA) :</strong> <code style="color:#00f0ff; background:#10171f; padding:2px 6px; border-radius:4px;">${escapeHtml(tag.accessibility.implicit_role)}</code></div>`;
                        }
                        if (tag.accessibility.notes) {
                            a11yHtml += `<div style="color:#bdc3c7;">${escapeHtml(tag.accessibility.notes)}</div>`;
                        }
                    }
                    contentA11y.innerHTML = a11yHtml;
                    cardA11y.style.display = 'block';
                    hasAnyAdvice = true;
                } else {
                    cardA11y.style.display = 'none';
                    contentA11y.innerHTML = '';
                }
            }

            // Performance & SEO
            if (cardPerf && listPerf) {
                if (Array.isArray(tag.performance_seo) && tag.performance_seo.length > 0) {
                    listPerf.innerHTML = tag.performance_seo.map(p => `<li>${escapeHtml(p)}</li>`).join('');
                    cardPerf.style.display = 'block';
                    hasAnyAdvice = true;
                } else {
                    cardPerf.style.display = 'none';
                    listPerf.innerHTML = '';
                }
            }

            // Erreurs courantes
            if (cardMistakes && listMistakes) {
                if (Array.isArray(tag.common_mistakes) && tag.common_mistakes.length > 0) {
                    listMistakes.innerHTML = tag.common_mistakes.map(m => `<li>${escapeHtml(m)}</li>`).join('');
                    cardMistakes.style.display = 'block';
                    hasAnyAdvice = true;
                } else {
                    cardMistakes.style.display = 'none';
                    listMistakes.innerHTML = '';
                }
            }

            inspectorAdviceGrid.style.display = hasAnyAdvice ? 'grid' : 'none';
        }

        // Pied de fiche (Balises associées & Références)
        if (inspectorFooterBar) {
            let hasFooter = false;

            if (blockRelated && listRelatedTags) {
                if (Array.isArray(tag.related_tags) && tag.related_tags.length > 0) {
                    blockRelated.style.display = 'flex';
                    listRelatedTags.innerHTML = '';
                    tag.related_tags.forEach(rel => {
                        const btn = document.createElement('button');
                        btn.type = 'button';
                        btn.className = 'related-tag-chip';
                        const relName = typeof rel === 'string' ? rel : rel.name;
                        const relTarget = typeof rel === 'string' ? rel : (rel.target_id || rel.name);
                        btn.textContent = relName;
                        btn.title = `Consulter la fiche de ${relName}`;
                        btn.addEventListener('click', () => {
                            navigateToTag(relTarget, relName);
                        });
                        listRelatedTags.appendChild(btn);
                    });
                    hasFooter = true;
                } else {
                    blockRelated.style.display = 'none';
                    listRelatedTags.innerHTML = '';
                }
            }

            if (blockReferences && listReferences) {
                if (tag.references && (tag.references.mdn || tag.references.whatwg)) {
                    blockReferences.style.display = 'flex';
                    listReferences.innerHTML = '';
                    if (tag.references.mdn) {
                        const mdnLink = document.createElement('a');
                        mdnLink.href = tag.references.mdn;
                        mdnLink.target = '_blank';
                        mdnLink.rel = 'noopener noreferrer';
                        mdnLink.className = 'ref-link-btn';
                        mdnLink.innerHTML = '📘 MDN Web Docs ↗';
                        listReferences.appendChild(mdnLink);
                    }
                    if (tag.references.whatwg) {
                        const whatwgLink = document.createElement('a');
                        whatwgLink.href = tag.references.whatwg;
                        whatwgLink.target = '_blank';
                        whatwgLink.rel = 'noopener noreferrer';
                        whatwgLink.className = 'ref-link-btn';
                        whatwgLink.innerHTML = '🌐 Spécification WHATWG ↗';
                        listReferences.appendChild(whatwgLink);
                    }
                    hasFooter = true;
                } else {
                    blockReferences.style.display = 'none';
                    listReferences.innerHTML = '';
                }
            }

            inspectorFooterBar.style.display = hasFooter ? 'flex' : 'none';
        }

        showInspector();
    }

    function selectAttribute(attr, categoryName, activeBtn) {
        resetInspectorTagSpecifics();
        document.querySelectorAll('.tag-chip').forEach(b => b.classList.remove('active'));
        if (activeBtn) activeBtn.classList.add('active');

        if (inspectorName)       inspectorName.textContent = attr.name;
        if (inspectorType)       inspectorType.textContent = 'Attribut HTML5';
        if (inspectorCat)        inspectorCat.textContent  = categoryName;
        if (inspectorTitle)      inspectorTitle.textContent= `L'attribut ${attr.name}`;
        if (inspectorDesc)       inspectorDesc.textContent = attr.desc;

        if (inspectorAttributesCard && inspectorAttributesContent) {
            inspectorAttributesCard.style.display = 'block';
            inspectorAttributesContent.innerHTML = `
                <div class="inspector-meta" id="inspector-attributes-legacy">
                    <span class="meta-label">Portée :</span>
                    <span class="meta-value" style="color:#00f0ff;">S'applique aux éléments HTML compatibles</span>
                </div>
            `;
        }

        if (inspectorExample) {
            inspectorExample.textContent = attr.example || `<element ${attr.name}="valeur">...</element>`;
        }

        if (inspectorExampleCss) {
            inspectorExampleCss.textContent = `/* Cibler les éléments possédant l'attribut ${attr.name} */\n[${attr.name}] {\n  border: 1px solid #42b983;\n}`;
        }

        if (inspectorExampleJs) {
            inspectorExampleJs.textContent = `// Manipuler l'attribut en JavaScript\nconst el = document.querySelector('[${attr.name}]');\nconst val = el ? el.getAttribute('${attr.name}') : null;\nconsole.log('Valeur de ${attr.name} :', val);`;
        }

        if (previewContent) {
            previewContent.innerHTML = generateAttributePreview(attr.name);
        }

        showInspector();
    }

    function selectEntity(entity, categoryName, activeBtn) {
        resetInspectorTagSpecifics();
        document.querySelectorAll('.tag-chip').forEach(b => b.classList.remove('active'));
        if (activeBtn) activeBtn.classList.add('active');

        if (inspectorName)       inspectorName.textContent = entity.name;
        if (inspectorType)       inspectorType.textContent = `Entité (${entity.character})`;
        if (inspectorCat)        inspectorCat.textContent  = categoryName;
        if (inspectorTitle)      inspectorTitle.textContent= `L'entité ${entity.name} — « ${entity.character} »`;
        if (inspectorDesc)       inspectorDesc.textContent = entity.desc;

        if (inspectorAttributesCard && inspectorAttributesContent) {
            inspectorAttributesCard.style.display = 'block';
            inspectorAttributesContent.innerHTML = `
                <div class="inspector-meta" id="inspector-attributes-legacy">
                    <span class="meta-label">Caractère rendu :</span>
                    <span class="meta-value" style="color:#00f0ff; font-weight:bold; font-size:1.1rem;">${escapeHtml(entity.character)}</span>
                    <span class="meta-label" style="margin-left:14px;">Code HTML :</span>
                    <code class="meta-value" style="color:#42b983;">${escapeHtml(entity.name)}</code>
                </div>
            `;
        }

        if (inspectorExample) {
            inspectorExample.textContent = `<p>Symbole : <strong>${entity.name}</strong></p>\n<!-- Affiché à l'écran : ${entity.character} -->`;
        }

        if (inspectorExampleCss) {
            inspectorExampleCss.textContent = `/* Style pour les caractères spéciaux */\n.symbole {\n  font-size: 1.5rem;\n  color: #00f0ff;\n}`;
        }

        if (inspectorExampleJs) {
            inspectorExampleJs.textContent = `// Insérer l'entité en JavaScript\ndocument.body.innerHTML += '<p>${entity.name}</p>';`;
        }

        if (previewContent) {
            previewContent.innerHTML = generateEntityPreview(entity);
        }

        showInspector();
    }

    // ────────────────────────────────────────────────────────
    // 4. RENDU DYNAMIQUE DU MENU SELON LA CATÉGORIE CHOISIE
    // ────────────────────────────────────────────────────────

    function renderCategories(mode) {
        categoriesContainer.innerHTML = '';
        currentItems = [];

        // Réinitialiser la recherche
        if (searchInput) searchInput.value = '';
        if (clearBtn) clearBtn.style.display = 'none';

        if (mode === 'bal') {
            // MODE : BALISES HTML5
            if (sidebarIcon)  sidebarIcon.textContent  = '📚';
            if (sidebarTitle) sidebarTitle.textContent = 'Balises HTML5';
            if (searchInput)  searchInput.placeholder  = 'Filtrer une balise (ex: video, p)...';

            if (typeof HTML_TAGS_CATEGORIES !== 'undefined') {
                let totalTags = 0;

                HTML_TAGS_CATEGORIES.forEach((cat, index) => {
                    const tagCount = (cat.tags && cat.tags.length) || 0;
                    totalTags += tagCount;

                    const details = document.createElement('details');
                    details.className = 'tag-category';
                    if (index === 0) details.open = true;

                    const summary = document.createElement('summary');
                    summary.className = 'category-summary';
                    summary.innerHTML = `
                        <span class="cat-title">
                            <span class="cat-icon">${cat.icon || '🏷️'}</span>
                            <span class="cat-name">${cat.name}</span>
                        </span>
                        <span class="cat-badge">${tagCount}</span>
                    `;

                    const tagList = document.createElement('div');
                    tagList.className = 'tag-grid-list';

                    if (cat.tags) {
                        cat.tags.forEach(tag => {
                            const btn = document.createElement('button');
                            btn.type = 'button';
                            btn.className = 'tag-chip';
                            const tagId = tag.id || tag.name.replace(/[<>]/g, '').trim();
                            const searchKeywords = Array.isArray(tag.keywords) ? tag.keywords.join(' ') : '';
                            const searchFull = `${tag.name} ${tagId} ${tag.desc || ''} ${tag.type || ''} ${searchKeywords}`.toLowerCase();
                            btn.setAttribute('data-name', searchFull);
                            btn.setAttribute('data-tag-id', tagId);
                            btn.textContent = tag.name;

                            btn.addEventListener('click', () => {
                                selectTag(tag, cat.name, btn);
                            });

                            tagList.appendChild(btn);
                            currentItems.push({
                                element: btn,
                                name: searchFull,
                                categoryDetails: details
                            });
                        });
                    }

                    details.appendChild(summary);
                    details.appendChild(tagList);
                    categoriesContainer.appendChild(details);
                });

                if (tagCounter) tagCounter.textContent = `${totalTags} balises`;
            }

        } else if (mode === 'att') {
            // MODE : ATTRIBUTS HTML5
            if (sidebarIcon)  sidebarIcon.textContent  = '🔧';
            if (sidebarTitle) sidebarTitle.textContent = 'Attributs HTML5';
            if (searchInput)  searchInput.placeholder  = 'Filtrer un attribut (ex: class, href)...';

            if (typeof HTML_ATTRIBUTES_CATEGORIES !== 'undefined') {
                let totalAttrs = 0;

                HTML_ATTRIBUTES_CATEGORIES.forEach((cat, index) => {
                    const items = cat.attributes || cat.tags || [];
                    totalAttrs += items.length;

                    const details = document.createElement('details');
                    details.className = 'tag-category';
                    if (index === 0) details.open = true;

                    const summary = document.createElement('summary');
                    summary.className = 'category-summary';
                    summary.innerHTML = `
                        <span class="cat-title">
                            <span class="cat-icon">${cat.icon || '⚙️'}</span>
                            <span class="cat-name">${cat.name}</span>
                        </span>
                        <span class="cat-badge">${items.length}</span>
                    `;

                    const tagList = document.createElement('div');
                    tagList.className = 'tag-grid-list';

                    items.forEach(attr => {
                        const btn = document.createElement('button');
                        btn.type = 'button';
                        btn.className = 'tag-chip';
                        btn.setAttribute('data-name', attr.name);
                        btn.textContent = attr.name;

                        btn.addEventListener('click', () => {
                            selectAttribute(attr, cat.name, btn);
                        });

                        tagList.appendChild(btn);
                        currentItems.push({
                            element: btn,
                            name: attr.name,
                            categoryDetails: details
                        });
                    });

                    details.appendChild(summary);
                    details.appendChild(tagList);
                    categoriesContainer.appendChild(details);
                });

                if (tagCounter) tagCounter.textContent = `${totalAttrs} attributs`;
            }

        } else if (mode === 'elt') {
            // MODE : ENTITÉS & SYMBOLES HTML
            if (sidebarIcon)  sidebarIcon.textContent  = '🔣';
            if (sidebarTitle) sidebarTitle.textContent = 'Entités & Symboles';
            if (searchInput)  searchInput.placeholder  = 'Filtrer une entité (ex: copy, euro)...';

            if (typeof HTML_ENTITIES !== 'undefined') {
                let totalEntities = 0;

                HTML_ENTITIES.forEach((cat, index) => {
                    const items = cat.entities || [];
                    totalEntities += items.length;

                    const details = document.createElement('details');
                    details.className = 'tag-category';
                    if (index === 0) details.open = true;

                    const summary = document.createElement('summary');
                    summary.className = 'category-summary';
                    summary.innerHTML = `
                        <span class="cat-title">
                            <span class="cat-icon">✨</span>
                            <span class="cat-name">${cat.category || cat.name || 'Entités'}</span>
                        </span>
                        <span class="cat-badge">${items.length}</span>
                    `;

                    const tagList = document.createElement('div');
                    tagList.className = 'tag-grid-list';

                    items.forEach(entity => {
                        const btn = document.createElement('button');
                        btn.type = 'button';
                        btn.className = 'tag-chip';
                        btn.setAttribute('data-name', `${entity.name} ${entity.character}`);
                        btn.innerHTML = `<span>${entity.name}</span> <strong style="color:#00f0ff; margin-left:4px;">${entity.character}</strong>`;

                        btn.addEventListener('click', () => {
                            selectEntity(entity, cat.category, btn);
                        });

                        tagList.appendChild(btn);
                        currentItems.push({
                            element: btn,
                            name: `${entity.name} ${entity.character} ${entity.desc}`,
                            categoryDetails: details
                        });
                    });

                    details.appendChild(summary);
                    details.appendChild(tagList);
                    categoriesContainer.appendChild(details);
                });

                if (tagCounter) tagCounter.textContent = `${totalEntities} entités`;
            }
        }
    }

    // ────────────────────────────────────────────────────────
    // 5. ÉCOUTE DU CHANGEMENT DE SÉLECTION DANS LE MENU PRINCIPAL
    // ────────────────────────────────────────────────────────
    if (quickCategorySelect) {
        quickCategorySelect.addEventListener('change', (event) => {
            const selectedValue = event.target.value;
            renderCategories(selectedValue);
        });
    }

    // Initialisation au chargement de la page avec la valeur par défaut
    const initialMode = quickCategorySelect ? quickCategorySelect.value : 'bal';
    renderCategories(initialMode);

    // ────────────────────────────────────────────────────────
    // 6. FILTRAGE EN DIRECT
    // ────────────────────────────────────────────────────────
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            const query = e.target.value.trim().toLowerCase().replace(/[<>]/g, '');

            if (clearBtn) {
                clearBtn.style.display = query ? 'block' : 'none';
            }

            const allCategories = categoriesContainer.querySelectorAll('details.tag-category');

            if (!query) {
                currentItems.forEach(item => {
                    item.element.style.display = '';
                    item.element.classList.remove('match-highlight');
                });
                allCategories.forEach(details => details.style.display = '');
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

    if (clearBtn) {
        clearBtn.addEventListener('click', () => {
            searchInput.value = '';
            searchInput.dispatchEvent(new Event('input'));
            searchInput.focus();
        });
    }

    // ────────────────────────────────────────────────────────
    // 7. BOUTONS DÉPLIER / REPLIER TOUT
    // ────────────────────────────────────────────────────────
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

    // ────────────────────────────────────────────────────────
    // 8. ONGLETS DE CODE (HTML / CSS / JS)
    // ────────────────────────────────────────────────────────
    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            tabButtons.forEach(btn => btn.classList.remove('active'));
            tabPanes.forEach(pane => pane.classList.remove('active'));

            button.classList.add('active');
            const targetId = button.getAttribute('data-target');
            const targetPane = document.getElementById(targetId);
            if (targetPane) {
                targetPane.classList.add('active');
            }
        });
    });

    // ────────────────────────────────────────────────────────
    // 9. BOUTON COPIER LE CODE ACTIF
    // ────────────────────────────────────────────────────────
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
});

