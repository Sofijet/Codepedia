// ============================================================
// CodePedia - Moteur du Cours & Lexique Interactif JavaScript
// ============================================================

document.addEventListener('DOMContentLoaded', () => {
    function generateJsPreview(item) {
        return `<div style="background:#131c26; padding:16px; border-radius:8px; border:1px solid #253749;">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;">
                <span style="color:#00f0ff; font-weight:bold; font-size:1.05rem;">⚡ Résultat / Comportement :</span>
                <span style="font-size:0.75rem; background:#1e2d3d; color:#42b983; padding:2px 8px; border-radius:4px; font-weight:600;">${item.type || 'JavaScript'}</span>
            </div>
            <div style="background:#0b1117; padding:10px 14px; border-radius:6px; font-family:'Consolas', monospace; font-size:0.86rem; color:#e4edf4; border-left:3px solid #f7df1e;">
                <div style="color:#f7df1e; font-weight:bold; margin-bottom:4px;">Syntaxe :</div>
                <code>${item.syntax || item.name}</code>
            </div>
        </div>`;
    }

    if (window.CodePediaEngine) {
        window.CodePediaEngine.init({
            courseKey: 'js',
            previewGenerators: {
                default: generateJsPreview
            }
        });
    }
});
