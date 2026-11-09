// ============================================================
// CodePedia - Moteur du Cours & Lexique Interactif JavaScript
// ============================================================

document.addEventListener('DOMContentLoaded', () => {
    // ── Éléments de la barre latérale ──
    const quickCategorySelect = document.getElementById('quick-tag-select');
    const categoriesContainer = document.getElementById('categories-container');
    const searchInput         = document.getElementById('tag-search');
    const clearBtn            = document.getElementById('search-clear');
    const btnExpandAll        = document.getElementById('btn-expand-all');
    const btnCollapseAll      = document.getElementById('btn-collapse-all');
    const tagCounter          = document.getElementById('tag-counter');

    // ── Éléments de l'inspecteur ──
    const inspectorCard       = document.getElementById('tag-inspector');
    const introSection        = document.querySelector('.course-text-section');
    const inspectorName       = document.getElementById('inspector-name');
    const inspectorType       = document.getElementById('inspector-type');
    const inspectorCat        = document.getElementById('inspector-cat');
    const inspectorTitle      = document.getElementById('inspector-title');
    const inspectorDesc       = document.getElementById('inspector-desc');
    const inspectorExample    = document.getElementById('inspector-example');
    const inspectorAttributes = document.getElementById('inspector-attributes');
    const previewContent      = document.getElementById('inspector-preview-content');
    const btnCopy             = document.getElementById('btn-copy-code');
    const btnBackCourse       = document.getElementById('btn-back-course');

    if (btnBackCourse) {
        btnBackCourse.addEventListener('click', () => {
            if (inspectorCard) inspectorCard.hidden = true;
            if (introSection) introSection.style.display = 'flex';
            document.querySelectorAll('.tag-chip').forEach(b => b.classList.remove('active'));
            if (introSection) {
                introSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    }

    if (!categoriesContainer || typeof JS_COURSE_DATA === 'undefined') return;

    let currentItems = [];

    // ────────────────────────────────────────────────────────
    // 1. APERÇU INTERACTIF JAVASCRIPT
    // ────────────────────────────────────────────────────────
    function generateJsPreview(item) {
        return `<div style="background:#131c26; padding:16px; border-radius:8px; border:1px solid #253749;">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;">
                <span style="color:#00f0ff; font-weight:bold; font-size:1.05rem;">⚡ Résultat / Comportement :</span>
                <span style="font-size:0.75rem; background:#1e2d3d; color:#42b983; padding:2px 8px; border-radius:4px; font-weight:600;">${item.type}</span>
            </div>
            <div style="background:#0b1117; padding:10px 14px; border-radius:6px; font-family:'Consolas', monospace; font-size:0.86rem; color:#e4edf4; border-left:3px solid #f7df1e;">
                <div style="color:#f7df1e; font-weight:bold; margin-bottom:4px;">Syntaxe :</div>
                <code>${item.syntax}</code>
            </div>
            <div style="margin-top:10px; font-size:0.84rem; color:#bdc3c7;">
                <strong>Paramètres / Détails :</strong> <span style="color:#5ff5d0;">${item.params || 'Aucun'}</span>
            </div>
        </div>`;
    }

    // ────────────────────────────────────────────────────────
    // 2. SÉLECTION D'UN ÉLÉMENT JS
    // ────────────────────────────────────────────────────────
    function selectJsItem(item, categoryName, activeBtn) {
        document.querySelectorAll('.tag-chip').forEach(b => b.classList.remove('active'));
        if (activeBtn) activeBtn.classList.add('active');

        if (inspectorName)       inspectorName.textContent = item.name;
        if (inspectorType)       inspectorType.textContent = item.type;
        if (inspectorCat)        inspectorCat.textContent  = categoryName;
        if (inspectorTitle)      inspectorTitle.textContent= `${item.name}`;
        if (inspectorDesc)       inspectorDesc.textContent = item.desc;
        if (inspectorExample)    inspectorExample.textContent = item.example;
        if (inspectorAttributes) inspectorAttributes.textContent = item.params || 'Aucun paramètre';

        if (previewContent) {
            previewContent.innerHTML = generateJsPreview(item);
        }

        if (inspectorCard) {
            inspectorCard.hidden = false;
            inspectorCard.classList.remove('pulse-highlight');
            void inspectorCard.offsetWidth;
            inspectorCard.classList.add('pulse-highlight');

            if (window.innerWidth <= 950) {
                inspectorCard.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        }
        if (introSection) {
            introSection.style.display = 'none';
        }
    }

    // ────────────────────────────────────────────────────────
    // 3. RENDU DES CATÉGORIES SELON LE MENU
    // ────────────────────────────────────────────────────────
    function renderJsCategories(mode) {
        categoriesContainer.innerHTML = '';
        currentItems = [];

        if (searchInput) searchInput.value = '';
        if (clearBtn) clearBtn.style.display = 'none';

        const categories = JS_COURSE_DATA[mode] || [];
        let totalCount = 0;

        categories.forEach((cat, index) => {
            const items = cat.items || [];
            totalCount += items.length;

            const details = document.createElement('details');
            details.className = 'tag-category';
            if (index === 0) details.open = true;

            const summary = document.createElement('summary');
            summary.className = 'category-summary';
            summary.innerHTML = `
                <span class="cat-title">
                    <span class="cat-icon">${cat.icon || '📜'}</span>
                    <span class="cat-name">${cat.name}</span>
                </span>
                <span class="cat-badge">${items.length}</span>
            `;

            const tagList = document.createElement('div');
            tagList.className = 'tag-grid-list';

            items.forEach(item => {
                const btn = document.createElement('button');
                btn.type = 'button';
                btn.className = 'tag-chip';
                btn.setAttribute('data-name', item.name);
                btn.textContent = item.name;

                btn.addEventListener('click', () => {
                    selectJsItem(item, cat.name, btn);
                });

                tagList.appendChild(btn);
                currentItems.push({
                    element: btn,
                    name: `${item.name} ${item.desc}`,
                    categoryDetails: details
                });
            });

            details.appendChild(summary);
            details.appendChild(tagList);
            categoriesContainer.appendChild(details);
        });

        if (tagCounter) {
            tagCounter.textContent = `${totalCount} éléments`;
        }
    }

    // ────────────────────────────────────────────────────────
    // 4. ÉCOUTE DU CHANGEMENT DE SÉLECTION
    // ────────────────────────────────────────────────────────
    if (quickCategorySelect) {
        quickCategorySelect.addEventListener('change', (e) => {
            renderJsCategories(e.target.value);
        });
    }

    // Rendu initial
    const initialMode = quickCategorySelect ? quickCategorySelect.value : 'keyword';
    renderJsCategories(initialMode);

    // ────────────────────────────────────────────────────────
    // 5. RECHERCHE EN DIRECT
    // ────────────────────────────────────────────────────────
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            const query = e.target.value.trim().toLowerCase();

            if (clearBtn) clearBtn.style.display = query ? 'block' : 'none';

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
                    const rawName = (btn.getAttribute('data-name') || btn.textContent).toLowerCase();
                    if (rawName.includes(query)) {
                        btn.style.display = '';
                        btn.classList.add('match-highlight');
                        hasMatch = true;
                    } else {
                        btn.style.display = 'none';
                        btn.classList.remove('match-highlight');
                    }
                });

                details.open = hasMatch;
                details.style.display = hasMatch ? '' : 'none';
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
    // 6. DÉPLIER / REPLIER TOUT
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
    // 7. COPIE DU CODE
    // ────────────────────────────────────────────────────────
    if (btnCopy && inspectorExample) {
        btnCopy.addEventListener('click', () => {
            navigator.clipboard.writeText(inspectorExample.textContent).then(() => {
                const orig = btnCopy.textContent;
                btnCopy.textContent = '✅ Copié !';
                btnCopy.classList.add('copied');
                setTimeout(() => {
                    btnCopy.textContent = orig;
                    btnCopy.classList.remove('copied');
                }, 2000);
            }).catch(() => {
                btnCopy.textContent = '❌ Erreur';
            });
        });
    }
});
