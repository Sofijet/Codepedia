// ============================================================
// CodePedia - Moteur du Cours & Lexique Interactif CSS3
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
    const btnBackCourse       = document.getElementById('btn-back-course');
    const inspectorName       = document.getElementById('inspector-name');
    const inspectorType       = document.getElementById('inspector-type');
    const inspectorCat        = document.getElementById('inspector-cat');
    const inspectorTitle      = document.getElementById('inspector-title');
    const inspectorDesc       = document.getElementById('inspector-desc');
    const inspectorExample    = document.getElementById('inspector-example');
    const inspectorAttributes = document.getElementById('inspector-attributes');
    const previewContent      = document.getElementById('inspector-preview-content');
    const btnCopy             = document.getElementById('btn-copy-code');

    if (btnBackCourse) {
        btnBackCourse.addEventListener('click', () => {
            if (inspectorCard) inspectorCard.hidden = true;
            if (introSection) introSection.style.display = 'block';
            document.querySelectorAll('.tag-chip').forEach(b => b.classList.remove('active'));
            if (introSection) {
                introSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    }

    if (!categoriesContainer || typeof CSS_COURSE_DATA === 'undefined') return;

    let currentItems = [];

    // ────────────────────────────────────────────────────────
    // 1. APERÇU CSS EN DIRECT
    // ────────────────────────────────────────────────────────
    function generateCssPreview(item) {
        const customStyle = item.previewCss || 'padding: 12px; background: #1a252f; border-radius: 6px; color: #5ff5d0;';
        const innerContent = item.previewHtml || `Rendu visuel pour <code>${item.name}</code>`;

        return `<div style="background:#0e1620; padding:18px; border-radius:8px; border:1px solid #28394a; text-align:center;">
            <div style="font-size:0.75rem; color:#8899a6; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:12px; text-align:left;">
                Aperçu du rendu visuel :
            </div>
            <div style="${customStyle}">
                ${innerContent}
            </div>
        </div>`;
    }

    // ────────────────────────────────────────────────────────
    // 2. SÉLECTION D'UN ÉLÉMENT CSS
    // ────────────────────────────────────────────────────────
    function selectCssItem(item, categoryName, activeBtn) {
        document.querySelectorAll('.tag-chip').forEach(b => b.classList.remove('active'));
        if (activeBtn) activeBtn.classList.add('active');

        if (inspectorName)       inspectorName.textContent = item.name;
        if (inspectorType)       inspectorType.textContent = item.type;
        if (inspectorCat)        inspectorCat.textContent  = categoryName;
        if (inspectorTitle)      inspectorTitle.textContent= `${item.name}`;
        if (inspectorDesc)       inspectorDesc.textContent = item.desc;
        if (inspectorExample)    inspectorExample.textContent = item.example;
        if (inspectorAttributes) inspectorAttributes.textContent = item.values || 'Valeurs CSS standards';

        if (previewContent) {
            previewContent.innerHTML = generateCssPreview(item);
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
    function renderCssCategories(mode) {
        categoriesContainer.innerHTML = '';
        currentItems = [];

        if (searchInput) searchInput.value = '';
        if (clearBtn) clearBtn.style.display = 'none';

        const categories = CSS_COURSE_DATA[mode] || [];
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
                    <span class="cat-icon">${cat.icon || '🎨'}</span>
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
                    selectCssItem(item, cat.name, btn);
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
    // 4. ÉCOUTE DU CHANGEMENT DE SÉLECTION DANS LE MENU
    // ────────────────────────────────────────────────────────
    if (quickCategorySelect) {
        quickCategorySelect.addEventListener('change', (e) => {
            renderCssCategories(e.target.value);
        });
    }

    // Rendu initial
    const initialMode = quickCategorySelect ? quickCategorySelect.value : 'prop';
    renderCssCategories(initialMode);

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

