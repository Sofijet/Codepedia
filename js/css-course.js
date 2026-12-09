// ============================================================
// CodePedia - Moteur du Cours & Lexique Interactif CSS3
// ============================================================

document.addEventListener('DOMContentLoaded', () => {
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

    if (window.CodePediaEngine) {
        window.CodePediaEngine.init({
            courseKey: 'css',
            previewGenerators: {
                default: generateCssPreview
            }
        });
    }
});
