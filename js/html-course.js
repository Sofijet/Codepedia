// ============================================================
// CodePedia - Moteur du Cours HTML5 (Balises, Attributs, Entités)
// ============================================================

document.addEventListener('DOMContentLoaded', () => {
    function generateTagPreview(item) {
        const tagName = item.name || '';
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
            case 'a':
                return `<a href="#" onclick="return false;" style="color:#00f0ff; text-decoration:underline; font-weight:bold;">🔗 Visiter un lien hypertexte</a>`;
            default:
                return `<div style="color:#bdc3c7; font-size:0.9rem; font-style:italic;">
                    Balise <strong>${tagName}</strong> : Son rendu dépend de son contexte d'intégration.
                </div>`;
        }
    }

    function generateAttributePreview(attr) {
        const attrName = (attr.name || '').toLowerCase().trim();
        return `<div style="color:#bdc3c7; font-size:0.9rem; font-style:italic;">
            Attribut <strong>${attrName}</strong> : Configure le comportement ou le style de l'élément cible.
        </div>`;
    }

    function generateEntityPreview(entity) {
        return `<div style="display:flex; align-items:center; justify-content:space-around; background:#16222f; padding:14px; border-radius:8px; border:1px solid #28394a;">
            <div style="text-align:center;">
                <div style="font-size:2.8rem; color:#00f0ff; font-weight:bold; line-height:1;">${entity.character || ''}</div>
                <span style="font-size:0.75rem; color:#bdc3c7; text-transform:uppercase;">Rendu visuel</span>
            </div>
            <div style="width:1px; height:45px; background:#28394a;"></div>
            <div style="text-align:center;">
                <code style="font-size:1.3rem; color:#42b983; font-weight:bold;">${entity.name || ''}</code>
                <div style="font-size:0.75rem; color:#bdc3c7; margin-top:4px;">Code HTML source</div>
            </div>
        </div>`;
    }

    if (window.CodePediaEngine) {
        window.CodePediaEngine.init({
            courseKey: 'html',
            previewGenerators: {
                bal: generateTagPreview,
                att: generateAttributePreview,
                ent: generateEntityPreview
            }
        });
    }
});
