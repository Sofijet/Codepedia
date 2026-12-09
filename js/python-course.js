// ============================================================
// CodePedia - Moteur du Cours & Lexique Interactif Python
// ============================================================

document.addEventListener('DOMContentLoaded', () => {
    function generatePythonPreview(item) {
        const outputText = item.output || "# Sortie exécutée de l'exemple";
        return `<div class="python-terminal-box">
            <div class="python-terminal-cmd">$ python main.py</div>
            <div class="python-terminal-out">${outputText}</div>
        </div>`;
    }

    if (window.CodePediaEngine) {
        window.CodePediaEngine.init({
            courseKey: 'python',
            previewGenerators: {
                python: generatePythonPreview
            }
        });
    }
});
