// ============================================================
// CodePedia - Base de données complète des balises HTML5
// ============================================================

const HTML_TAGS_CATEGORIES = [
    {
        id: "racine",
        name: "Racine & Métadonnées",
        icon: "⚙️",
        tags: [
            // <!-- ... -->
            {
                id: "comment",
                name: "<!-- ... -->",
                type: "Commentaire",

                // --- 1. Moteur de recherche et Histoire ---
                keywords: ["commentaire", "comment", "note", "masquer", "documentation"],
                introduced_in: "HTML 1.0", 

                syntax: "<!-- Votre commentaire ici -->",
                desc: "Permet d'ajouter des notes dans le code ou de désactiver temporairement des éléments sans qu'ils soient affichés par le navigateur.",
                deprecated: false,
                is_void: true,
                display_default: "none",
                permitted_content: "none",

                attributes: [],

                // --- 3. Événements JS courants ---
                common_events: [], 

                example: "<!-- Ceci est un commentaire HTML -->\n<p>Ce texte est visible.</p>",

                // --- 4. Code pour un éditeur interactif (Playground) ---
                interactive_playground: {
                    html: "<!-- Ce texte n'apparaît pas à l'écran -->\n<p>Seul ce paragraphe est visible sur la page.</p>",
                    css: "p {\n  color: #d2d9e0;\n  font-family: sans-serif;\n}",
                    js: "none"
                },

                structure: [
                    { part: "<!--", desc: "Début de la balise de commentaire" },
                    { part: " Texte... ", desc: "Contenu masqué (note ou code désactivé)" },
                    { part: "-->", desc: "Fin de la balise de commentaire" }
                ],
                compatibility: {
                    chrome: "1.0", firefox: "1.0", safari: "1.0", edge: "12.0", opera: "15.0", notes: "none"
                },
                usage: [
                    "Utilisez les commentaires pour expliquer la structure de votre code aux autres développeurs.",
                    "N'insérez jamais d'informations confidentielles (mots de passe, clés d'API, adresses privées) car les commentaires restent visibles dans le code source de la page."
                ],
                accessibility: {
                    implicit_role: "none",
                    notes: "Les commentaires sont ignorés par les lecteurs d'écran et n'impactent pas l'arbre d'accessibilité."
                },
                performance_seo: [
                    "Supprimez ou nettoyez les commentaires volumineux en production (via un minificateur) pour optimiser le temps de chargement."
                ],
                common_mistakes: [
                    "Imbriquer des commentaires HTML (<!-- comment1 <!-- comment2 --> -->), ce qui provoque des erreurs d'interprétation.",
                    "Utiliser deux tirets consécutifs '--' à l'intérieur du texte du commentaire."
                ],
                related_tags: [],
                references: {
                    mdn: "https://developer.mozilla.org/fr/docs/Web/HTML/Comments",
                    whatwg: "https://html.spec.whatwg.org/multipage/syntax.html#comments"
                }
            },
            // <!DOCTYPE html>
            {
                id: "doctype",
                name: "<!DOCTYPE html>",
                type: "Déclaration",

                // --- 1. Moteur de recherche et Histoire ---
                keywords: ["doctype", "déclaration", "html5", "header", "norme"],
                introduced_in: "HTML5", 

                syntax: "<!DOCTYPE html>",
                desc: "Déclaration obligatoire en tout début de fichier indiquant au navigateur qu'il s'agit d'un document HTML5 moderne.",
                deprecated: false,
                is_void: true,
                display_default: "none",
                permitted_content: "none",

                attributes: [],

                // --- 3. Événements JS courants ---
                common_events: [], 

                example: "<!DOCTYPE html>\n<html lang=\"fr\">\n  <head>\n    <title>Mon site</title>\n  </head>\n  <body>\n  </body>\n</html>",

                // --- 4. Code pour un éditeur interactif (Playground) ---
                interactive_playground: {
                    html: "<!DOCTYPE html>\n<p>Ceci est un document HTML5 valide.</p>",
                    css: "p {\n  color: #2c3e50;\n  font-family: sans-serif;\n}",
                    js: "none"
                },

                structure: [
                    { part: "<!", desc: "Ouverture de la déclaration" },
                    { part: "DOCTYPE", desc: "Mot-clé indiquant le type de document" },
                    { part: " html", desc: "Spécifie qu'il s'agit de HTML5" },
                    { part: ">", desc: "Fermeture de la déclaration" }
                ],
                compatibility: {
                    chrome: "1.0", firefox: "1.0", safari: "1.0", edge: "12.0", opera: "15.0", notes: "none"
                },
                usage: [
                    "Doit toujours être la toute première ligne de code de votre document, avant même la balise <html>."
                ],
                accessibility: {
                    implicit_role: "none",
                    notes: "none"
                },
                performance_seo: [],
                common_mistakes: [
                    "L'oublier, ce qui fait passer le navigateur en mode 'Quirks' (rendu dégradé/ancien)."
                ],
                related_tags: [
                    { name: "<html>", target_id: "html" }
                ],
                references: {
                    mdn: "https://developer.mozilla.org/fr/docs/Glossary/Doctype",
                    whatwg: "https://html.spec.whatwg.org/multipage/syntax.html#the-doctype"
                }
            },
            // <html>
            {
                id: "html",
                name: "<html>",
                type: "Racine",

                // --- 1. Moteur de recherche et Histoire ---
                keywords: ["html", "racine", "root", "document", "langue"],
                introduced_in: "HTML 1.0", 

                syntax: "<html lang=\"fr\">...</html>",
                desc: "Élément racine englobant la totalité du document HTML.",
                deprecated: false,
                is_void: false,
                display_default: "block",
                permitted_content: "Un élément <head> suivi d'un élément <body>.",

                attributes: [
                    { name: "lang", required: false, type: "Texte", desc: "Définit la langue principale du document." },
                    { name: "xmlns", required: false, type: "URL", desc: "Spécifie l'espace de noms XML (pour XHTML)." }
                ],

                // --- 3. Événements JS courants ---
                common_events: [], 

                example: "<!DOCTYPE html>\n<html lang=\"fr\">\n  <head>\n    <title>Mon site</title>\n  </head>\n  <body>\n    <p>Bonjour !</p>\n  </body>\n</html>",

                // --- 4. Code pour un éditeur interactif (Playground) ---
                interactive_playground: {
                    html: "<html lang=\"fr\">\n  <body>\n    <p>Ceci est l'élément racine du document.</p>\n  </body>\n</html>",
                    css: "p {\n  color: #2c3e50;\n  font-family: sans-serif;\n}",
                    js: "none"
                },

                structure: [
                    { part: "<html", desc: "Balise ouvrante racine" },
                    { part: " lang=\"fr\"", desc: "Attribut définissant la langue" },
                    { part: ">", desc: "Fin de la balise ouvrante" },
                    { part: "...", desc: "Contenu (éléments <head> et <body>)" },
                    { part: "</html>", desc: "Balise fermante" }
                ],
                compatibility: {
                    chrome: "1.0", firefox: "1.0", safari: "1.0", edge: "12.0", opera: "15.0", notes: "none"
                },
                usage: [
                    "Spécifiez toujours l'attribut lang pour indiquer la langue principale du document.",
                    "Ne doit contenir que les balises <head> et <body> comme enfants directs."
                ],
                accessibility: {
                    implicit_role: "document",
                    notes: "L'attribut lang permet aux lecteurs d'écran d'adopter la bonne prononciation."
                },
                performance_seo: [
                    "Essentiel au référencement ciblé par région et langue via l'attribut lang."
                ],
                common_mistakes: [
                    "Oublier de renseigner l'attribut lang."
                ],
                related_tags: [
                    { name: "<!DOCTYPE html>", target_id: "doctype" },
                    { name: "<head>", target_id: "head" },
                    { name: "<body>", target_id: "body" }
                ],
                references: {
                    mdn: "https://developer.mozilla.org/fr/docs/Web/HTML/Element/html",
                    whatwg: "https://html.spec.whatwg.org/multipage/semantics.html#the-html-element"
                }
            },
            // <head>
            {
                id: "head",
                name: "<head>",
                type: "Métadonnées",

                // --- 1. Moteur de recherche et Histoire ---
                keywords: ["head", "en-tête", "metadata", "titre", "configuration"],
                introduced_in: "HTML 1.0", 

                syntax: "<head>...</head>",
                desc: "Conteneur pour toutes les métadonnées de la page (titre, encodage, feuilles de style, scripts).",
                deprecated: false,
                is_void: false,
                display_default: "none",
                permitted_content: "Éléments de métadonnées : <title>, <meta>, <link>, <style>, <script>, <noscript>, <base>.",

                attributes: [],

                // --- 3. Événements JS courants ---
                common_events: [], 

                example: "<head>\n  <meta charset=\"UTF-8\">\n  <title>Mon site web</title>\n  <link rel=\"stylesheet\" href=\"style.css\">\n</head>",

                // --- 4. Code pour un éditeur interactif (Playground) ---
                interactive_playground: {
                    html: "<!-- Le contenu du <head> n'est pas affiché visuellement -->\n<p>Les métadonnées sont chargées en arrière-plan.</p>",
                    css: "p {\n  color: #34495e;\n  font-family: sans-serif;\n}",
                    js: "none"
                },

                structure: [
                    { part: "<head>", desc: "Balise ouvrante de l'en-tête" },
                    { part: "...", desc: "Métadonnées et ressources associées" },
                    { part: "</head>", desc: "Balise fermante de l'en-tête" }
                ],
                compatibility: {
                    chrome: "1.0", firefox: "1.0", safari: "1.0", edge: "12.0", opera: "15.0", notes: "none"
                },
                usage: [
                    "Doit obligatoirement contenir un élément <title>."
                ],
                accessibility: {
                    implicit_role: "none",
                    notes: "Contient des informations invisibles à l'écran mais lues par les moteurs de recherche et outils d'assistance."
                },
                performance_seo: [
                    "Crucial pour l'indexation SEO et l'optimisation des performances de chargement via la gestion des ressources CSS et JS."
                ],
                common_mistakes: [
                    "Placer du contenu visible (titres h1, paragraphes, images) à l'intérieur du <head> au lieu du <body>."
                ],
                related_tags: [
                    { name: "<html>", target_id: "html" },
                    { name: "<title>", target_id: "title" },
                    { name: "<meta>", target_id: "meta" }
                ],
                references: {
                    mdn: "https://developer.mozilla.org/fr/docs/Web/HTML/Element/head",
                    whatwg: "https://html.spec.whatwg.org/multipage/semantics.html#the-head-element"
                }
            },
            // <title>
            {
                id: "title",
                name: "<title>",
                type: "Métadonnées",

                // --- 1. Moteur de recherche et Histoire ---
                keywords: ["title", "titre", "onglet", "seo", "favoris"],
                introduced_in: "HTML 1.0", 

                syntax: "<title>Titre de la page</title>",
                desc: "Définit le titre du document affiché dans la barre ou l'onglet du navigateur et dans les résultats de recherche.",
                deprecated: false,
                is_void: false,
                display_default: "none",
                permitted_content: "Texte brut uniquement.",

                attributes: [],

                // --- 3. Événements JS courants ---
                common_events: [], 

                example: "<title>CodePedia : Apprendre le HTML5</title>",

                // --- 4. Code pour un éditeur interactif (Playground) ---
                interactive_playground: {
                    html: "<!-- Observez l'intitulé affiché dans l'onglet du navigateur -->\n<p>Le titre n'apparaît pas ici dans le corps de la page.</p>",
                    css: "p {\n  font-style: italic;\n}",
                    js: "none"
                },

                structure: [
                    { part: "<title>", desc: "Balise ouvrante" },
                    { part: "Texte...", desc: "Intitulé du titre" },
                    { part: "</title>", desc: "Balise fermante" }
                ],
                compatibility: {
                    chrome: "1.0", firefox: "1.0", safari: "1.0", edge: "12.0", opera: "15.0", notes: "none"
                },
                usage: [
                    "Rédigez des titres uniques, précis et concis pour chaque page (environ 50 à 60 caractères)."
                ],
                accessibility: {
                    implicit_role: "none",
                    notes: "Élément crucial pour l'accessibilité : c'est le premier texte énoncé par un lecteur d'écran lors d'un changement de page."
                },
                performance_seo: [
                    "L'un des facteurs de référencement naturel (SEO) en page les plus importants."
                ],
                common_mistakes: [
                    "Insérer des balises HTML à l'intérieur du <title>.",
                    "Conserver un titre identique sur toutes les pages d'un même site."
                ],
                related_tags: [
                    { name: "<head>", target_id: "head" },
                    { name: "<meta>", target_id: "meta" }
                ],
                references: {
                    mdn: "https://developer.mozilla.org/fr/docs/Web/HTML/Element/title",
                    whatwg: "https://html.spec.whatwg.org/multipage/semantics.html#the-title-element"
                }
            },
            // <meta>
            {
                id: "meta",
                name: "<meta>",
                type: "Métadonnées",

                // --- 1. Moteur de recherche et Histoire ---
                keywords: ["meta", "charset", "viewport", "description", "seo", "encodage"],
                introduced_in: "HTML 2.0", 

                syntax: "<meta charset=\"UTF-8\">",
                desc: "Spécifie des métadonnées techniques non représentées par d'autres éléments (encodage, viewport, description SEO).",
                deprecated: false,
                is_void: true,
                display_default: "none",
                permitted_content: "none",

                attributes: [
                    { name: "charset", required: false, type: "Texte", desc: "Définit l'encodage des caractères (ex: UTF-8)." },
                    { name: "name", required: false, type: "Texte", desc: "Nom de la métadonnée (viewport, description, keywords...)." },
                    { name: "content", required: false, type: "Texte", desc: "Valeur associée à la métadonnée name ou http-equiv." },
                    { name: "http-equiv", required: false, type: "Texte", desc: "Précise une directive d'en-tête HTTP (refresh, content-type...)." }
                ],

                // --- 3. Événements JS courants ---
                common_events: [], 

                example: "<meta charset=\"UTF-8\">\n<meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n<meta name=\"description\" content=\"Guide complet du langage HTML5.\">",

                // --- 4. Code pour un éditeur interactif (Playground) ---
                interactive_playground: {
                    html: "<!-- Les balises <meta> transmettent des instructions invisibles au navigateur -->\n<p>La balise meta viewport adapte le rendu sur écran mobile.</p>",
                    css: "p {\n  color: #27ae60;\n  font-family: sans-serif;\n}",
                    js: "none"
                },

                structure: [
                    { part: "<meta", desc: "Début de la balise orpheline" },
                    { part: " name=\"...\" content=\"...\"", desc: "Attributs de la métadonnée" },
                    { part: ">", desc: "Fermeture de la balise" }
                ],
                compatibility: {
                    chrome: "1.0", firefox: "1.0", safari: "1.0", edge: "12.0", opera: "15.0", notes: "none"
                },
                usage: [
                    "Placez toujours <meta charset=\"UTF-8\"> dans les toutes premières lignes du <head>."
                ],
                accessibility: {
                    implicit_role: "none",
                    notes: "L'attribut viewport ne doit jamais bloquer le zoom utilisateur (évitez user-scalable=no)."
                },
                performance_seo: [
                    "La métadonnée description influence directement le résumé et le taux de clic dans les résultats de recherche."
                ],
                common_mistakes: [
                    "Ajouter une balise fermante </meta>.",
                    "Oublier la métadonnée viewport sur un site web moderne."
                ],
                related_tags: [
                    { name: "<head>", target_id: "head" },
                    { name: "<link>", target_id: "link" }
                ],
                references: {
                    mdn: "https://developer.mozilla.org/fr/docs/Web/HTML/Element/meta",
                    whatwg: "https://html.spec.whatwg.org/multipage/semantics.html#the-meta-element"
                }
            },
            // <link>
            {
                id: "link",
                name: "<link>",
                type: "Ressource externe",

                // --- 1. Moteur de recherche et Histoire ---
                keywords: ["link", "css", "stylesheet", "favicon", "police", "relation"],
                introduced_in: "HTML 2.0", 

                syntax: "<link rel=\"stylesheet\" href=\"style.css\">",
                desc: "Établit un lien entre le document actuel et une ressource externe (feuille de style CSS, favicon, polices web).",
                deprecated: false,
                is_void: true,
                display_default: "none",
                permitted_content: "none",

                attributes: [
                    { name: "rel", required: true, type: "Texte", desc: "Relation entre le document et la ressource (stylesheet, icon, preload...)." },
                    { name: "href", required: true, type: "URL", desc: "Adresse ou chemin d'accès du fichier ciblé." },
                    { name: "type", required: false, type: "MIME type", desc: "Format MIME de la ressource (text/css, image/svg+xml...)." },
                    { name: "media", required: false, type: "Texte", desc: "Conditions de média pour appliquer la ressource (ex: screen, print)." }
                ],

                // --- 3. Événements JS courants ---
                common_events: ["load", "error"], 

                example: "<link rel=\"stylesheet\" href=\"css/style.css\">\n<link rel=\"icon\" href=\"favicon.svg\" type=\"image/svg+xml\">",

                // --- 4. Code pour un éditeur interactif (Playground) ---
                interactive_playground: {
                    html: "<p class=\"styled-text\">Texte stylisé à l'aide d'une feuille de style connectée via &lt;link&gt;.</p>",
                    css: ".styled-text {\n  color: #8e44ad;\n  font-weight: bold;\n}",
                    js: "none"
                },

                structure: [
                    { part: "<link", desc: "Début de la balise orpheline" },
                    { part: " rel=\"stylesheet\"", desc: "Type de relation" },
                    { part: " href=\"style.css\"", desc: "Chemin de la ressource" },
                    { part: ">", desc: "Fermeture de la balise" }
                ],
                compatibility: {
                    chrome: "1.0", firefox: "1.0", safari: "1.0", edge: "12.0", opera: "15.0", notes: "none"
                },
                usage: [
                    "Privilégiez les fichiers CSS externes liés via <link> plutôt que le CSS écrit directement en ligne."
                ],
                accessibility: {
                    implicit_role: "none",
                    notes: "none"
                },
                performance_seo: [
                    "Permet d'utiliser rel=\"preload\" ou rel=\"preconnect\" pour anticiper le chargement des ressources critiques."
                ],
                common_mistakes: [
                    "Oublier l'attribut obligatoire rel.",
                    "Insérer des balises <link> dans le <body> au lieu du <head>."
                ],
                related_tags: [
                    { name: "<style>", target_id: "style" },
                    { name: "<head>", target_id: "head" }
                ],
                references: {
                    mdn: "https://developer.mozilla.org/fr/docs/Web/HTML/Element/link",
                    whatwg: "https://html.spec.whatwg.org/multipage/semantics.html#the-link-element"
                }
            },
            // <style>
            {
                id: "style",
                name: "<style>",
                type: "Style interne",

                // --- 1. Moteur de recherche et Histoire ---
                keywords: ["style", "css", "design", "mise en forme", "interne"],
                introduced_in: "HTML 1.0", 

                syntax: "<style>/* CSS */</style>",
                desc: "Permet d'insérer des règles de style CSS internes directement au sein d'un document HTML.",
                deprecated: false,
                is_void: false,
                display_default: "none",
                permitted_content: "Règles CSS valides.",

                attributes: [
                    { name: "media", required: false, type: "Texte", desc: "Définit le média auquel s'applique le style (ex: screen, print)." }
                ],

                // --- 3. Événements JS courants ---
                common_events: [], 

                example: "<style>\n  body {\n    background-color: #f4f4f4;\n    font-family: sans-serif;\n  }\n</style>",

                // --- 4. Code pour un éditeur interactif (Playground) ---
                interactive_playground: {
                    html: "<p class=\"mon-style\">Texte mis en forme par un bloc &lt;style&gt; interne.</p>",
                    css: ".mon-style {\n  background-color: #e74c3c;\n  color: white;\n  padding: 10px;\n}",
                    js: "none"
                },

                structure: [
                    { part: "<style>", desc: "Balise ouvrante" },
                    { part: " CSS...", desc: "Code CSS interne" },
                    { part: "</style>", desc: "Balise fermante" }
                ],
                compatibility: {
                    chrome: "1.0", firefox: "1.0", safari: "1.0", edge: "12.0", opera: "15.0", notes: "none"
                },
                usage: [
                    "Utile pour des prototypes rapides ou du CSS critique, mais préférez des fichiers CSS externes via <link> pour les grands projets."
                ],
                accessibility: {
                    implicit_role: "none",
                    notes: "none"
                },
                performance_seo: [
                    "Peut servir à injecter du CSS critique directement dans le <head> afin d'accélérer le premier rendu visuel (FCP)."
                ],
                common_mistakes: [
                    "Saisir des balises HTML à l'intérieur d'un bloc <style>."
                ],
                related_tags: [
                    { name: "<link>", target_id: "link" },
                    { name: "<head>", target_id: "head" }
                ],
                references: {
                    mdn: "https://developer.mozilla.org/fr/docs/Web/HTML/Element/style",
                    whatwg: "https://html.spec.whatwg.org/multipage/semantics.html#the-style-element"
                }
            },
            // <script>
            {
                id: "script",
                name: "<script>",
                type: "Script",

                // --- 1. Moteur de recherche et Histoire ---
                keywords: ["script", "javascript", "js", "code", "interactivité", "async", "defer"],
                introduced_in: "HTML 3.2", 

                syntax: "<script src=\"script.js\"></script>",
                desc: "Permet d'intégrer ou de charger du code exécutable (généralement du JavaScript).",
                deprecated: false,
                is_void: false,
                display_default: "none",
                permitted_content: "Code JavaScript ou données (JSON/ESM).",

                attributes: [
                    { name: "src", required: false, type: "URL", desc: "Adresse du fichier JavaScript externe." },
                    { name: "type", required: false, type: "MIME type", desc: "Type de script (ex: module, text/javascript)." },
                    { name: "async", required: false, type: "Booléen", desc: "Exécute le script de manière asynchrone dès son chargement." },
                    { name: "defer", required: false, type: "Booléen", desc: "Diffère l'exécution du script après l'analyse complète du HTML." }
                ],

                // --- 3. Événements JS courants ---
                common_events: ["load", "error"], 

                example: "<script src=\"js/main.js\" defer></script>",

                // --- 4. Code pour un éditeur interactif (Playground) ---
                interactive_playground: {
                    html: "<button id=\"mon-btn\">Cliquer ici</button>\n<p id=\"msg\"></p>",
                    css: "button {\n  padding: 8px 16px;\n  cursor: pointer;\n}",
                    js: "document.getElementById('mon-btn').addEventListener('click', () => {\n  document.getElementById('msg').textContent = 'Script exécuté !';\n});"
                },

                structure: [
                    { part: "<script", desc: "Début de la balise ouvrante" },
                    { part: " src=\"main.js\" defer", desc: "Attributs source et stratégie de chargement" },
                    { part: ">", desc: "Fin de la balise ouvrante" },
                    { part: "</script>", desc: "Balise fermante obligatoire" }
                ],
                compatibility: {
                    chrome: "1.0", firefox: "1.0", safari: "1.0", edge: "12.0", opera: "15.0", notes: "L'attribut defer est largement pris en charge."
                },
                usage: [
                    "Utilisez systématiquement l'attribut defer pour les scripts externes placés dans le <head> afin de ne pas bloquer la lecture du document HTML."
                ],
                accessibility: {
                    implicit_role: "none",
                    notes: "none"
                },
                performance_seo: [
                    "L'utilisation de defer ou async évite les scripts bloquants l'affichage initial."
                ],
                common_mistakes: [
                    "Employer une forme auto-fermante <script src=\"...\" /> (invalide en HTML).",
                    "Oublier d'utiliser defer ou async sur des fichiers JS volumineux."
                ],
                related_tags: [
                    { name: "<noscript>", target_id: "noscript" },
                    { name: "<head>", target_id: "head" }
                ],
                references: {
                    mdn: "https://developer.mozilla.org/fr/docs/Web/HTML/Element/script",
                    whatwg: "https://html.spec.whatwg.org/multipage/scripting.html#the-script-element"
                }
            },
            // <noscript>
            {
                id: "noscript",
                name: "<noscript>",
                type: "Secours",

                // --- 1. Moteur de recherche et Histoire ---
                keywords: ["noscript", "javascript", "désactivé", "fallback", "secours"],
                introduced_in: "HTML 4.0", 

                syntax: "<noscript>Message de secours</noscript>",
                desc: "Définit un contenu alternatif affiché uniquement si le navigateur ne supporte pas ou a désactivé JavaScript.",
                deprecated: false,
                is_void: false,
                display_default: "none",
                permitted_content: "Éléments HTML standards (sauf <script>).",

                attributes: [],

                // --- 3. Événements JS courants ---
                common_events: [], 

                example: "<noscript>\n  <p>Veuillez activer JavaScript pour profiter de toutes les fonctionnalités du site.</p>\n</noscript>",

                // --- 4. Code pour un éditeur interactif (Playground) ---
                interactive_playground: {
                    html: "<noscript>\n  <div style=\"color: red;\">JavaScript est désactivé sur votre navigateur.</div>\n</noscript>\n<p>Si JavaScript fonctionne, le message de secours reste invisible.</p>",
                    css: "p {\n  color: #2c3e50;\n  font-family: sans-serif;\n}",
                    js: "none"
                },

                structure: [
                    { part: "<noscript>", desc: "Balise ouvrante" },
                    { part: "Contenu...", desc: "Message ou code alternatif" },
                    { part: "</noscript>", desc: "Balise fermante" }
                ],
                compatibility: {
                    chrome: "1.0", firefox: "1.0", safari: "1.0", edge: "12.0", opera: "15.0", notes: "none"
                },
                usage: [
                    "Permet d'avertir clairement l'utilisateur lorsque des fonctionnalités essentielles nécessitent JavaScript."
                ],
                accessibility: {
                    implicit_role: "none",
                    notes: "Informe les utilisateurs naviguant sans JavaScript des limitations rencontrées sur la page."
                },
                performance_seo: [
                    "Permet d'offrir un contenu lisible aux robots d'exploration qui n'exécutent pas entièrement le code JavaScript."
                ],
                common_mistakes: [
                    "Oublier d'y inclure des indications claires sur la démarche à suivre."
                ],
                related_tags: [
                    { name: "<script>", target_id: "script" }
                ],
                references: {
                    mdn: "https://developer.mozilla.org/fr/docs/Web/HTML/Element/noscript",
                    whatwg: "https://html.spec.whatwg.org/multipage/scripting.html#the-noscript-element"
                }
            },
            // <base>
            {
                id: "base",
                name: "<base>",
                type: "Configuration",

                // --- 1. Moteur de recherche et Histoire ---
                keywords: ["base", "url", "racine", "target", "chemin relatif"],
                introduced_in: "HTML 2.0", 

                syntax: "<base href=\"https://example.com/\" target=\"_blank\">",
                desc: "Spécifie l'URL de base et/ou la cible par défaut pour tous les liens relatifs d'un document.",
                deprecated: false,
                is_void: true,
                display_default: "none",
                permitted_content: "none",

                attributes: [
                    { name: "href", required: false, type: "URL", desc: "URL de base pour résoudre les chemins relatifs du document." },
                    { name: "target", required: false, type: "Texte", desc: "Cible par défaut pour l'ouverture des liens (_blank, _self...)." }
                ],

                // --- 3. Événements JS courants ---
                common_events: [], 

                example: "<head>\n  <base href=\"https://codepedia.fr/app/\" target=\"_blank\">\n</head>",

                // --- 4. Code pour un éditeur interactif (Playground) ---
                interactive_playground: {
                    html: "<!-- Avec <base href=\"https://example.com/\">, href=\"page.html\" pointe vers https://example.com/page.html -->\n<p>Configure la racine globale de résolution des chemins.</p>",
                    css: "p {\n  color: #d35400;\n  font-family: sans-serif;\n}",
                    js: "none"
                },

                structure: [
                    { part: "<base", desc: "Début de la balise orpheline" },
                    { part: " href=\"https://...\"", desc: "URL racine globale" },
                    { part: ">", desc: "Fermeture de la balise" }
                ],
                compatibility: {
                    chrome: "1.0", firefox: "1.0", safari: "1.0", edge: "12.0", opera: "15.0", notes: "none"
                },
                usage: [
                    "Il ne peut y avoir qu'un seul élément <base> par document, placé obligatoirement dans le <head>."
                ],
                accessibility: {
                    implicit_role: "none",
                    notes: "none"
                },
                performance_seo: [
                    "Harmonise la gestion des chemins d'accès relatifs dans l'ensemble de l'application web."
                ],
                common_mistakes: [
                    "Déclarer plusieurs éléments <base> dans un même document.",
                    "Placer la balise <base> après des éléments qui s'appuient déjà sur des URL relatives."
                ],
                related_tags: [
                    { name: "<a>", target_id: "a" },
                    { name: "<head>", target_id: "head" }
                ],
                references: {
                    mdn: "https://developer.mozilla.org/fr/docs/Web/HTML/Element/base",
                    whatwg: "https://html.spec.whatwg.org/multipage/semantics.html#the-base-element"
                }
            }
        ]
    },
    {
        id: "semantique",
        name: "Sémantique & Structure de page",
        icon: "🏛️",
        tags: [
            // <body>
            {
                id: "body",
                name: "<body>",
                type: "Sémantique & Structure",

                // --- 1. Moteur de recherche et Histoire ---
                keywords: ["body", "corps", "contenu", "principal", "visible"],
                introduced_in: "HTML 1.0", 

                syntax: "<body>...</body>",
                desc: "Représente le contenu principal du document HTML. Il ne peut y avoir qu'un seul <body> par page.",
                deprecated: false,
                is_void: false,
                display_default: "block",
                permitted_content: "Contenu de flux (Flow content) : texte, titres, sections, listes, images, etc.",

                attributes: [], // Utilise principalement les attributs globaux

                // --- 3. Événements JS courants ---
                common_events: ["load", "unload", "scroll"], 

                example: "<body>\n  <header>...</header>\n  <main>Contenu principal</main>\n  <footer>...</footer>\n</body>",

                // --- 4. Code pour un éditeur interactif (Playground) ---
                interactive_playground: {
                    html: "<body>\n  <h1>Bienvenue sur mon site</h1>\n  <p>Ceci est le contenu visible du document.</p>\n</body>",
                    css: "body {\n  background-color: #f8f9fa;\n  font-family: sans-serif;\n  padding: 20px;\n}",
                    js: "none"
                },

                structure: [
                    { part: "<body>", desc: "Balise ouvrante du corps du document" },
                    { part: "...", desc: "Tous les éléments affichés à l'écran" },
                    { part: "</body>", desc: "Balise fermante" }
                ],
                compatibility: {
                    chrome: "1.0", firefox: "1.0", safari: "1.0", edge: "12.0", opera: "15.0", notes: "none"
                },
                usage: [
                    "Ne doit contenir que les éléments qui ont vocation à être affichés ou à agir directement sur le contenu visible."
                ],
                accessibility: {
                    implicit_role: "document",
                    notes: "none"
                },
                performance_seo: [
                    "Le navigateur attend souvent de recevoir la balise <body> pour commencer le premier rendu visuel (First Contentful Paint)."
                ],
                common_mistakes: [
                    "Placer des balises de métadonnées (comme <title> ou <meta>) dans le <body> au lieu du <head>."
                ],
                related_tags: [
                    { name: "<html>", target_id: "html" },
                    { name: "<main>", target_id: "main" }
                ],
                references: {
                    mdn: "https://developer.mozilla.org/fr/docs/Web/HTML/Element/body",
                    whatwg: "https://html.spec.whatwg.org/multipage/semantics.html#the-body-element"
                }
            },
            // <header>
            {
                id: "header",
                name: "<header>",
                type: "Sémantique & Structure",

                keywords: ["header", "en-tête", "bannière", "logo", "navigation"],
                introduced_in: "HTML5", 

                syntax: "<header>...</header>",
                desc: "Représente l'en-tête introductif d'une page ou d'une section, contenant souvent un logo, un titre et la navigation[cite: 4, 2].",
                deprecated: false,
                is_void: false,
                display_default: "block",
                permitted_content: "Contenu de flux. Ne peut pas contenir un autre <header> ni de <footer>.",

                attributes: [],

                common_events: [], 

                example: "<header>\n  <h1>CodePedia</h1>\n  <nav><ul><li><a href=\"#\">Accueil</a></li></ul></nav>\n</header>",

                interactive_playground: {
                    html: "<header class=\"site-header\">\n  <h2>Mon Application</h2>\n  <nav><a href=\"#\">Login</a></nav>\n</header>",
                    css: ".site-header {\n  display: flex;\n  justify-content: space-between;\n  background: #2c3e50;\n  color: white;\n  padding: 10px 20px;\n}",
                    js: "none"
                },

                structure: [
                    { part: "<header>", desc: "Balise ouvrante de l'en-tête" },
                    { part: "...", desc: "Titre principal, logo, barre de navigation (<nav>)" },
                    { part: "</header>", desc: "Balise fermante" }
                ],
                compatibility: {
                    chrome: "5.0", firefox: "4.0", safari: "5.0", edge: "12.0", opera: "11.1", notes: "none"
                },
                usage: [
                    "Garder un en-tête statique qui ne change jamais d'une page à l'autre permet aux utilisateurs de ne pas être désorientés[cite: 8]."
                ],
                accessibility: {
                    implicit_role: "banner",
                    notes: "Est reconnu comme un repère d'accessibilité (landmark) 'banner' uniquement s'il n'est pas imbriqué dans une <section> ou un <article>."
                },
                performance_seo: [
                    "Aide les moteurs de recherche à identifier le contexte principal (titres et navigation) du site[cite: 2]."
                ],
                common_mistakes: [
                    "Mettre un <header> à l'intérieur d'un <footer> ou d'une balise <address>."
                ],
                related_tags: [
                    { name: "<footer>", target_id: "footer" },
                    { name: "<nav>", target_id: "nav" },
                    { name: "<main>", target_id: "main" }
                ],
                references: {
                    mdn: "https://developer.mozilla.org/fr/docs/Web/HTML/Element/header",
                    whatwg: "https://html.spec.whatwg.org/multipage/sections.html#the-header-element"
                }
            },
            // <footer>
            {
                id: "footer",
                name: "<footer>",
                type: "Sémantique & Structure",

                keywords: ["footer", "pied de page", "bas", "copyright", "mentions"],
                introduced_in: "HTML5", 

                syntax: "<footer>...</footer>",
                desc: "Représente le pied de page pour son plus proche parent (page ou article). Contient généralement les mentions légales, copyright et liens d'aide[cite: 2].",
                deprecated: false,
                is_void: false,
                display_default: "block",
                permitted_content: "Contenu de flux. Ne peut pas contenir un <header> ni un autre <footer>.",

                attributes: [],

                common_events: [], 

                example: "<footer>\n  <p>&copy; 2026 CodePedia - Tous droits réservés.</p>\n</footer>",

                interactive_playground: {
                    html: "<footer class=\"site-footer\">\n  <p>Créé pour apprendre la programmation - 2026</p>\n</footer>",
                    css: ".site-footer {\n  text-align: center;\n  padding: 20px;\n  background: #ecf0f1;\n  color: #7f8c8d;\n}",
                    js: "none"
                },

                structure: [
                    { part: "<footer>", desc: "Balise ouvrante du pied de page" },
                    { part: "...", desc: "Liens secondaires, droits d'auteur, contacts" },
                    { part: "</footer>", desc: "Balise fermante" }
                ],
                compatibility: {
                    chrome: "5.0", firefox: "4.0", safari: "5.0", edge: "12.0", opera: "11.1", notes: "none"
                },
                usage: [
                    "Une page peut contenir plusieurs <footer> s'ils sont placés dans des éléments <article> ou <section>."
                ],
                accessibility: {
                    implicit_role: "contentinfo",
                    notes: "Agit comme repère (landmark) 'contentinfo' lorsqu'il est rattaché au document principal."
                },
                performance_seo: [
                    "Aide au SEO en fournissant des liens de maillage interne importants (plan du site, mentions légales)."
                ],
                common_mistakes: [
                    "Mettre le contenu principal (<main>) à l'intérieur du <footer>."
                ],
                related_tags: [
                    { name: "<header>", target_id: "header" },
                    { name: "<address>", target_id: "address" }
                ],
                references: {
                    mdn: "https://developer.mozilla.org/fr/docs/Web/HTML/Element/footer",
                    whatwg: "https://html.spec.whatwg.org/multipage/sections.html#the-footer-element"
                }
            },
            // <main>
            {
                id: "main",
                name: "<main>",
                type: "Sémantique & Structure",

                keywords: ["main", "contenu principal", "cœur", "central", "unique"],
                introduced_in: "HTML5", 

                syntax: "<main>...</main>",
                desc: "Englobe le contenu principal et unique de la page. Il ne doit y avoir qu'un seul élément <main> visible par page[cite: 2].",
                deprecated: false,
                is_void: false,
                display_default: "block",
                permitted_content: "Contenu de flux.",

                attributes: [],

                common_events: [], 

                example: "<main>\n  <h2>Le langage HTML5</h2>\n  <p>Découvrez toutes les balises modernes...</p>\n</main>",

                interactive_playground: {
                    html: "<header>En-tête</header>\n<main class=\"main-content\">\n  <h2>Sujet du jour</h2>\n  <p>Voici le cœur de l'information.</p>\n</main>\n<footer>Pied de page</footer>",
                    css: ".main-content {\n  min-height: 100px;\n  border-left: 4px solid #3498db;\n  padding-left: 10px;\n}",
                    js: "none"
                },

                structure: [
                    { part: "<main>", desc: "Balise ouvrante" },
                    { part: "...", desc: "Contenu exclusif à cette page (articles, sections)" },
                    { part: "</main>", desc: "Balise fermante" }
                ],
                compatibility: {
                    chrome: "26.0", firefox: "21.0", safari: "7.0", edge: "12.0", opera: "16.0", notes: "Internet Explorer ne supportait pas <main> nativement sans CSS 'display: block'."
                },
                usage: [
                    "Tout le contenu spécifique à l'URL actuelle doit être englobé dans <main>."
                ],
                accessibility: {
                    implicit_role: "main",
                    notes: "C'est un point de repère majeur (landmark) qui permet aux utilisateurs de lecteurs d'écran d'accéder directement au contenu central."
                },
                performance_seo: [
                    "Indique clairement aux moteurs de recherche où se trouve l'information la plus pertinente."
                ],
                common_mistakes: [
                    "Placer la navigation globale (<nav>) ou l'en-tête du site (<header>) dans la balise <main>.",
                    "Avoir plusieurs balises <main> visibles simultanément sur la même page."
                ],
                related_tags: [
                    { name: "<body>", target_id: "body" },
                    { name: "<article>", target_id: "article" }
                ],
                references: {
                    mdn: "https://developer.mozilla.org/fr/docs/Web/HTML/Element/main",
                    whatwg: "https://html.spec.whatwg.org/multipage/grouping-content.html#the-main-element"
                }
            },
            // <nav>
            {
                id: "nav",
                name: "<nav>",
                type: "Sémantique & Structure",

                keywords: ["nav", "navigation", "menu", "liens", "sommaire"],
                introduced_in: "HTML5", 

                syntax: "<nav>...</nav>",
                desc: "Délimite un bloc de navigation majeur contenant des liens vers d'autres pages ou des sections du document[cite: 2].",
                deprecated: false,
                is_void: false,
                display_default: "block",
                permitted_content: "Contenu de flux (généralement des listes <ul> ou des liens <a>).",

                attributes: [],

                common_events: [], 

                example: "<nav>\n  <ul>\n    <li><a href=\"index.html\">Accueil</a></li>\n    <li><a href=\"html.html\">HTML5</a></li>\n  </ul>\n</nav>",

                interactive_playground: {
                    html: "<nav class=\"navbar\">\n  <a href=\"#\">Accueil</a>\n  <a href=\"#\">Services</a>\n  <a href=\"#\">Contact</a>\n</nav>",
                    css: ".navbar {\n  display: flex;\n  gap: 15px;\n  background: #eee;\n  padding: 10px;\n}\n.navbar a {\n  text-decoration: none;\n  color: #333;\n}",
                    js: "none"
                },

                structure: [
                    { part: "<nav>", desc: "Balise ouvrante de navigation" },
                    { part: "...", desc: "Listes (<ul>, <ol>) contenant des liens de navigation (<a>)" },
                    { part: "</nav>", desc: "Balise fermante" }
                ],
                compatibility: {
                    chrome: "5.0", firefox: "4.0", safari: "5.0", edge: "12.0", opera: "11.1", notes: "none"
                },
                usage: [
                    "N'utilisez <nav> que pour les blocs de navigation principaux. Les petits groupes de liens isolés (comme dans le footer) n'en ont pas forcément besoin."
                ],
                accessibility: {
                    implicit_role: "navigation",
                    notes: "S'il y a plusieurs <nav> sur la page (ex: menu principal et menu de profil), donnez-leur un 'aria-label' pour les différencier."
                },
                performance_seo: [
                    "Aide les robots d'indexation à comprendre l'arborescence et le maillage interne du site[cite: 2]."
                ],
                common_mistakes: [
                    "Envelopper la totalité d'un <header> à l'intérieur d'une balise <nav> au lieu de l'inverse."
                ],
                related_tags: [
                    { name: "<ul>", target_id: "ul" },
                    { name: "<a>", target_id: "a" }
                ],
                references: {
                    mdn: "https://developer.mozilla.org/fr/docs/Web/HTML/Element/nav",
                    whatwg: "https://html.spec.whatwg.org/multipage/sections.html#the-nav-element"
                }
            },
            // <section>
            {
                id: "section",
                name: "<section>",
                type: "Sémantique & Structure",

                keywords: ["section", "chapitre", "thème", "bloc", "groupe"],
                introduced_in: "HTML5", 

                syntax: "<section>...</section>",
                desc: "Définit une section thématique générale dans un document, contenant presque toujours un titre (h2-h6)[cite: 2].",
                deprecated: false,
                is_void: false,
                display_default: "block",
                permitted_content: "Contenu de flux.",

                attributes: [],

                common_events: [], 

                example: "<section>\n  <h2>Les formulaires HTML5</h2>\n  <p>Apprenez à utiliser les nouveaux types d'input.</p>\n</section>",

                interactive_playground: {
                    html: "<section class=\"features\">\n  <h3>Nos fonctionnalités</h3>\n  <p>Rapide, sécurisé et gratuit.</p>\n</section>",
                    css: ".features {\n  border: 1px solid #ddd;\n  padding: 15px;\n  margin-bottom: 20px;\n}",
                    js: "none"
                },

                structure: [
                    { part: "<section>", desc: "Balise ouvrante de section" },
                    { part: "...", desc: "Titre thématique (obligatoire sémantiquement) et paragraphes" },
                    { part: "</section>", desc: "Balise fermante" }
                ],
                compatibility: {
                    chrome: "5.0", firefox: "4.0", safari: "5.0", edge: "12.0", opera: "11.1", notes: "none"
                },
                usage: [
                    "Chaque <section> devrait idéalement commencer par un titre (<h1> à <h6>) définissant son sujet."
                ],
                accessibility: {
                    implicit_role: "region",
                    notes: "Ne devient un repère d'accessibilité (landmark) que s'il possède un titre ou un aria-labelledby."
                },
                performance_seo: [
                    "Structure logiquement le contenu long en chapitres clairs pour les moteurs de recherche[cite: 2]."
                ],
                common_mistakes: [
                    "Utiliser <section> comme un simple conteneur visuel (pour ça, utilisez <div>)."
                ],
                related_tags: [
                    { name: "<article>", target_id: "article" },
                    { name: "<div>", target_id: "div" },
                    { name: "<h1> à <h6>", target_id: "headings" }
                ],
                references: {
                    mdn: "https://developer.mozilla.org/fr/docs/Web/HTML/Element/section",
                    whatwg: "https://html.spec.whatwg.org/multipage/sections.html#the-section-element"
                }
            },
            // <article>
            {
                id: "article",
                name: "<article>",
                type: "Sémantique & Structure",

                keywords: ["article", "post", "blog", "produit", "commentaire", "indépendant"],
                introduced_in: "HTML5", 

                syntax: "<article>...</article>",
                desc: "Composant autonome et indépendant distribuable ou réutilisable (article de blog, fiche produit, commentaire)[cite: 2].",
                deprecated: false,
                is_void: false,
                display_default: "block",
                permitted_content: "Contenu de flux.",

                attributes: [],

                common_events: [], 

                example: "<article>\n  <h3>Nouveautés d'HTML5</h3>\n  <p>HTML5 apporte des balises sémantiques puissantes...</p>\n</article>",

                interactive_playground: {
                    html: "<article class=\"blog-post\">\n  <h2>Apprendre le CSS</h2>\n  <p>Le CSS permet de styliser vos balises...</p>\n</article>",
                    css: ".blog-post {\n  background: #fff;\n  box-shadow: 0 2px 5px rgba(0,0,0,0.1);\n  padding: 20px;\n  border-radius: 8px;\n}",
                    js: "none"
                },

                structure: [
                    { part: "<article>", desc: "Balise ouvrante de composant autonome" },
                    { part: "...", desc: "Titre, corps de l'article, date, auteur" },
                    { part: "</article>", desc: "Balise fermante" }
                ],
                compatibility: {
                    chrome: "5.0", firefox: "4.0", safari: "5.0", edge: "12.0", opera: "11.1", notes: "none"
                },
                usage: [
                    "Posez-vous la question : \"Ce contenu aurait-il un sens s'il était affiché tout seul, séparé du reste de la page ?\" Si oui, utilisez <article>."
                ],
                accessibility: {
                    implicit_role: "article",
                    notes: "Idéal pour structurer les lecteurs de flux RSS ou les modes 'lecture' des navigateurs."
                },
                performance_seo: [
                    "Améliore considérablement le référencement naturel des contenus longs (blogs, actualités)[cite: 2]."
                ],
                common_mistakes: [
                    "L'utiliser pour regrouper des éléments qui ne forment pas un tout cohérent (ex: grouper la navigation et le footer)."
                ],
                related_tags: [
                    { name: "<section>", target_id: "section" },
                    { name: "<address>", target_id: "address" }
                ],
                references: {
                    mdn: "https://developer.mozilla.org/fr/docs/Web/HTML/Element/article",
                    whatwg: "https://html.spec.whatwg.org/multipage/sections.html#the-article-element"
                }
            },
            // <aside>
            {
                id: "aside",
                name: "<aside>",
                type: "Sémantique & Structure",

                keywords: ["aside", "sidebar", "latéral", "secondaire", "encadré"],
                introduced_in: "HTML5", 

                syntax: "<aside>...</aside>",
                desc: "Représente un contenu secondaire ou périphérique indirectement lié au contenu principal (barre latérale, encadré)[cite: 2].",
                deprecated: false,
                is_void: false,
                display_default: "block",
                permitted_content: "Contenu de flux.",

                attributes: [],

                common_events: [], 

                example: "<aside>\n  <h4>Astuce Pro</h4>\n  <p>Pensez à toujours renseigner l'attribut alt sur vos images.</p>\n</aside>",

                interactive_playground: {
                    html: "<main>\n  <p>Texte principal du cours...</p>\n</main>\n<aside class=\"tip-box\">\n  <strong>Note :</strong> Ce détail est optionnel.\n</aside>",
                    css: ".tip-box {\n  background-color: #fff3cd;\n  color: #856404;\n  padding: 15px;\n  border-left: 5px solid #ffeeba;\n  margin-top: 10px;\n}",
                    js: "none"
                },

                structure: [
                    { part: "<aside>", desc: "Balise ouvrante de l'encart secondaire" },
                    { part: "...", desc: "Contenu périphérique (liens annexes, publicités, citations)" },
                    { part: "</aside>", desc: "Balise fermante" }
                ],
                compatibility: {
                    chrome: "5.0", firefox: "4.0", safari: "5.0", edge: "12.0", opera: "11.1", notes: "none"
                },
                usage: [
                    "Généralement affiché comme une colonne latérale (sidebar) via CSS, mais peut aussi être un simple encart de texte au milieu d'un article."
                ],
                accessibility: {
                    implicit_role: "complementary",
                    notes: "C'est un repère (landmark) 'complementary' qui aide les utilisateurs à différencier le sujet principal de ses annexes."
                },
                performance_seo: [
                    "Indique aux moteurs de recherche que ce contenu, bien qu'utile, est moins important que le contenu du <main>."
                ],
                common_mistakes: [
                    "S'en servir pour encadrer du contenu indispensable à la bonne compréhension de l'article."
                ],
                related_tags: [
                    { name: "<main>", target_id: "main" },
                    { name: "<article>", target_id: "article" }
                ],
                references: {
                    mdn: "https://developer.mozilla.org/fr/docs/Web/HTML/Element/aside",
                    whatwg: "https://html.spec.whatwg.org/multipage/sections.html#the-aside-element"
                }
            },
            // <div>
            {
                id: "div",
                name: "<div>",
                type: "Sémantique & Structure",

                keywords: ["div", "conteneur", "boîte", "groupe", "structure", "générique"],
                introduced_in: "HTML 2.0", 

                syntax: "<div>...</div>",
                desc: "Conteneur générique de niveau bloc, sans valeur sémantique particulière, utilisé principalement pour la mise en page CSS et la manipulation JS.",
                deprecated: false,
                is_void: false,
                display_default: "block",
                permitted_content: "Contenu de flux.",

                attributes: [],

                common_events: ["click", "mouseover", "mouseout"], 

                example: "<div class=\"carte-produit\">\n  <h2>Produit A</h2>\n  <p>Prix : 10€</p>\n</div>",

                interactive_playground: {
                    html: "<div class=\"flex-container\">\n  <div class=\"box\">Boîte 1</div>\n  <div class=\"box\">Boîte 2</div>\n</div>",
                    css: ".flex-container {\n  display: flex;\n  gap: 10px;\n}\n.box {\n  background: #e74c3c;\n  color: white;\n  padding: 20px;\n  border-radius: 4px;\n}",
                    js: "none"
                },

                structure: [
                    { part: "<div>", desc: "Balise ouvrante du conteneur" },
                    { part: "...", desc: "N'importe quel autre contenu HTML" },
                    { part: "</div>", desc: "Balise fermante" }
                ],
                compatibility: {
                    chrome: "1.0", firefox: "1.0", safari: "1.0", edge: "12.0", opera: "15.0", notes: "none"
                },
                usage: [
                    "À n'utiliser qu'en dernier recours, lorsqu'aucune autre balise sémantique (comme <section>, <article> ou <nav>) ne correspond au besoin[cite: 2]."
                ],
                accessibility: {
                    implicit_role: "generic",
                    notes: "N'apporte aucune signification aux lecteurs d'écran."
                },
                performance_seo: [
                    "L'abus de balises <div> imbriquées ('div soup') augmente la taille du DOM et peut ralentir les performances de la page."
                ],
                common_mistakes: [
                    "L'utiliser pour faire un bouton cliquable au lieu d'utiliser la vraie balise <button>."
                ],
                related_tags: [
                    { name: "<span>", target_id: "span" },
                    { name: "<section>", target_id: "section" }
                ],
                references: {
                    mdn: "https://developer.mozilla.org/fr/docs/Web/HTML/Element/div",
                    whatwg: "https://html.spec.whatwg.org/multipage/grouping-content.html#the-div-element"
                }
            },
            // <hgroup>
            {
                id: "hgroup",
                name: "<hgroup>",
                type: "Sémantique & Structure",

                keywords: ["hgroup", "titre", "groupe", "sous-titre"],
                introduced_in: "HTML5", 

                syntax: "<hgroup>...</hgroup>",
                desc: "Représente le titre principal et les contenus associés qui le qualifient (comme un sous-titre ou une description alternative).",
                deprecated: false,
                is_void: false,
                display_default: "block",
                permitted_content: "Au moins un élément de titre (<h1> à <h6>) et un ou plusieurs éléments <p>.",

                attributes: [],

                common_events: [], 

                example: "<hgroup>\n  <h1>Guide HTML5</h1>\n  <p>La référence complète des balises web</p>\n</hgroup>",

                interactive_playground: {
                    html: "<hgroup class=\"titre-groupe\">\n  <h1>L'Univers</h1>\n  <p>Un voyage à travers les étoiles</p>\n</hgroup>",
                    css: ".titre-groupe h1 {\n  margin-bottom: 0;\n}\n.titre-groupe p {\n  margin-top: 5px;\n  color: #7f8c8d;\n  font-style: italic;\n}",
                    js: "none"
                },

                structure: [
                    { part: "<hgroup>", desc: "Balise ouvrante" },
                    { part: "...", desc: "Une balise de titre (h1-h6) couplée à des balises de paragraphe (<p>)" },
                    { part: "</hgroup>", desc: "Balise fermante" }
                ],
                compatibility: {
                    chrome: "5.0", firefox: "4.0", safari: "5.0", edge: "12.0", opera: "11.1", notes: "Les spécifications ont récemment changé pour inclure les éléments <p> comme sous-titres officiels."
                },
                usage: [
                    "Utile pour s'assurer que les sous-titres (<p>) rattachés esthétiquement à un titre n'interfèrent pas avec le plan structurel du document."
                ],
                accessibility: {
                    implicit_role: "group",
                    notes: "Lie sémantiquement le titre principal à son texte d'accompagnement direct."
                },
                performance_seo: [
                    "Aide à préserver une hiérarchie de titres logique (h1, puis h2, puis h3) sans insérer de faux niveaux de titres pour des raisons de design."
                ],
                common_mistakes: [
                    "Mettre deux balises de titres différentes (ex: <h1> et <h2>) dans un <hgroup>. (C'était l'ancienne méthode HTML5, remplacée aujourd'hui par l'utilisation de <p>)."
                ],
                related_tags: [
                    { name: "<h1> à <h6>", target_id: "headings" },
                    { name: "<header>", target_id: "header" }
                ],
                references: {
                    mdn: "https://developer.mozilla.org/fr/docs/Web/HTML/Element/hgroup",
                    whatwg: "https://html.spec.whatwg.org/multipage/sections.html#the-hgroup-element"
                }
            },
            // <address>
            {
                id: "address",
                name: "<address>",
                type: "Sémantique & Structure",

                keywords: ["address", "adresse", "contact", "auteur", "coordonnées"],
                introduced_in: "HTML 1.0", 

                syntax: "<address>...</address>",
                desc: "Fournit les informations de contact pour l'auteur ou le propriétaire du document ou de l'article[cite: 2].",
                deprecated: false,
                is_void: false,
                display_default: "block",
                permitted_content: "Contenu de flux (mais pas de titres <h1>-<h6>, ni d'éléments sectionnants comme <article>, <aside>, <section>, <nav>, ou un autre <address>).",

                attributes: [],

                common_events: [], 

                example: "<address>\n  Contactez l'auteur : <a href=\"mailto:contact@codepedia.fr\">contact@codepedia.fr</a>\n</address>",

                interactive_playground: {
                    html: "<address class=\"contact-info\">\n  Écrit par <a href=\"#\">Alice</a>.<br>\n  Visitez notre <a href=\"/lieu\">bureau principal</a>.<br>\n  Paris, France.\n</address>",
                    css: ".contact-info {\n  font-style: italic;\n  border-top: 1px solid #ccc;\n  padding-top: 10px;\n}",
                    js: "none"
                },

                structure: [
                    { part: "<address>", desc: "Balise ouvrante de coordonnées" },
                    { part: "...", desc: "Texte, liens vers un email, un réseau social ou des coordonnées physiques" },
                    { part: "</address>", desc: "Balise fermante" }
                ],
                compatibility: {
                    chrome: "1.0", firefox: "1.0", safari: "1.0", edge: "12.0", opera: "15.0", notes: "Le navigateur affiche par défaut le contenu en italique."
                },
                usage: [
                    "Se place souvent dans un <article> ou un <footer>."
                ],
                accessibility: {
                    implicit_role: "group",
                    notes: "none"
                },
                performance_seo: [
                    "Les informations de contact pertinentes sont lues et favorisées par les moteurs de recherche pour le SEO local."
                ],
                common_mistakes: [
                    "Utiliser <address> pour représenter n'importe quelle adresse postale au hasard (ex: celle d'un magasin dans un article) plutôt que celle de l'auteur du document."
                ],
                related_tags: [
                    { name: "<footer>", target_id: "footer" },
                    { name: "<a>", target_id: "a" }
                ],
                references: {
                    mdn: "https://developer.mozilla.org/fr/docs/Web/HTML/Element/address",
                    whatwg: "https://html.spec.whatwg.org/multipage/sections.html#the-address-element"
                }
            },
            // <search>
            {
                id: "search",
                name: "<search>",
                type: "Sémantique & Structure",

                keywords: ["search", "recherche", "filtre", "formulaire", "rechercher"],
                introduced_in: "HTML Living Standard", 

                syntax: "<search>...</search>",
                desc: "Représente la partie du document qui contient un formulaire de recherche ou un outil de filtrage.",
                deprecated: false,
                is_void: false,
                display_default: "block",
                permitted_content: "Contenu de flux (généralement une balise <form> avec des champs de saisie et boutons).",

                attributes: [],

                common_events: [], 

                example: "<search>\n  <form action=\"/recherche\">\n    <input type=\"search\" name=\"q\" placeholder=\"Trouver un module...\">\n    <button type=\"submit\">Go</button>\n  </form>\n</search>",

                interactive_playground: {
                    html: "<search>\n  <form class=\"search-bar\">\n    <input type=\"search\" placeholder=\"Chercher...\" />\n    <button type=\"button\">🔎</button>\n  </form>\n</search>",
                    css: ".search-bar {\n  display: flex;\n  gap: 5px;\n}\n.search-bar input {\n  padding: 5px;\n}",
                    js: "none"
                },

                structure: [
                    { part: "<search>", desc: "Balise ouvrante de l'outil de recherche" },
                    { part: "...", desc: "Champs de recherche, filtres et balises <form>" },
                    { part: "</search>", desc: "Balise fermante" }
                ],
                compatibility: {
                    chrome: "118.0", firefox: "118.0", safari: "17.0", edge: "118.0", opera: "104.0", notes: "Balise très récente ajoutée fin 2023 à la norme HTML."
                },
                usage: [
                    "Utilisez-la pour englober tout dispositif permettant à l'utilisateur de chercher ou filtrer le contenu du site."
                ],
                accessibility: {
                    implicit_role: "search",
                    notes: "Rend inutile l'utilisation de l'attribut 'role=\"search\"' sur les formulaires de recherche."
                },
                performance_seo: [
                    "Aide les moteurs de recherche à identifier l'interface de recherche interne du site sans ambiguïté."
                ],
                common_mistakes: [
                    "Oublier d'utiliser la balise <form> à l'intérieur de <search> si vous souhaitez envoyer une requête serveur."
                ],
                related_tags: [
                    { name: "<form>", target_id: "form" },
                    { name: "<input>", target_id: "input" }
                ],
                references: {
                    mdn: "https://developer.mozilla.org/fr/docs/Web/HTML/Element/search",
                    whatwg: "https://html.spec.whatwg.org/multipage/grouping-content.html#the-search-element"
                }
            }
        ]
    },
    {
        id: "texte",
        name: "Titres, Textes & Listes",
        icon: "✍️",
        tags: [
            {
                id: "headings",
                name: "<h1> à <h6>",
                type: "Titres & Textes",

                // --- 1. Moteur de recherche et Histoire ---
                keywords: ["h1", "h2", "h3", "h4", "h5", "h6", "titre", "heading", "seo"],
                introduced_in: "HTML 1.0", 

                syntax: "<h1>Titre Principal</h1>",
                desc: "Six niveaux de titres hiérarchiques. <h1> est le titre suprême (idéalement unique par page pour le SEO), descendant jusqu'à <h6>[cite: 3].",
                deprecated: false,
                is_void: false,
                display_default: "block",
                permitted_content: "Contenu de flux (phrasing content).",

                attributes: [], // Utilise principalement les attributs globaux

                // --- 3. Événements JS courants ---
                common_events: [], 

                example: "<h1>Titre 1 (Principal)</h1>\n<h2>Titre 2 (Sous-section)</h2>\n<h3>Titre 3 (Sous-partie)</h3>",

                // --- 4. Code pour un éditeur interactif (Playground) ---
                interactive_playground: {
                    html: "<h1>Titre de niveau 1</h1>\n<h2>Titre de niveau 2</h2>\n<h3>Titre de niveau 3</h3>",
                    css: "h1 { color: #2c3e50; border-bottom: 2px solid #3498db; }\nh2 { color: #34495e; }",
                    js: "none"
                },

                structure: [
                    { part: "<h1>", desc: "Balise ouvrante définissant le niveau de titre" },
                    { part: "Texte...", desc: "Le texte du titre" },
                    { part: "</h1>", desc: "Balise fermante" }
                ],
                compatibility: {
                    chrome: "1.0", firefox: "1.0", safari: "1.0", edge: "12.0", opera: "15.0", notes: "none"
                },
                usage: [
                    "Respectez toujours l'ordre hiérarchique : ne passez pas d'un <h1> à un <h3> sans utiliser de <h2> entre les deux."
                ],
                accessibility: {
                    implicit_role: "heading",
                    notes: "La hiérarchie des titres est le principal moyen de navigation pour les utilisateurs de lecteurs d'écran."
                },
                performance_seo: [
                    "Le titre <h1> est l'un des éléments les plus importants pour le référencement (SEO). Il doit être unique et décrire le sujet principal de la page[cite: 3]."
                ],
                common_mistakes: [
                    "Utiliser les balises de titre uniquement pour modifier visuellement la taille du texte (utilisez plutôt CSS pour cela)."
                ],
                related_tags: [
                    { name: "<hgroup>", target_id: "hgroup" },
                    { name: "<p>", target_id: "p" },
                    { name: "<header>", target_id: "header" }
                ],
                references: {
                    mdn: "https://developer.mozilla.org/fr/docs/Web/HTML/Element/Heading_Elements",
                    whatwg: "https://html.spec.whatwg.org/multipage/sections.html#the-h1,-h2,-h3,-h4,-h5,-and-h6-elements"
                }
            },
            {
                id: "p",
                name: "<p>",
                type: "Titres & Textes",

                keywords: ["p", "paragraphe", "texte", "bloc de texte"],
                introduced_in: "HTML 1.0", 

                syntax: "<p>Texte du paragraphe...</p>",
                desc: "Balise de base pour structurer un bloc de texte ou paragraphe de lecture[cite: 3].",
                deprecated: false,
                is_void: false,
                display_default: "block",
                permitted_content: "Contenu phrasé (phrasing content) : texte, <a>, <strong>, <em>, <span>, etc.",

                attributes: [],

                common_events: [], 

                example: "<p>HTML5 est le langage standard du Web pour structurer vos pages.</p>",

                interactive_playground: {
                    html: "<p>Ceci est un premier paragraphe de texte.</p>\n<p>Ceci est un second paragraphe, automatiquement séparé par une marge.</p>",
                    css: "p {\n  line-height: 1.6;\n  color: #333;\n  margin-bottom: 15px;\n}",
                    js: "none"
                },

                structure: [
                    { part: "<p>", desc: "Balise ouvrante de paragraphe" },
                    { part: "...", desc: "Le contenu textuel" },
                    { part: "</p>", desc: "Balise fermante" }
                ],
                compatibility: {
                    chrome: "1.0", firefox: "1.0", safari: "1.0", edge: "12.0", opera: "15.0", notes: "none"
                },
                usage: [
                    "Utilisez <p> pour tout bloc de texte courant."
                ],
                accessibility: {
                    implicit_role: "paragraph",
                    notes: "Laissez le navigateur gérer les marges entre les paragraphes au lieu d'utiliser de multiples balises <br>."
                },
                performance_seo: [],
                common_mistakes: [
                    "Placer des éléments de niveau bloc (comme <div> ou d'autres <p>) à l'intérieur d'un <p>."
                ],
                related_tags: [
                    { name: "<h1> à <h6>", target_id: "headings" },
                    { name: "<br>", target_id: "br" }
                ],
                references: {
                    mdn: "https://developer.mozilla.org/fr/docs/Web/HTML/Element/p",
                    whatwg: "https://html.spec.whatwg.org/multipage/grouping-content.html#the-p-element"
                }
            },
            {
                id: "hr",
                name: "<hr>",
                type: "Titres & Textes",

                keywords: ["hr", "ligne", "séparateur", "rupture", "horizontal"],
                introduced_in: "HTML 2.0", 

                syntax: "<hr>",
                desc: "Ligne horizontale représentant une rupture thématique ou un changement de sujet entre deux paragraphes[cite: 3].",
                deprecated: false,
                is_void: true,
                display_default: "block",
                permitted_content: "none",

                attributes: [],

                common_events: [], 

                example: "<p>Fin du premier chapitre.</p>\n<hr>\n<p>Début du second chapitre.</p>",

                interactive_playground: {
                    html: "<p>Première partie de l'article.</p>\n<hr class=\"separation\">\n<p>Seconde partie de l'article, après un changement de contexte.</p>",
                    css: ".separation {\n  border: 0;\n  height: 2px;\n  background: #3498db;\n  margin: 20px 0;\n}",
                    js: "none"
                },

                structure: [
                    { part: "<hr>", desc: "Balise orpheline (auto-fermante) créant la séparation thématique" }
                ],
                compatibility: {
                    chrome: "1.0", firefox: "1.0", safari: "1.0", edge: "12.0", opera: "15.0", notes: "none"
                },
                usage: [
                    "Bien qu'elle s'affiche comme une ligne horizontale, sa fonction première en HTML5 est sémantique (changement de sujet)."
                ],
                accessibility: {
                    implicit_role: "separator",
                    notes: "Annonce une séparation claire aux lecteurs d'écran."
                },
                performance_seo: [],
                common_mistakes: [
                    "L'utiliser uniquement pour des raisons de décoration esthétique. Pour tirer un trait décoratif, préférez la propriété CSS 'border-bottom' ou 'border-top'[cite: 5]."
                ],
                related_tags: [
                    { name: "<br>", target_id: "br" },
                    { name: "<p>", target_id: "p" }
                ],
                references: {
                    mdn: "https://developer.mozilla.org/fr/docs/Web/HTML/Element/hr",
                    whatwg: "https://html.spec.whatwg.org/multipage/grouping-content.html#the-hr-element"
                }
            },
            {
                id: "pre",
                name: "<pre>",
                type: "Titres & Textes",

                keywords: ["pre", "préformaté", "code", "espaces", "tabulations"],
                introduced_in: "HTML 2.0", 

                syntax: "<pre>Texte formaté</pre>",
                desc: "Affiche du texte préformaté en conservant exactement les espaces, tabulations et retours à la ligne (idéal pour le code)[cite: 3].",
                deprecated: false,
                is_void: false,
                display_default: "block",
                permitted_content: "Contenu phrasé (souvent une balise <code>).",

                attributes: [],

                common_events: [], 

                example: "<pre>\nfunction bonjour() {\n    console.log('Salut !');\n}\n</pre>",

                interactive_playground: {
                    html: "<pre class=\"code-block\">\n  <!-- Les espaces sont préservés ! -->\n  {\n    \"nom\": \"CodePedia\",\n    \"type\": \"Encyclopédie\"\n  }\n</pre>",
                    css: ".code-block {\n  background-color: #f4f4f4;\n  padding: 15px;\n  border-radius: 5px;\n  font-family: monospace;\n}",
                    js: "none"
                },

                structure: [
                    { part: "<pre>", desc: "Balise ouvrante de texte préformaté" },
                    { part: "...", desc: "Texte où les espaces et retours à la ligne sont respectés" },
                    { part: "</pre>", desc: "Balise fermante" }
                ],
                compatibility: {
                    chrome: "1.0", firefox: "1.0", safari: "1.0", edge: "12.0", opera: "15.0", notes: "none"
                },
                usage: [
                    "Souvent utilisé en combinaison avec la balise <code> pour afficher des extraits de code source."
                ],
                accessibility: {
                    implicit_role: "none",
                    notes: "none"
                },
                performance_seo: [],
                common_mistakes: [
                    "Oublier que le texte à l'intérieur d'un <pre> ne revient pas automatiquement à la ligne et peut déborder de l'écran."
                ],
                related_tags: [
                    { name: "<code>", target_id: "code" },
                    { name: "<blockquote>", target_id: "blockquote" }
                ],
                references: {
                    mdn: "https://developer.mozilla.org/fr/docs/Web/HTML/Element/pre",
                    whatwg: "https://html.spec.whatwg.org/multipage/grouping-content.html#the-pre-element"
                }
            },
            {
                id: "blockquote",
                name: "<blockquote>",
                type: "Titres & Textes",

                keywords: ["blockquote", "citation", "source", "retrait", "référence"],
                introduced_in: "HTML 1.0", 

                syntax: "<blockquote cite=\"URL\">...</blockquote>",
                desc: "Section citant une source externe longue, affichée généralement en retrait[cite: 3].",
                deprecated: false,
                is_void: false,
                display_default: "block",
                permitted_content: "Contenu de flux (flow content).",

                attributes: [
                    { name: "cite", required: false, type: "URL", desc: "URL de la source de la citation." }
                ],

                common_events: [], 

                example: "<blockquote cite=\"https://w3.org\">\n  « Le pouvoir du Web est dans son universalité. »\n</blockquote>",

                interactive_playground: {
                    html: "<blockquote class=\"quote\">\n  <p>L'imagination est plus importante que le savoir.</p>\n</blockquote>",
                    css: ".quote {\n  border-left: 5px solid #ccc;\n  margin: 1.5em 10px;\n  padding: 0.5em 10px;\n  font-style: italic;\n  background: #f9f9f9;\n}",
                    js: "none"
                },

                structure: [
                    { part: "<blockquote", desc: "Balise ouvrante de citation" },
                    { part: " cite=\"...\"", desc: "Attribut optionnel pointant vers la source" },
                    { part: ">", desc: "Fermeture de la balise ouvrante" },
                    { part: "...", desc: "Contenu cité (généralement dans un <p>)" },
                    { part: "</blockquote>", desc: "Balise fermante" }
                ],
                compatibility: {
                    chrome: "1.0", firefox: "1.0", safari: "1.0", edge: "12.0", opera: "15.0", notes: "none"
                },
                usage: [
                    "À utiliser pour les citations longues (au niveau bloc). Pour les citations courtes au milieu d'une phrase, utilisez la balise <q>."
                ],
                accessibility: {
                    implicit_role: "none",
                    notes: "Annonce aux lecteurs d'écran qu'il s'agit d'une citation d'une autre source."
                },
                performance_seo: [
                    "L'attribut cite permet de relier sémantiquement la citation à sa page d'origine."
                ],
                common_mistakes: [
                    "Utiliser <blockquote> uniquement pour créer un effet de retrait visuel ou une marge. (C'est le rôle du CSS)."
                ],
                related_tags: [
                    { name: "<q>", target_id: "q" },
                    { name: "<cite>", target_id: "cite" }
                ],
                references: {
                    mdn: "https://developer.mozilla.org/fr/docs/Web/HTML/Element/blockquote",
                    whatwg: "https://html.spec.whatwg.org/multipage/grouping-content.html#the-blockquote-element"
                }
            },
            {
                id: "ul",
                name: "<ul>",
                type: "Titres & Textes",

                keywords: ["ul", "liste", "puces", "non ordonnée", "menu"],
                introduced_in: "HTML 1.0", 

                syntax: "<ul><li>Élément</li></ul>",
                desc: "Liste à puces non ordonnée, pour des éléments dont l'ordre n'a pas d'importance numérique (comme un menu de navigation)[cite: 3].",
                deprecated: false,
                is_void: false,
                display_default: "block",
                permitted_content: "Uniquement des éléments <li>.",

                attributes: [],

                common_events: [], 

                example: "<ul>\n  <li>HTML</li>\n  <li>CSS</li>\n  <li>JavaScript</li>\n</ul>",

                interactive_playground: {
                    html: "<ul class=\"nav-list\">\n  <li>Accueil</li>\n  <li>Profil</li>\n  <li>Paramètres</li>\n</ul>",
                    css: ".nav-list {\n  list-style-type: square;\n  color: #2980b9;\n}",
                    js: "none"
                },

                structure: [
                    { part: "<ul>", desc: "Balise ouvrante de la liste à puces" },
                    { part: "...", desc: "Éléments de liste obligatoires (<li>)" },
                    { part: "</ul>", desc: "Balise fermante" }
                ],
                compatibility: {
                    chrome: "1.0", firefox: "1.0", safari: "1.0", edge: "12.0", opera: "15.0", notes: "none"
                },
                usage: [
                    "En développement web, on utilise presque toujours des listes (<ul>) pour créer des menus de navigation[cite: 6]."
                ],
                accessibility: {
                    implicit_role: "list",
                    notes: "Annonce automatiquement le nombre d'éléments de la liste aux lecteurs d'écran."
                },
                performance_seo: [
                    "Structure de manière claire et aérée les informations, favorisant l'indexation et l'apparition dans les extraits optimisés (Featured Snippets)."
                ],
                common_mistakes: [
                    "Insérer du texte libre, des paragraphes ou des liens directement comme enfants de <ul> au lieu de les placer dans les <li>."
                ],
                related_tags: [
                    { name: "<li>", target_id: "li" },
                    { name: "<ol>", target_id: "ol" },
                    { name: "<nav>", target_id: "nav" }
                ],
                references: {
                    mdn: "https://developer.mozilla.org/fr/docs/Web/HTML/Element/ul",
                    whatwg: "https://html.spec.whatwg.org/multipage/grouping-content.html#the-ul-element"
                }
            },
            {
                id: "ol",
                name: "<ol>",
                type: "Titres & Textes",

                keywords: ["ol", "liste", "numérotée", "ordonnée", "étapes"],
                introduced_in: "HTML 1.0", 

                syntax: "<ol><li>Étape</li></ol>",
                desc: "Liste ordonnée numérotée (1, 2, 3...) pour des étapes de tutoriel ou classements[cite: 3].",
                deprecated: false,
                is_void: false,
                display_default: "block",
                permitted_content: "Uniquement des éléments <li>.",

                attributes: [
                    { name: "start", required: false, type: "Nombre", desc: "Définit la valeur numérique de départ de la liste." },
                    { name: "reversed", required: false, type: "Booléen", desc: "Indique que la liste est numérotée dans l'ordre décroissant." },
                    { name: "type", required: false, type: "Texte", desc: "Type de marqueur (1, a, A, i, I)." }
                ],

                common_events: [], 

                example: "<ol>\n  <li>Ouvrir l'éditeur de code</li>\n  <li>Créer le fichier index.html</li>\n  <li>Tester dans le navigateur</li>\n</ol>",

                interactive_playground: {
                    html: "<ol type=\"A\">\n  <li>Étape Alpha</li>\n  <li>Étape Beta</li>\n  <li>Étape Gamma</li>\n</ol>",
                    css: "ol {\n  font-weight: bold;\n  color: #c0392b;\n}",
                    js: "none"
                },

                structure: [
                    { part: "<ol>", desc: "Balise ouvrante de la liste numérotée" },
                    { part: "...", desc: "Éléments de liste obligatoires (<li>)" },
                    { part: "</ol>", desc: "Balise fermante" }
                ],
                compatibility: {
                    chrome: "1.0", firefox: "1.0", safari: "1.0", edge: "12.0", opera: "15.0", notes: "L'attribut reversed est pris en charge sur les navigateurs modernes."
                },
                usage: [
                    "Utilisez <ol> lorsque la séquence ou l'ordre chronologique des éléments a une importance sémantique."
                ],
                accessibility: {
                    implicit_role: "list",
                    notes: "none"
                },
                performance_seo: [
                    "Idéal pour les articles de type 'Top 10' ou 'Tutoriel pas à pas' très appréciés par les moteurs de recherche."
                ],
                common_mistakes: [
                    "Utiliser <ul> en écrivant les chiffres manuellement dans le texte (ex: <li>1. Étape</li>), ce qui casse la sémantique de numérotation."
                ],
                related_tags: [
                    { name: "<li>", target_id: "li" },
                    { name: "<ul>", target_id: "ul" }
                ],
                references: {
                    mdn: "https://developer.mozilla.org/fr/docs/Web/HTML/Element/ol",
                    whatwg: "https://html.spec.whatwg.org/multipage/grouping-content.html#the-ol-element"
                }
            },
            {
                id: "li",
                name: "<li>",
                type: "Titres & Textes",

                keywords: ["li", "élément", "liste", "puce", "point"],
                introduced_in: "HTML 1.0", 

                syntax: "<li>Élément</li>",
                desc: "Élément unitaire de liste. Doit obligatoirement être placé dans un parent <ul>, <ol> ou <menu>[cite: 3].",
                deprecated: false,
                is_void: false,
                display_default: "list-item",
                permitted_content: "Contenu de flux (peut contenir des paragraphes, des liens, voire d'autres listes imbriquées).",

                attributes: [
                    { name: "value", required: false, type: "Nombre", desc: "Modifie la numérotation d'un élément précis (fonctionne uniquement dans un <ol>)." }
                ],

                common_events: [], 

                example: "<li>Élément de liste</li>",

                interactive_playground: {
                    html: "<ul>\n  <li>Élément parent\n    <ul>\n      <li>Sous-élément</li>\n    </ul>\n  </li>\n</ul>",
                    css: "li {\n  margin-bottom: 5px;\n}",
                    js: "none"
                },

                structure: [
                    { part: "<li>", desc: "Balise ouvrante de l'élément de liste" },
                    { part: "...", desc: "Contenu de la puce" },
                    { part: "</li>", desc: "Balise fermante" }
                ],
                compatibility: {
                    chrome: "1.0", firefox: "1.0", safari: "1.0", edge: "12.0", opera: "15.0", notes: "none"
                },
                usage: [
                    "Un <li> peut tout à fait contenir une autre liste (<ul> ou <ol>) pour créer des listes imbriquées."
                ],
                accessibility: {
                    implicit_role: "listitem",
                    notes: "Annonce la position de l'élément au lecteur d'écran (ex: 'Élément 2 sur 5')."
                },
                performance_seo: [],
                common_mistakes: [
                    "Utiliser <li> de manière isolée sans le parent obligatoire <ul> ou <ol>."
                ],
                related_tags: [
                    { name: "<ul>", target_id: "ul" },
                    { name: "<ol>", target_id: "ol" }
                ],
                references: {
                    mdn: "https://developer.mozilla.org/fr/docs/Web/HTML/Element/li",
                    whatwg: "https://html.spec.whatwg.org/multipage/grouping-content.html#the-li-element"
                }
            },
            {
                id: "dl",
                name: "<dl>",
                type: "Titres & Textes",

                keywords: ["dl", "liste", "description", "définition", "dictionnaire"],
                introduced_in: "HTML 1.0", 

                syntax: "<dl><dt>Terme</dt><dd>Définition</dd></dl>",
                desc: "Liste de description (Description List). Déclare qu'une liste de définitions va commencer (idéal pour une encyclopédie ou un dictionnaire)[cite: 2, 3, 6].",
                deprecated: false,
                is_void: false,
                display_default: "block",
                permitted_content: "Uniquement des groupes de <dt> et <dd> (et éventuellement des <div> qui les englobent).",

                attributes: [],

                common_events: [], 

                example: "<dl>\n  <dt>Array</dt>\n  <dd>Un objet qui permet de stocker une collection d'éléments.</dd>\n</dl>",

                interactive_playground: {
                    html: "<dl class=\"glossary\">\n  <dt>HTML</dt>\n  <dd>Langage de structuration de la page.</dd>\n  <dt>CSS</dt>\n  <dd>Langage de présentation.</dd>\n</dl>",
                    css: ".glossary dt {\n  font-weight: bold;\n  color: #16a085;\n}\n.glossary dd {\n  margin-bottom: 10px;\n}",
                    js: "none"
                },

                structure: [
                    { part: "<dl>", desc: "Balise ouvrante de la liste de descriptions" },
                    { part: "...", desc: "Couples de termes (<dt>) et de détails (<dd>)" },
                    { part: "</dl>", desc: "Balise fermante" }
                ],
                compatibility: {
                    chrome: "1.0", firefox: "1.0", safari: "1.0", edge: "12.0", opera: "15.0", notes: "L'imbrication dans un <div> pour faciliter le style CSS est valide en HTML5."
                },
                usage: [
                    "Particulièrement adapté aux glossaires, métadonnées structurées (nom: valeur), et bases de connaissances[cite: 6]."
                ],
                accessibility: {
                    implicit_role: "none",
                    notes: "Lie sémantiquement les termes à leurs définitions."
                },
                performance_seo: [
                    "Donne un signal très fort aux moteurs de recherche qu'un concept est en train d'être défini (excellent pour les résultats 'Questions fréquentes')."
                ],
                common_mistakes: [
                    "Mettre du texte libre ou des paragraphes entre les <dt> et <dd>."
                ],
                related_tags: [
                    { name: "<dt>", target_id: "dt" },
                    { name: "<dd>", target_id: "dd" }
                ],
                references: {
                    mdn: "https://developer.mozilla.org/fr/docs/Web/HTML/Element/dl",
                    whatwg: "https://html.spec.whatwg.org/multipage/grouping-content.html#the-dl-element"
                }
            },
            {
                id: "dt",
                name: "<dt>",
                type: "Titres & Textes",

                keywords: ["dt", "terme", "mot", "description term", "définition"],
                introduced_in: "HTML 1.0", 

                syntax: "<dt>Terme</dt>",
                desc: "Terme de description (Description Term). Contient le terme ou le mot-clé que vous voulez définir à l'intérieur d'une balise <dl>[cite: 3, 6].",
                deprecated: false,
                is_void: false,
                display_default: "block",
                permitted_content: "Contenu de flux, sans éléments de sectionnement ni de titres.",

                attributes: [],

                common_events: [], 

                example: "<dt>console.log()</dt>",

                interactive_playground: {
                    html: "<dl>\n  <dt>Moteur de recherche</dt>\n  <dd>Outil pour trouver des ressources web.</dd>\n</dl>",
                    css: "dt {\n  font-size: 1.2em;\n  border-bottom: 1px solid #ccc;\n  margin-top: 10px;\n}",
                    js: "none"
                },

                structure: [
                    { part: "<dt>", desc: "Balise ouvrante du terme" },
                    { part: "Texte...", desc: "Le mot-clé à expliquer" },
                    { part: "</dt>", desc: "Balise fermante" }
                ],
                compatibility: {
                    chrome: "1.0", firefox: "1.0", safari: "1.0", edge: "12.0", opera: "15.0", notes: "none"
                },
                usage: [
                    "Un <dt> doit toujours être suivi d'au moins un élément <dd>."
                ],
                accessibility: {
                    implicit_role: "term",
                    notes: "none"
                },
                performance_seo: [],
                common_mistakes: [
                    "L'utiliser en dehors d'une liste <dl>."
                ],
                related_tags: [
                    { name: "<dl>", target_id: "dl" },
                    { name: "<dd>", target_id: "dd" }
                ],
                references: {
                    mdn: "https://developer.mozilla.org/fr/docs/Web/HTML/Element/dt",
                    whatwg: "https://html.spec.whatwg.org/multipage/grouping-content.html#the-dt-element"
                }
            },
            {
                id: "dd",
                name: "<dd>",
                type: "Titres & Textes",

                keywords: ["dd", "définition", "détail", "description details"],
                introduced_in: "HTML 1.0", 

                syntax: "<dd>Définition du terme</dd>",
                desc: "Détails de description (Description Details). Contient la définition du mot-clé précédent (<dt>) dans une liste <dl>[cite: 3, 6].",
                deprecated: false,
                is_void: false,
                display_default: "block",
                permitted_content: "Contenu de flux (phrases, paragraphes, etc.).",

                attributes: [],

                common_events: [], 

                example: "<dd>Fonction qui affiche un message dans la console.</dd>",

                interactive_playground: {
                    html: "<dl>\n  <dt>JavaScript</dt>\n  <dd>Langage de script orienté objet.</dd>\n  <dd>Utilisé majoritairement côté client pour le web interactif.</dd>\n</dl>",
                    css: "dd {\n  margin-left: 20px;\n  color: #555;\n}",
                    js: "none"
                },

                structure: [
                    { part: "<dd>", desc: "Balise ouvrante du détail" },
                    { part: "Texte...", desc: "L'explication ou la définition" },
                    { part: "</dd>", desc: "Balise fermante" }
                ],
                compatibility: {
                    chrome: "1.0", firefox: "1.0", safari: "1.0", edge: "12.0", opera: "15.0", notes: "none"
                },
                usage: [
                    "Vous pouvez utiliser plusieurs éléments <dd> à la suite pour définir le même terme <dt>."
                ],
                accessibility: {
                    implicit_role: "definition",
                    notes: "none"
                },
                performance_seo: [],
                common_mistakes: [
                    "L'utiliser sans balise <dt> préalable dans le <dl>."
                ],
                related_tags: [
                    { name: "<dl>", target_id: "dl" },
                    { name: "<dt>", target_id: "dt" }
                ],
                references: {
                    mdn: "https://developer.mozilla.org/fr/docs/Web/HTML/Element/dd",
                    whatwg: "https://html.spec.whatwg.org/multipage/grouping-content.html#the-dd-element"
                }
            },
            {
                id: "figure",
                name: "<figure>",
                type: "Titres & Textes",

                keywords: ["figure", "image", "illustration", "diagramme", "conteneur"],
                introduced_in: "HTML5", 

                syntax: "<figure><img ...><figcaption>...</figcaption></figure>",
                desc: "Conteneur autonome pour une illustration, photo, diagramme ou extrait de code accompagné d'une légende[cite: 3].",
                deprecated: false,
                is_void: false,
                display_default: "block",
                permitted_content: "Contenu de flux, comprenant optionnellement une balise <figcaption>.",

                attributes: [],

                common_events: [], 

                example: "<figure>\n  <img src=\"schema.png\" alt=\"Architecture HTML5\">\n  <figcaption>Figure 1 : Schéma de la structure HTML5.</figcaption>\n</figure>",

                interactive_playground: {
                    html: "<figure class=\"image-container\">\n  <img src=\"https://via.placeholder.com/200\" alt=\"Exemple\">\n  <figcaption>Une image d'exemple avec sa légende.</figcaption>\n</figure>",
                    css: ".image-container {\n  border: 1px solid #ddd;\n  padding: 10px;\n  text-align: center;\n}",
                    js: "none"
                },

                structure: [
                    { part: "<figure>", desc: "Balise ouvrante du groupe d'illustration" },
                    { part: "...", desc: "Média (<img>, <svg>, code) et la balise <figcaption>" },
                    { part: "</figure>", desc: "Balise fermante" }
                ],
                compatibility: {
                    chrome: "5.0", firefox: "4.0", safari: "5.0", edge: "12.0", opera: "11.1", notes: "none"
                },
                usage: [
                    "Le contenu d'un <figure> est lié au flux principal, mais sa position est indépendante (il peut être déplacé dans une colonne d'illustration sans affecter le sens global)."
                ],
                accessibility: {
                    implicit_role: "figure",
                    notes: "Regroupe sémantiquement l'image et sa légende pour les lecteurs d'écran."
                },
                performance_seo: [
                    "Lie fortement le texte de la légende à l'image, favorisant le référencement dans les moteurs de recherche d'images."
                ],
                common_mistakes: [
                    "Envelopper chaque <img> de la page d'un <figure>. À n'utiliser que si l'image appelle une légende ou forme un composant d'illustration autonome."
                ],
                related_tags: [
                    { name: "<figcaption>", target_id: "figcaption" },
                    { name: "<img>", target_id: "img" }
                ],
                references: {
                    mdn: "https://developer.mozilla.org/fr/docs/Web/HTML/Element/figure",
                    whatwg: "https://html.spec.whatwg.org/multipage/grouping-content.html#the-figure-element"
                }
            },
            {
                id: "figcaption",
                name: "<figcaption>",
                type: "Titres & Textes",

                keywords: ["figcaption", "légende", "description", "sous-titre", "figure caption"],
                introduced_in: "HTML5", 

                syntax: "<figcaption>Légende</figcaption>",
                desc: "Légende descriptive placée au début ou à la fin d'un élément <figure>[cite: 3].",
                deprecated: false,
                is_void: false,
                display_default: "block",
                permitted_content: "Contenu de flux.",

                attributes: [],

                common_events: [], 

                example: "<figcaption>Légende de la photo</figcaption>",

                interactive_playground: {
                    html: "<figure>\n  <img src=\"https://via.placeholder.com/150\" alt=\"Démo\">\n  <figcaption class=\"caption-style\">Figure 1: Aperçu du produit.</figcaption>\n</figure>",
                    css: ".caption-style {\n  font-style: italic;\n  color: #7f8c8d;\n  font-size: 0.9em;\n  margin-top: 5px;\n}",
                    js: "none"
                },

                structure: [
                    { part: "<figcaption>", desc: "Balise ouvrante de légende" },
                    { part: "Texte...", desc: "La description de l'illustration" },
                    { part: "</figcaption>", desc: "Balise fermante" }
                ],
                compatibility: {
                    chrome: "5.0", firefox: "4.0", safari: "5.0", edge: "12.0", opera: "11.1", notes: "none"
                },
                usage: [
                    "Il ne doit y avoir qu'une seule balise <figcaption> à l'intérieur d'un élément <figure>. Elle doit être le premier ou le dernier enfant."
                ],
                accessibility: {
                    implicit_role: "none",
                    notes: "Fournit un contexte fort qui complète souvent le texte alternatif (alt) de l'image."
                },
                performance_seo: [],
                common_mistakes: [
                    "L'utiliser de manière isolée en dehors d'une balise <figure>."
                ],
                related_tags: [
                    { name: "<figure>", target_id: "figure" },
                    { name: "<img>", target_id: "img" }
                ],
                references: {
                    mdn: "https://developer.mozilla.org/fr/docs/Web/HTML/Element/figcaption",
                    whatwg: "https://html.spec.whatwg.org/multipage/grouping-content.html#the-figcaption-element"
                }
            }
        ]
    },
    {
        id: "inline",
        name: "Formatage en ligne",
        icon: "🏷️",
        tags: [
            {
                name: "<a>",
                type: "En-ligne",
                syntax: "<a href=\"cible.html\">Texte du lien</a>",
                desc: "Lien hypertexte fondamental du web permettant de naviguer vers une page, une ancre (#) ou un fichier.",
                example: "<a href=\"https://developer.mozilla.org\" target=\"_blank\" rel=\"noopener\">MDN Web Docs</a>",
                attributes: "href, target, rel, download"
            },
            {
                name: "<strong>",
                type: "En-ligne",
                syntax: "<strong>Important</strong>",
                desc: "Donne une importance forte au texte (visuellement en gras et accentué par les lecteurs d'écran).",
                example: "<p>Attention : cette étape est <strong>indispensable</strong>.</p>",
                attributes: "Globaux"
            },
            {
                name: "<em>",
                type: "En-ligne",
                syntax: "<em>Mis en valeur</em>",
                desc: "Indique une emphase ou accentuation d'intonation sur un mot (visuellement en italique).",
                example: "<p>Je vous conseille <em>vraiment</em> ce livre.</p>",
                attributes: "Globaux"
            },
            {
                name: "<code>",
                type: "En-ligne",
                syntax: "<code>const x = 10;</code>",
                desc: "Met en forme une portion de code informatique en police à chasse fixe (monospace).",
                example: "<p>Utilisez la fonction <code>document.getElementById()</code>.</p>",
                attributes: "Globaux"
            },
            {
                name: "<mark>",
                type: "En-ligne",
                syntax: "<mark>Texte surligné</mark>",
                desc: "Surligne du texte pour attirer l'attention ou marquer les résultats d'une recherche utilisateur.",
                example: "<p>Le mot <mark>HTML5</mark> a été trouvé 4 fois.</p>",
                attributes: "Globaux"
            },
            {
                name: "<span>",
                type: "En-ligne",
                syntax: "<span class=\"highlight\">...</span>",
                desc: "Conteneur neutre en ligne, idéal pour cibler et styliser des mots précis avec CSS.",
                example: "<p>Un mot en <span style=\"color: #42b983;\">vert</span>.</p>",
                attributes: "Globaux"
            },
            {
                name: "<small>",
                type: "En-ligne",
                syntax: "<small>Texte réduit</small>",
                desc: "Affiche du texte secondaire en petits caractères (conditions générales, avertissements légaux).",
                example: "<p><small>Offre soumise à conditions.</small></p>",
                attributes: "Globaux"
            },
            {
                name: "<kbd>",
                type: "En-ligne",
                syntax: "<kbd>Ctrl</kbd> + <kbd>C</kbd>",
                desc: "Indique une commande ou un raccourci clavier que l'utilisateur doit presser.",
                example: "<p>Appuyez sur <kbd>Ctrl</kbd> + <kbd>S</kbd> pour enregistrer.</p>",
                attributes: "Globaux"
            },
            {
                name: "<abbr>",
                type: "En-ligne",
                syntax: "<abbr title=\"HyperText Markup Language\">HTML</abbr>",
                desc: "Représente une abréviation ou un acronyme. L'attribut title affiche la signification au survol.",
                example: "<abbr title=\"Cascading Style Sheets\">CSS</abbr>",
                attributes: "title"
            }
        ]
    },
    {
        id: "formulaires",
        name: "Formulaires & Entrées",
        icon: "📋",
        tags: [
            {
                name: "<form>",
                type: "Bloc",
                syntax: "<form action=\"/submit\" method=\"POST\">...</form>",
                desc: "Conteneur interactif de saisie regroupant des champs pour transmettre des données à un serveur.",
                example: "<form action=\"/recherche\" method=\"GET\">\n  <input type=\"text\" name=\"q\">\n  <button type=\"submit\">Valider</button>\n</form>",
                attributes: "action, method, enctype, novalidate"
            },
            {
                name: "<input>",
                type: "Orpheline",
                syntax: "<input type=\"text\">",
                desc: "Le champ de saisie le plus polyvalent d'HTML5 (text, email, password, number, checkbox, radio, file, date...).",
                example: "<input type=\"email\" placeholder=\"votre@email.com\" required>",
                attributes: "type, name, value, placeholder, required, disabled"
            },
            {
                name: "<label>",
                type: "En-ligne",
                syntax: "<label for=\"pseudo\">Pseudo :</label>",
                desc: "Étiquette textuelle liée à un champ via l'attribut for=id. Améliore fortement l'accessibilité et la zone cliquable.",
                example: "<label for=\"nom\">Nom complet :</label>\n<input id=\"nom\" type=\"text\" name=\"nom\">",
                attributes: "for"
            },
            {
                name: "<button>",
                type: "En-ligne",
                syntax: "<button type=\"submit\">Envoyer</button>",
                desc: "Bouton d'action cliquable pour soumettre un formulaire, le réinitialiser ou déclencher un script.",
                example: "<button type=\"submit\" class=\"btn-primary\">S'inscrire</button>",
                attributes: "type (submit, button, reset), disabled"
            },
            {
                name: "<textarea>",
                type: "En-ligne",
                syntax: "<textarea rows=\"4\" cols=\"50\"></textarea>",
                desc: "Zone de saisie de texte multiligne pour les messages, avis ou commentaires longs.",
                example: "<textarea name=\"message\" rows=\"4\" placeholder=\"Votre message...\"></textarea>",
                attributes: "rows, cols, placeholder, maxlength, required"
            },
            {
                name: "<select>",
                type: "En-ligne",
                syntax: "<select name=\"pays\"><option>...</option></select>",
                desc: "Menu déroulant permettant à l'utilisateur de sélectionner une ou plusieurs options.",
                example: "<select name=\"langage\">\n  <option value=\"html\">HTML5</option>\n  <option value=\"css\">CSS3</option>\n</select>",
                attributes: "name, multiple, required"
            },
            {
                name: "<option>",
                type: "Paire",
                syntax: "<option value=\"valeur\">Libellé</option>",
                desc: "Définit un choix individuel à l'intérieur d'un élément <select> ou <datalist>.",
                example: "<option value=\"fr\" selected>Français</option>",
                attributes: "value, selected, disabled"
            },
            {
                name: "<progress>",
                type: "En-ligne",
                syntax: "<progress value=\"70\" max=\"100\"></progress>",
                desc: "Indicateur graphique de progression pour visualiser l'avancement d'un téléchargement ou d'un processus.",
                example: "<progress value=\"75\" max=\"100\">75%</progress>",
                attributes: "value, max"
            },
            {
                name: "<fieldset>",
                type: "Bloc",
                syntax: "<fieldset><legend>Titre</legend>...</fieldset>",
                desc: "Regroupe visuellement et sémantiquement plusieurs contrôles liés dans un formulaire.",
                example: "<fieldset>\n  <legend>Coordonnées</legend>\n  <input type=\"text\" placeholder=\"Nom\">\n</fieldset>",
                attributes: "disabled"
            }
        ]
    },
    {
        id: "tableaux",
        name: "Tableaux de données",
        icon: "📊",
        tags: [
            {
                name: "<table>",
                type: "Bloc",
                syntax: "<table>...</table>",
                desc: "Élément racine pour organiser et afficher des données structurées sous forme de grille en lignes et colonnes.",
                example: "<table border=\"1\">\n  <tr><th>Nom</th><th>Score</th></tr>\n  <tr><td>Alice</td><td>95</td></tr>\n</table>",
                attributes: "Globaux"
            },
            {
                name: "<thead>",
                type: "Bloc",
                syntax: "<thead><tr><th>...</th></tr></thead>",
                desc: "En-tête de tableau regroupant les lignes définissant les titres des colonnes.",
                example: "<thead>\n  <tr><th>Langage</th><th>Année</th></tr>\n</thead>",
                attributes: "Globaux"
            },
            {
                name: "<tbody>",
                type: "Bloc",
                syntax: "<tbody><tr><td>...</td></tr></tbody>",
                desc: "Corps principal du tableau contenant les lignes de données réelles.",
                example: "<tbody>\n  <tr><td>HTML5</td><td>2014</td></tr>\n</tbody>",
                attributes: "Globaux"
            },
            {
                name: "<tr>",
                type: "Bloc",
                syntax: "<tr>...</tr>",
                desc: "Définit une rangée (ligne horizontale) dans un tableau.",
                example: "<tr><td>Donnée A</td><td>Donnée B</td></tr>",
                attributes: "Globaux"
            },
            {
                name: "<th>",
                type: "Cellule",
                syntax: "<th scope=\"col\">Titre</th>",
                desc: "Cellule d'en-tête de tableau, affichée en gras et centrée par défaut.",
                example: "<th scope=\"col\">Identifiant</th>",
                attributes: "scope, colspan, rowspan"
            },
            {
                name: "<td>",
                type: "Cellule",
                syntax: "<td>Valeur</td>",
                desc: "Cellule standard de données d'un tableau.",
                example: "<td>120 €</td>",
                attributes: "colspan, rowspan"
            }
        ]
    },
    {
        id: "media",
        name: "Médias & Multimédia",
        icon: "🎬",
        tags: [
            {
                id: "img",
                name: "<img>",
                type: "Image",
                
                // --- 1. Moteur de recherche et Histoire ---
                keywords: ["image", "photo", "illustration", "media", "graphique"],
                introduced_in: "HTML 2.0", 
                
                syntax: "<img src=\"...\" alt=\"...\">",
                desc: "Intègre une image dans le document.",
                deprecated: false,
                is_void: true,
                display_default: "inline",
                permitted_content: "none",
                
                attributes: [
                    { name: "src", required: true, type: "URL", desc: "L'adresse de l'image." },
                    { name: "alt", required: true, type: "Texte", desc: "Texte alternatif d'accessibilité." },
                    { name: "width", required: false, type: "Entier (px)", desc: "Largeur intrinsèque de l'image." },
                    { name: "height", required: false, type: "Entier (px)", desc: "Hauteur intrinsèque de l'image." },
                    { name: "loading", required: false, type: "Chaîne (lazy | eager)", desc: "Stratégie de chargement différé pour le gain de performance." }
                ],
                
                // --- 3. Événements JS courants ---
                common_events: ["load", "error"], 

                example: "<img src=\"logo.png\" alt=\"Logo\" loading=\"lazy\">",
                
                // --- 4. Code pour un éditeur interactif (Playground) ---
                interactive_playground: {
                    html: "<div style=\"text-align: center;\">\n  <img src=\"https://picsum.photos/300/180\" alt=\"Image de test dynamique\" class=\"test-img\">\n</div>",
                    css: ".test-img {\n  border: 3px solid #00f0ff;\n  border-radius: 12px;\n  box-shadow: 0 4px 15px rgba(0, 240, 255, 0.3);\n  transition: transform 0.3s ease;\n  max-width: 100%;\n}\n\n.test-img:hover {\n  transform: scale(1.05);\n}",
                    js: "// Écouteur d'erreur ou de chargement\nconst img = document.querySelector('.test-img');\nif (img) {\n  img.addEventListener('load', () => console.log('Image chargée avec succès !'));\n}"
                },

                structure: [
                    { part: "<img", desc: "Début de la balise orpheline" },
                    { part: " src=\"...\"", desc: "Attribut obligatoire de source URL" },
                    { part: " alt=\"...\"", desc: "Attribut obligatoire d'accessibilité textuelle" },
                    { part: ">", desc: "Fermeture sans balise fermante" }
                ],
                compatibility: {
                    chrome: "1.0", firefox: "1.0", safari: "1.0", edge: "12.0", opera: "15.0", notes: "none"
                },
                usage: [
                    "Spécifiez toujours les attributs 'width' et 'height' pour éviter le décalage de mise en page (CLS - Cumulative Layout Shift).",
                    "Servez des formats modernes et légers comme WebP ou AVIF pour accélérer le chargement."
                ],
                accessibility: {
                    implicit_role: "img",
                    notes: "Laissez alt vide (alt=\"\") uniquement si l'image est purement décorative. Sinon, décrivez fidèlement le contenu."
                },
                performance_seo: [
                    "Utilisez loading=\"lazy\" pour toutes les images situées sous la ligne de flottaison.",
                    "Optimisez le poids de l'image (compression sans perte) pour améliorer votre score Core Web Vitals (LCP)."
                ],
                common_mistakes: [
                    "Oublier l'attribut 'alt' (pénalité SEO et échec aux normes d'accessibilité WCAG).",
                    "Mettre 'image' ou 'photo' dans le texte du 'alt' (inutile, le lecteur d'écran annonce déjà qu'il s'agit d'une image)."
                ],
                related_tags: [
                    { name: "<picture>", target_id: "picture" },
                    { name: "<figure>", target_id: "figure" },
                    { name: "<figcaption>", target_id: "figcaption" }
                ],
                references: {
                    mdn: "https://developer.mozilla.org/fr/docs/Web/HTML/Element/img",
                    whatwg: "https://html.spec.whatwg.org/multipage/embedded-content.html#the-img-element"
                }
            },
            {
                id: "picture",
                name: "<picture>",
                type: "Conteneur",
                syntax: "<picture>\n  <source srcset=\"...\">\n  <img src=\"...\" alt=\"...\">\n</picture>",
                desc: "Conteneur adaptatif permettant d'afficher différentes versions d'une image selon la résolution d'écran ou le format supporté.",
                example: "<picture>\n  <source srcset=\"image.webp\" type=\"image/webp\">\n  <img src=\"image.jpg\" alt=\"Description\">\n</picture>",
                attributes: "Globaux"
            },
            {
                name: "<video>",
                type: "Bloc",
                syntax: "<video controls><source src=\"video.mp4\" type=\"video/mp4\"></video>",
                desc: "Lecteur vidéo natif HTML5 sans plugin requis avec boutons de contrôle lecture/volume.",
                example: "<video controls width=\"400\">\n  <source src=\"film.mp4\" type=\"video/mp4\">\n  Votre navigateur ne supporte pas la vidéo.\n</video>",
                attributes: "controls, autoplay, loop, muted, poster, preload"
            },
            {
                name: "<audio>",
                type: "Bloc",
                syntax: "<audio controls src=\"son.mp3\"></audio>",
                desc: "Lecteur audio natif HTML5 pour écouter des morceaux de musique ou des podcasts.",
                example: "<audio controls>\n  <source src=\"podcast.mp3\" type=\"audio/mpeg\">\n</audio>",
                attributes: "controls, autoplay, loop, muted"
            },
            {
                name: "<source>",
                type: "Orpheline",
                syntax: "<source src=\"video.webm\" type=\"video/webm\">",
                desc: "Définit des alternatives de formats pour <video>, <audio> ou <picture> afin d'assurer la compatibilité maximale.",
                example: "<source src=\"video.webm\" type=\"video/webm\">\n<source src=\"video.mp4\" type=\"video/mp4\">",
                attributes: "src, type, media"
            },
            {
                name: "<iframe>",
                type: "En-ligne",
                syntax: "<iframe src=\"https://example.com\"></iframe>",
                desc: "Cadre intégrant une autre page web ou un lecteur tiers (vidéo YouTube, carte interactive Google Maps).",
                example: "<iframe src=\"https://example.com\" width=\"600\" height=\"400\" title=\"Exemple\"></iframe>",
                attributes: "src, width, height, title, allowfullscreen, loading"
            },
            {
                name: "<canvas>",
                type: "Bloc",
                syntax: "<canvas id=\"monCanvas\" width=\"300\" height=\"200\"></canvas>",
                desc: "Zone de dessin matricielle dynamique manipulable en temps réel via l'API JavaScript Canvas (jeux, graphiques).",
                example: "<canvas id=\"gameCanvas\" width=\"400\" height=\"300\"></canvas>",
                attributes: "width, height"
            },
            {
                name: "<svg>",
                type: "Bloc",
                syntax: "<svg viewBox=\"0 0 100 100\">...</svg>",
                desc: "Graphisme vectoriel redimensionnable à l'infini sans perte de résolution, stylisable en CSS.",
                example: "<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\">\n  <circle cx=\"12\" cy=\"12\" r=\"10\" fill=\"#42b983\"/>\n</svg>",
                attributes: "viewBox, width, height, fill"
            }
        ]
    },
    {
        id: "interactif",
        name: "Interactif & Avancé",
        icon: "⚡",
        tags: [
            {
                name: "<details>",
                type: "Bloc",
                syntax: "<details><summary>Titre</summary><p>Contenu...</p></details>",
                desc: "Composant accordéon natif en pur HTML5 permettant de masquer ou révéler du contenu sans JavaScript.",
                example: "<details>\n  <summary>Voir la réponse</summary>\n  <p>Voici la solution de l'exercice !</p>\n</details>",
                attributes: "open"
            },
            {
                name: "<summary>",
                type: "Bloc",
                syntax: "<summary>Intitulé cliquable</summary>",
                desc: "Titre cliquable servant de poignée d'ouverture/fermeture pour un élément <details>.",
                example: "<summary>Cliquez pour déplier</summary>",
                attributes: "Globaux"
            },
            {
                name: "<dialog>",
                type: "Bloc",
                syntax: "<dialog id=\"monDialog\">Fenêtre modale</dialog>",
                desc: "Boîte de dialogue modale native ou popup moderne gérable en JavaScript avec showModal() et close().",
                example: "<dialog id=\"modal\">\n  <p>Bienvenue sur CodePedia !</p>\n  <button onclick=\"this.parentElement.close()\">Fermer</button>\n</dialog>",
                attributes: "open"
            },
            {
                name: "<template>",
                type: "Spécial",
                syntax: "<template id=\"tpl\"><div>...</div></template>",
                desc: "Fragment HTML inerte non rendu au chargement, destiné à être cloné et inséré dynamiquement en JavaScript.",
                example: "<template id=\"card-template\">\n  <div class=\"card\"><h4></h4><p></p></div>\n</template>",
                attributes: "id"
            }
        ]
    }
];

// ============================================================
// CodePedia - Attributs HTML5
// ============================================================
const HTML_ATTRIBUTES_CATEGORIES = [
    {
        id: "attributs-globaux",
        name: "Attributs Globaux",
        icon: "🌐",
        attributes: [
            {
                name: "class",
                desc: "Permet d'attribuer une ou plusieurs classes CSS à un élément pour lui appliquer du style ou le manipuler en JS.",
                example: "<div class=\"lang-box construction\">...</div>"
            },
            {
                name: "id",
                desc: "Donne un identifiant unique à un élément dans toute la page.",
                example: "<section id=\"results-section\">...</section>"
            },
            {
                name: "style",
                desc: "Permet d'écrire directement du code CSS en ligne à l'intérieur de la balise HTML.",
                example: "<p style=\"color: red;\">Texte rouge</p>"
            },
             {
                name: "title",
                desc: "Ajoute une bulle d'information (tooltip) qui apparaît lorsque l'utilisateur passe sa souris au-dessus de l'élément.",
                example: "<span title=\"Cliquez pour en savoir plus\">HTML</span>"
            },
             {
                name: "lang",
                desc: "Précise la langue du contenu de l'élément.",
                example: "<html lang=\"fr\">"
            },
            {
                name: "hidden",
                desc: "Un attribut booléen qui cache l'élément à l'affichage sur la page web.",
                example: "<p hidden>Ce paragraphe est masqué.</p>"
            },
            {
                name: "data-*",
                desc: "Permet de stocker des informations personnalisées directement dans le HTML pour les récupérer en JavaScript.",
                example: "<div class=\"lang-box\" data-category=\"frontend\">HTML</div>"
            },
             {
                name: "tabindex",
                desc: "Indique si l'élément peut recevoir le focus clavier (via la touche Tabulation) et dans quel ordre.",
                example: "<div tabindex=\"0\">Boîte cliquable au clavier</div>"
            }
        ]
    },
    {
        id: "attributs-specifiques",
        name: "Attributs Spécifiques (Exemples)",
        icon: "🎯",
        attributes: [
            {
                name: "href",
                desc: "Indique la destination d'un lien (URL). Utilisé uniquement sur <a>, <link>, <area>.",
                example: "<a href=\"https://www.google.com\">Lien vers Google</a>"
            },
             {
                name: "src",
                desc: "Indique le chemin vers un fichier source média. Utilisé uniquement sur <img>, <script>, <iframe>, <audio>, <video>.",
                example: "<img src=\"mon-image.jpg\" alt=\"Une image\">"
            },
             {
                name: "alt",
                desc: "Fournit un texte alternatif pour l'accessibilité si l'image ne charge pas. Utilisé uniquement sur <img>.",
                example: "<img src=\"logo.png\" alt=\"Logo du site\">"
            },
            {
                name: "type",
                desc: "Précise le comportement de l'élément. Utilisé principalement sur <input>, <button>, <script>, <link>.",
                example: "<input type=\"password\">"
            },
            {
                name: "placeholder",
                desc: "Affiche un texte indicatif dans un champ vide. Uniquement sur les champs de saisie (<input>, <textarea>).",
                example: "<input type=\"text\" placeholder=\"Votre nom\">"
            }
        ]
    }
];

// ============================================================
// CodePedia - Entités HTML
// ============================================================
const HTML_ENTITIES = [
    {
        category: "Ponctuation et Code",
        entities: [
            { name: "&lt;", desc: "Affiche le chevron ouvrant (<)", character: "<" },
            { name: "&gt;", desc: "Affiche le chevron fermant (>)", character: ">" },
            { name: "&amp;", desc: "Affiche une perluète (&)", character: "&" },
            { name: "&quot;", desc: "Affiche des guillemets doubles droits (\")", character: "\"" },
            { name: "&apos;", desc: "Affiche une apostrophe droite (')", character: "'" },
            { name: "&#64;", desc: "Affiche une arobase (@)", character: "@" }
        ]
    },
    {
        category: "Espacements",
        entities: [
             { name: "&nbsp;", desc: "Crée un espace insécable", character: " " }
        ]
    },
     {
        category: "Monnaie, Droits et Commerce",
        entities: [
             { name: "&euro;", desc: "Affiche le symbole de l'Euro (€)", character: "€" },
             { name: "&copy;", desc: "Affiche le symbole du Copyright (©)", character: "©" },
             { name: "&reg;", desc: "Affiche le symbole de marque déposée (®)", character: "®" },
             { name: "&trade;", desc: "Affiche le symbole de marque (™)", character: "™" }
        ]
    },
    {
        category: "Mathématiques",
        entities: [
             { name: "&times;", desc: "Affiche le vrai symbole de multiplication (×)", character: "×" },
             { name: "&divide;", desc: "Affiche le symbole de division (÷)", character: "÷" },
             { name: "&frac12;", desc: "Affiche la fraction un-demi (½)", character: "½" },
             { name: "&frac14;", desc: "Affiche la fraction un-quart (¼)", character: "¼" },
             { name: "&deg;", desc: "Affiche le symbole du degré (°)", character: "°" }
        ]
    }
];

// ============================================================
// CodePedia - Base de données & Cours JavaScript
// ============================================================

// 1. Mots-clés & Fondamentaux du Langage
const JS_KEYWORDS_CATEGORIES = [
    {
        id: "variables",
        name: "Variables & Déclarations",
        icon: "📦",
        items: [
            {
                name: "const",
                type: "Déclaration",
                syntax: "const nom = valeur;",
                desc: "Déclare une variable dont la référence est constante et ne peut pas être réassignée. Portée de bloc (block-scoped).",
                example: "const PI = 3.14159;\nconst utilisateur = { nom: 'Alice' };\nutilisateur.nom = 'Bob'; // Valide (mutation d'objet)\n// PI = 3; // Erreur ! Assignment to constant variable",
                params: "Identifiant, valeur d'initialisation obligatoire"
            },
            {
                name: "let",
                type: "Déclaration",
                syntax: "let nom = valeur;",
                desc: "Déclare une variable réassignable avec une portée limitée au bloc {} englobant (block-scoped). À privilégier par rapport à var.",
                example: "let score = 0;\nscore += 10;\nconsole.log(score); // 10",
                params: "Identifiant, valeur optionnelle"
            },
            {
                name: "var",
                type: "Déclaration (Héritée)",
                syntax: "var nom = valeur;",
                desc: "Ancienne façon de déclarer des variables en JS (ES5). Portée de fonction ou globale, sujette au hissage (hoisting). Généralement évitée en code moderne.",
                example: "var message = 'Bonjour';\nif (true) {\n  var message = 'Au revoir'; // Même variable !\n}\nconsole.log(message); // 'Au revoir'",
                params: "Identifiant, valeur optionnelle"
            }
        ]
    },
    {
        id: "conditions",
        name: "Conditions & Décisions",
        icon: "🔀",
        items: [
            {
                name: "if...else",
                type: "Structure de contrôle",
                syntax: "if (condition) { ... } else { ... }",
                desc: "Exécute un bloc de code si la condition est évaluée à vrai (truthy), ou un bloc alternatif si faux.",
                example: "const age = 18;\nif (age >= 18) {\n  console.log('Majeur');\n} else {\n  console.log('Mineur');\n}",
                params: "Expression booléenne"
            },
            {
                name: "switch",
                type: "Structure de contrôle",
                syntax: "switch (expression) { case val: ... break; default: ... }",
                desc: "Compare une expression à plusieurs cas possibles et exécute les instructions associées. Nécessite break pour éviter le débordement (fallthrough).",
                example: "const role = 'admin';\nswitch (role) {\n  case 'admin':\n    console.log('Accès total');\n    break;\n  case 'user':\n    console.log('Accès standard');\n    break;\n  default:\n    console.log('Accès refusé');\n}",
                params: "Expression à comparer, cas (case) et option default"
            },
            {
                name: "Opérateur ternaire",
                type: "Opérateur conditionnel",
                syntax: "condition ? valeurSiVrai : valeurSiFaux",
                desc: "L'unique opérateur à 3 opérandes en JavaScript. Permet d'écrire une condition concise sur une seule ligne.",
                example: "const estConnecte = true;\nconst statut = estConnecte ? 'En ligne' : 'Hors ligne';\nconsole.log(statut); // 'En ligne'",
                params: "Condition, retour vrai, retour faux"
            }
        ]
    },
    {
        id: "boucles",
        name: "Boucles & Itérations",
        icon: "🔁",
        items: [
            {
                name: "for",
                type: "Boucle",
                syntax: "for (initialisation; condition; incrément) { ... }",
                desc: "Boucle classique répétant un bloc tant qu'une condition reste vraie, avec un compteur.",
                example: "for (let i = 0; i < 5; i++) {\n  console.log('Tour n°', i);\n}",
                params: "Initialisation, condition d'arrêt, expression d'incrément"
            },
            {
                name: "for...of",
                type: "Boucle d'itération",
                syntax: "for (const element of iterable) { ... }",
                desc: "Itère directement sur les valeurs d'un objet itérable (Tableau, Chaîne, Map, Set).",
                example: "const fruits = ['Pomme', 'Banane', 'Fraise'];\nfor (const fruit of fruits) {\n  console.log(fruit);\n}",
                params: "Variable d'élément, collection itérable"
            },
            {
                name: "for...in",
                type: "Boucle d'inspection",
                syntax: "for (const cle in objet) { ... }",
                desc: "Itère sur les noms des propriétés énumérables d'un objet (les clés).",
                example: "const user = { nom: 'Alice', pays: 'France' };\nfor (const cle in user) {\n  console.log(`${cle} : ${user[cle]}`);\n}",
                params: "Variable de clé, objet"
            },
            {
                name: "while",
                type: "Boucle conditionnelle",
                syntax: "while (condition) { ... }",
                desc: "Répète un bloc tant que la condition donnée s'évalue à vrai.",
                example: "let n = 0;\nwhile (n < 3) {\n  console.log(n);\n  n++;\n}",
                params: "Condition"
            }
        ]
    },
    {
        id: "fonctions",
        name: "Fonctions",
        icon: "⚙️",
        items: [
            {
                name: "function",
                type: "Déclaration de fonction",
                syntax: "function nom(param1, param2) { return ...; }",
                desc: "Déclare une fonction nommée avec son propre contexte `this` et un objet `arguments`. Sujette au hissage.",
                example: "function additionner(a, b) {\n  return a + b;\n}\nconsole.log(additionner(5, 3)); // 8",
                params: "Paramètres d'entrée, corps de la fonction"
            },
            {
                name: "Fonction fléchée (() => {})",
                type: "Expression de fonction",
                syntax: "const f = (param) => expression;",
                desc: "Syntaxe ES6 concise pour les fonctions. Ne crée pas son propre `this` (hérite du contexte lexical parent).",
                example: "const doubler = n => n * 2;\nconst saluer = (nom) => {\n  return `Bonjour ${nom} !`;\n};\nconsole.log(doubler(4)); // 8",
                params: "Paramètres, corps fléché"
            },
            {
                name: "return",
                type: "Instruction",
                syntax: "return [valeur];",
                desc: "Interrompt l'exécution d'une fonction et renvoie une valeur à l'appelant.",
                example: "function estPair(n) {\n  if (n % 2 === 0) return true;\n  return false;\n}",
                params: "Valeur de retour (optionnelle)"
            }
        ]
    },
    {
        id: "classes-poo",
        name: "Classes & POO",
        icon: "🏛️",
        items: [
            {
                name: "class",
                type: "Déclaration de classe",
                syntax: "class NomClasse { constructor(...) { ... } }",
                desc: "Introduction du modèle de programmation orientée objet en ES6 basé sur des prototypes sous le capot.",
                example: "class Guerrier {\n  constructor(nom, pv) {\n    this.nom = nom;\n    this.pv = pv;\n  }\n  attaquer() {\n    return `${this.nom} frappe !`;\n  }\n}\nconst g = new Guerrier('Conan', 100);",
                params: "Identifiant de la classe, constructeur et méthodes"
            },
            {
                name: "this",
                type: "Mot-clé de contexte",
                syntax: "this.propriete",
                desc: "Fait référence à l'objet contexte dans lequel la fonction courante est exécutée.",
                example: "const robot = {\n  modele: 'R2-D2',\n  bip() {\n    return `Bip! Je suis ${this.modele}`;\n  }\n};\nconsole.log(robot.bip());",
                params: "Contexte d'exécution"
            },
            {
                name: "extends & super",
                type: "Héritage",
                syntax: "class Enfant extends Parent { constructor() { super(); } }",
                desc: "Permet à une classe d'hériter des propriétés et méthodes d'une autre classe parente.",
                example: "class Animal {\n  dormir() { return 'Zzz...'; }\n}\nclass Chien extends Animal {\n  aboyer() { return 'Wouf !'; }\n}\nconst c = new Chien();\nconsole.log(c.dormir()); // 'Zzz...'",
                params: "Classe parente, appel super()"
            }
        ]
    },
    {
        id: "asynchrone",
        name: "Asynchronisme & Promesses",
        icon: "⏳",
        items: [
            {
                name: "async / await",
                type: "Gestion asynchrone",
                syntax: "async function nom() { const data = await promesse; }",
                desc: "Permet d'écrire du code asynchrone avec la clarté et la lisibilité du code synchrone. Repose sur les Promesses.",
                example: "async function chargerUtilisateur(id) {\n  try {\n    const rep = await fetch(`https://api.monsite.com/users/${id}`);\n    const data = await rep.json();\n    console.log(data);\n  } catch (err) {\n    console.error('Erreur :', err);\n  }\n}",
                params: "Fonction déclarée avec async, attente avec await"
            },
            {
                name: "Promise",
                type: "Objet global",
                syntax: "new Promise((resolve, reject) => { ... })",
                desc: "Représente l'achèvement ou l'échec éventuel d'une opération asynchrone et sa valeur résultante.",
                example: "const attendre = ms => new Promise(res => setTimeout(res, ms));\nattendre(1000).then(() => console.log('1 seconde écoulée !'));",
                params: "Callback avec fonctions resolve et reject"
            },
            {
                name: "try...catch",
                type: "Gestion d'erreurs",
                syntax: "try { ... } catch (erreur) { ... } finally { ... }",
                desc: "Capture et gère les erreurs survenues dans le bloc try sans interrompre l'exécution du programme.",
                example: "try {\n  const x = JSON.parse('{ json invalide }');\n} catch (e) {\n  console.warn('Erreur attrapée :', e.message);\n} finally {\n  console.log('Toujours exécuté');\n}",
                params: "Bloc try, paramètre d'erreur dans catch, bloc finally optionnel"
            }
        ]
    }
];

// 2. Méthodes Standards (Array, String, Object, Math, JSON...)
const JS_METHODS_CATEGORIES = [
    {
        id: "array-methods",
        name: "Méthodes Tableaux (Array)",
        icon: "📊",
        items: [
            {
                name: "map()",
                type: "Méthode Array",
                syntax: "array.map((element, index) => nouveauElement)",
                desc: "Crée un nouveau tableau avec les résultats de l'appel d'une fonction fournie sur chaque élément du tableau source. Ne modifie pas l'original.",
                example: "const nombres = [1, 2, 3, 4];\nconst carres = nombres.map(n => n * n);\nconsole.log(carres); // [1, 4, 9, 16]",
                params: "Callback(element, index, array)"
            },
            {
                name: "filter()",
                type: "Méthode Array",
                syntax: "array.filter((element) => condition)",
                desc: "Crée un nouveau tableau contenant uniquement les éléments qui satisfont la condition booléenne fournie.",
                example: "const notes = [12, 8, 17, 14, 9];\nconst admis = notes.filter(n => n >= 10);\nconsole.log(admis); // [12, 17, 14]",
                params: "Callback(element, index, array) retournant un booléen"
            },
            {
                name: "reduce()",
                type: "Méthode Array",
                syntax: "array.reduce((acc, current) => acc + current, initialValue)",
                desc: "Applique une fonction accumulateur pour réduire les éléments du tableau à une seule valeur finale.",
                example: "const prix = [10, 25, 40, 5];\nconst total = prix.reduce((acc, p) => acc + p, 0);\nconsole.log(total); // 80",
                params: "Callback(accumulateur, element, index), valeurInitiale"
            },
            {
                name: "forEach()",
                type: "Méthode Array",
                syntax: "array.forEach((element, index) => { ... })",
                desc: "Exécute une fonction donnée sur chaque élément du tableau. Ne renvoie rien (undefined).",
                example: "const noms = ['Alice', 'Bob', 'Charlie'];\nnoms.forEach(nom => console.log('Bonjour', nom));",
                params: "Callback(element, index, array)"
            },
            {
                name: "find() & findIndex()",
                type: "Méthode Array",
                syntax: "array.find(el => el.id === cible)",
                desc: "Renvoie le premier élément du tableau (ou son index) qui satisfait la fonction de test, sinon undefined (-1).",
                example: "const users = [{ id: 1, nom: 'Eve' }, { id: 2, nom: 'Sam' }];\nconst sam = users.find(u => u.id === 2);\nconsole.log(sam); // { id: 2, nom: 'Sam' }",
                params: "Callback(element, index)"
            },
            {
                name: "includes()",
                type: "Méthode Array / String",
                syntax: "array.includes(element)",
                desc: "Détermine si un tableau ou une chaîne contient un élément donné, et renvoie true ou false.",
                example: "const fruits = ['pomme', 'poire', 'fraise'];\nconsole.log(fruits.includes('poire')); // true\nconsole.log(fruits.includes('kiwi'));  // false",
                params: "Élément recherché, indexDeDepart optionnel"
            },
            {
                name: "push() & pop()",
                type: "Méthode Array",
                syntax: "array.push(el); array.pop();",
                desc: "push ajoute un ou plusieurs éléments à la fin du tableau. pop retire et retourne le dernier élément.",
                example: "const pile = [1, 2];\npile.push(3); // [1, 2, 3]\nconst dernier = pile.pop(); // 3, pile = [1, 2]",
                params: "push: éléments à ajouter ; pop: aucun"
            },
            {
                name: "slice() & splice()",
                type: "Méthode Array",
                syntax: "slice(start, end) | splice(start, count, ...items)",
                desc: "slice copie une portion sans muter l'original. splice modifie le tableau en retirant ou ajoutant des éléments.",
                example: "const arr = ['a', 'b', 'c', 'd'];\nconst morceau = arr.slice(1, 3); // ['b', 'c'] (arr inchangé)\narr.splice(1, 1, 'x'); // retire 'b' et met 'x' -> ['a', 'x', 'c', 'd']",
                params: "Indices de début et fin/compte"
            }
        ]
    },
    {
        id: "string-methods",
        name: "Méthodes Chaînes (String)",
        icon: "🔤",
        items: [
            {
                name: "split()",
                type: "Méthode String",
                syntax: "str.split(separateur)",
                desc: "Divise une chaîne de caractères en un tableau de sous-chaînes selon un séparateur donné.",
                example: "const texte = 'HTML,CSS,JavaScript';\nconst langages = texte.split(',');\nconsole.log(langages); // ['HTML', 'CSS', 'JavaScript']",
                params: "Séparateur (string ou RegExp), limite optionnelle"
            },
            {
                name: "replace() & replaceAll()",
                type: "Méthode String",
                syntax: "str.replaceAll(cherche, remplace)",
                desc: "Remplace une ou toutes les occurrences d'une valeur ou d'une regex par une autre chaîne.",
                example: "const titre = 'Hello World ! Hello !';\nconst modifie = titre.replaceAll('Hello', 'Bonjour');\nconsole.log(modifie); // 'Bonjour World ! Bonjour !'",
                params: "Valeur à chercher, valeur de remplacement"
            },
            {
                name: "trim()",
                type: "Méthode String",
                syntax: "str.trim()",
                desc: "Supprime les espaces blancs inutiles au début et à la fin d'une chaîne de caractères.",
                example: "const saisie = '   admin@codepedia.fr   ';\nconsole.log(saisie.trim()); // 'admin@codepedia.fr'",
                params: "Aucun"
            },
            {
                name: "toUpperCase() & toLowerCase()",
                type: "Méthode String",
                syntax: "str.toUpperCase() / str.toLowerCase()",
                desc: "Convertit tous les caractères en majuscules ou minuscules.",
                example: "const code = 'codepedia';\nconsole.log(code.toUpperCase()); // 'CODEPEDIA'",
                params: "Aucun"
            }
        ]
    },
    {
        id: "object-methods",
        name: "Méthodes Objets (Object)",
        icon: "🗂️",
        items: [
            {
                name: "Object.keys() / Object.values()",
                type: "Méthode statique",
                syntax: "Object.keys(obj) / Object.values(obj)",
                desc: "Retourne un tableau contenant respectivement les clés ou les valeurs des propriétés de l'objet.",
                example: "const config = { theme: 'dark', lang: 'fr' };\nconsole.log(Object.keys(config));   // ['theme', 'lang']\nconsole.log(Object.values(config)); // ['dark', 'fr']",
                params: "Objet cible"
            },
            {
                name: "Object.entries()",
                type: "Méthode statique",
                syntax: "Object.entries(obj)",
                desc: "Retourne un tableau de paires [clé, valeur] pour chaque propriété énumérable d'un objet.",
                example: "const hero = { nom: 'Neo', niveau: 99 };\nfor (const [cle, val] of Object.entries(hero)) {\n  console.log(`${cle} -> ${val}`);\n}",
                params: "Objet cible"
            },
            {
                name: "Object.assign()",
                type: "Méthode statique",
                syntax: "Object.assign(cible, source1, ...)",
                desc: "Copie les propriétés de plusieurs objets sources dans un objet cible (fusion d'objets).",
                example: "const defaut = { vitesse: 10, son: true };\nconst custom = { son: false };\nconst options = Object.assign({}, defaut, custom);\nconsole.log(options); // { vitesse: 10, son: false }",
                params: "Objet cible, objets sources"
            }
        ]
    },
    {
        id: "math-json",
        name: "Math & JSON",
        icon: "🧮",
        items: [
            {
                name: "Math.random()",
                type: "Méthode Math",
                syntax: "Math.random()",
                desc: "Retourne un nombre pseudo-aléatoire flottant compris entre 0 (inclus) et 1 (exclu).",
                example: "// Nombre entier aléatoire entre 1 et 10 inclus :\nconst de = Math.floor(Math.random() * 10) + 1;\nconsole.log(de);",
                params: "Aucun"
            },
            {
                name: "Math.floor() & Math.ceil()",
                type: "Méthode Math",
                syntax: "Math.floor(x) / Math.ceil(x)",
                desc: "floor arrondit à l'entier inférieur le plus proche, ceil arrondit à l'entier supérieur.",
                example: "console.log(Math.floor(4.9)); // 4\nconsole.log(Math.ceil(4.1));  // 5",
                params: "Nombre à arrondir"
            },
            {
                name: "JSON.stringify() & JSON.parse()",
                type: "Méthode JSON",
                syntax: "JSON.stringify(obj) / JSON.parse(str)",
                desc: "stringify convertit un objet JavaScript en chaîne JSON. parse reconvertit une chaîne JSON en objet JS.",
                example: "const data = { score: 42 };\nconst jsonString = JSON.stringify(data); // '{\"score\":42}'\nconst objReconstruit = JSON.parse(jsonString);",
                params: "Objet ou chaîne JSON valide"
            }
        ]
    }
];

// 3. Manipulation du DOM (Document Object Model)
const JS_DOM_CATEGORIES = [
    {
        id: "dom-selection",
        name: "Sélection d'Éléments",
        icon: "🎯",
        items: [
            {
                name: "document.querySelector()",
                type: "Méthode DOM",
                syntax: "document.querySelector(selecteurCSS)",
                desc: "Retourne le tout premier élément du document correspondant au sélecteur CSS fourni, ou null si introuvable.",
                example: "const header = document.querySelector('header.site-nav');\nconst bouton = document.querySelector('#btn-envoyer');\nbouton.style.opacity = '1';",
                params: "Sélecteur CSS valide ('#id', '.classe', 'balise')"
            },
            {
                name: "document.querySelectorAll()",
                type: "Méthode DOM",
                syntax: "document.querySelectorAll(selecteurCSS)",
                desc: "Retourne une NodeList (liste d'éléments) contenant tous les éléments correspondant au sélecteur CSS.",
                example: "const tousLesLiens = document.querySelectorAll('nav a');\ntousLesLiens.forEach(lien => {\n  lien.classList.add('nav-item');\n});",
                params: "Sélecteur CSS valide"
            },
            {
                name: "document.getElementById()",
                type: "Méthode DOM",
                syntax: "document.getElementById(id)",
                desc: "Sélectionne l'élément ayant l'identifiant (id) spécifié. Méthode native ultra-rapide.",
                example: "const modale = document.getElementById('maModale');\nmodale.classList.toggle('visible');",
                params: "Chaîne avec l'ID (sans le dièse #)"
            }
        ]
    },
    {
        id: "dom-content",
        name: "Contenu & Attributs",
        icon: "✏️",
        items: [
            {
                name: "textContent",
                type: "Propriété DOM",
                syntax: "element.textContent = 'Nouveau texte';",
                desc: "Lit ou définit le contenu textuel brut d'un nœud et de ses descendants. Sécurisé contre les failles XSS (n'interprète pas le HTML).",
                example: "const titre = document.querySelector('h1');\ntitre.textContent = 'Bienvenue sur CodePedia !';",
                params: "Chaîne de texte"
            },
            {
                name: "innerHTML",
                type: "Propriété DOM",
                syntax: "element.innerHTML = '<span>Code HTML</span>';",
                desc: "Lit ou remplace le balisage HTML à l'intérieur d'un élément. Attention : à utiliser avec prudence avec des données utilisateur (risque XSS).",
                example: "const conteneur = document.querySelector('#liste');\nconteneur.innerHTML = '<li>Item 1</li><li>Item 2</li>';",
                params: "Chaîne de code HTML"
            },
            {
                name: "classList (add, remove, toggle)",
                type: "Propriété DOM",
                syntax: "element.classList.add('active');",
                desc: "Permet de manipuler facilement les classes CSS d'un élément : add() ajoute, remove() supprime, toggle() bascule.",
                example: "const menu = document.querySelector('#nav-menu');\nmenu.classList.toggle('ouvert'); // Ajoute si absent, enlève si présent\nmenu.classList.contains('ouvert'); // true ou false",
                params: "Noms des classes CSS"
            },
            {
                name: "style (CSS inline)",
                type: "Propriété DOM",
                syntax: "element.style.proprieteCamelCase = 'valeur';",
                desc: "Permet d'appliquer directement des styles CSS en ligne sur un élément en utilisant le camelCase (ex: backgroundColor).",
                example: "const encart = document.querySelector('.card');\nencart.style.backgroundColor = '#16222f';\nencart.style.borderTop = '3px solid #42b983';",
                params: "Nom de propriété CSS en camelCase et valeur"
            }
        ]
    },
    {
        id: "dom-creation",
        name: "Création & Suppression",
        icon: "🏗️",
        items: [
            {
                name: "document.createElement()",
                type: "Méthode DOM",
                syntax: "const el = document.createElement('balise');",
                desc: "Crée un nouvel élément HTML spécifié par son nom de balise, prêt à être inséré dans le document.",
                example: "const nouveauBouton = document.createElement('button');\nnouveauBouton.textContent = 'Cliquez ici';\nnouveauBouton.className = 'btn-neon';\ndocument.body.appendChild(nouveauBouton);",
                params: "Nom de balise HTML ('div', 'p', 'button'...)"
            },
            {
                name: "appendChild() & append()",
                type: "Méthode DOM",
                syntax: "parent.appendChild(enfant);",
                desc: "Ajoute un nœud enfant à la fin de la liste des enfants du parent spécifié.",
                example: "const liste = document.querySelector('ul');\nconst li = document.createElement('li');\nli.textContent = 'Troisième élément';\nliste.appendChild(li);",
                params: "Nœud DOM à insérer"
            },
            {
                name: "remove()",
                type: "Méthode DOM",
                syntax: "element.remove();",
                desc: "Supprime directement l'élément du document (du DOM).",
                example: "const avertissement = document.querySelector('.alert');\navertissement.remove();",
                params: "Aucun"
            }
        ]
    }
];

// 4. Événements JavaScript (Events)
const JS_EVENTS_CATEGORIES = [
    {
        id: "event-handlers",
        name: "Gestionnaires d'Événements",
        icon: "⚡",
        items: [
            {
                name: "addEventListener()",
                type: "Méthode d'écoute",
                syntax: "element.addEventListener(type, callback, options);",
                desc: "Attache une fonction écouteuse à un événement particulier (clic, touche, défilement) sur un élément cible.",
                example: "const btn = document.querySelector('#btn');\nbtn.addEventListener('click', (e) => {\n  console.log('Bouton cliqué !', e.target);\n});",
                params: "Type d'événement (string), fonction callback(event), options"
            },
            {
                name: "event.preventDefault()",
                type: "Méthode d'événement",
                syntax: "event.preventDefault();",
                desc: "Annule l'action par défaut du navigateur pour cet événement (par exemple : empêche un formulaire de recharger la page).",
                example: "const form = document.querySelector('form');\nform.addEventListener('submit', (e) => {\n  e.preventDefault(); // Bloque le rechargement\n  console.log('Envoi ajax personnalisé...');\n});",
                params: "Aucun"
            },
            {
                name: "event.stopPropagation()",
                type: "Méthode d'événement",
                syntax: "event.stopPropagation();",
                desc: "Empêche l'événement de se propager vers les éléments parents dans l'arbre DOM (bloque le bubbling).",
                example: "const boutonInterne = document.querySelector('#btn-interne');\nboutonInterne.addEventListener('click', (e) => {\n  e.stopPropagation(); // Le conteneur parent ne recevra pas le clic\n});",
                params: "Aucun"
            }
        ]
    },
    {
        id: "mouse-events",
        name: "Événements Souris & Pointeur",
        icon: "🖱️",
        items: [
            {
                name: "click & dblclick",
                type: "Événement Souris",
                syntax: "el.addEventListener('click', e => { ... });",
                desc: "Déclenché lorsque l'utilisateur clique (ou double-clique) avec le bouton principal de la souris sur l'élément.",
                example: "document.querySelector('#card').addEventListener('click', () => {\n  alert('Carte sélectionnée !');\n});",
                params: "Objet MouseEvent"
            },
            {
                name: "mouseenter & mouseleave",
                type: "Événement Souris",
                syntax: "el.addEventListener('mouseenter', e => { ... });",
                desc: "Déclenché lorsque le curseur entre ou sort de la zone de l'élément (ne bouillonne pas vers les enfants).",
                example: "const image = document.querySelector('img.zoom');\nimage.addEventListener('mouseenter', () => image.style.transform = 'scale(1.1)');\nimage.addEventListener('mouseleave', () => image.style.transform = 'scale(1)');",
                params: "Objet MouseEvent"
            }
        ]
    },
    {
        id: "keyboard-form-events",
        name: "Clavier & Formulaires",
        icon: "⌨️",
        items: [
            {
                name: "keydown & keyup",
                type: "Événement Clavier",
                syntax: "window.addEventListener('keydown', e => { ... });",
                desc: "Déclenché lorsqu'une touche du clavier est pressée (keydown) ou relâchée (keyup). e.key donne le caractère ou nom de la touche.",
                example: "window.addEventListener('keydown', (e) => {\n  if (e.key === 'Escape') {\n    fermerModale();\n  }\n});",
                params: "Objet KeyboardEvent (e.key, e.code)"
            },
            {
                name: "input & change",
                type: "Événement Formulaire",
                syntax: "input.addEventListener('input', e => { ... });",
                desc: "input se déclenche en direct à chaque frappe dans un champ. change se déclenche lorsque la valeur est validée (perte de focus).",
                example: "const champ = document.querySelector('#recherche');\nchamp.addEventListener('input', (e) => {\n  console.log('Valeur saisie :', e.target.value);\n});",
                params: "Objet Event (e.target.value)"
            },
            {
                name: "DOMContentLoaded",
                type: "Événement Document",
                syntax: "document.addEventListener('DOMContentLoaded', () => { ... });",
                desc: "Déclenché lorsque le document HTML initial a été complètement chargé et analysé, sans attendre les images ou feuilles de style.",
                example: "document.addEventListener('DOMContentLoaded', () => {\n  console.log('Le DOM est prêt à être manipulé !');\n  initialiserApplication();\n});",
                params: "Aucun"
            }
        ]
    }
];

// 5. Structure globale centralisée pour la page JS
const JS_COURSE_DATA = {
    keyword: JS_KEYWORDS_CATEGORIES,
    method: JS_METHODS_CATEGORIES,
    dom: JS_DOM_CATEGORIES,
    event: JS_EVENTS_CATEGORIES
};


// ============================================================
// CodePedia - Base de données & Cours Python
// ============================================================

// 1. Mots-clés & Syntaxe Fondamentale de Python
const PYTHON_KEYWORDS_CATEGORIES = [
    {
        id: "py-control-flow",
        name: "Contrôle de Flux & Conditions",
        icon: "🔀",
        items: [
            {
                name: "if, elif, else",
                type: "Structure conditionnelle",
                syntax: "if condition:\n    ...\nelif autre_condition:\n    ...\nelse:\n    ...",
                desc: "Exécute un bloc de code si la condition est vraie. L'indentation (4 espaces) délimite les blocs en Python.",
                example: "age = 20\nif age >= 18:\n    print('Majeur')\nelif age >= 16:\n    print('Presque majeur')\nelse:\n    print('Mineur')",
                output: "Majeur",
                params: "Expressions booléennes (True / False)"
            },
            {
                name: "match ... case",
                type: "Pattern Matching (3.10+)",
                syntax: "match variable:\n    case valeur1:\n        ...\n    case _:\n        ...",
                desc: "Filtrage par motif structurel. Permet de comparer une variable à plusieurs formes et structures de données.",
                example: "statut = 404\nmatch statut:\n    case 200:\n        print('Succès OK')\n    case 404:\n        print('Non trouvé')\n    case _:\n        print('Code inconnu')",
                output: "Non trouvé",
                params: "Motifs, variables, _ (cas par défaut)"
            },
            {
                name: "pass",
                type: "Instruction neutre",
                syntax: "pass",
                desc: "Ne fait rien. Utilisé comme espace réservé (placeholder) syntaxique là où du code est attendu sans action requise.",
                example: "def future_fonction():\n    pass  # À implémenter plus tard\n\nprint('Code valide sans erreur syntaxique')",
                output: "Code valide sans erreur syntaxique",
                params: "Aucun"
            },
            {
                name: "break & continue",
                type: "Contrôle de boucle",
                syntax: "break  # ou continue",
                desc: "break interrompt immédiatement la boucle courante. continue saute directement à l'itération suivante.",
                example: "for i in range(5):\n    if i == 2:\n        continue  # saute le 2\n    if i == 4:\n        break     # stoppe la boucle\n    print(i)",
                output: "0\n1\n3",
                params: "Utilisé dans for ou while"
            }
        ]
    },
    {
        id: "py-loops",
        name: "Boucles & Itérations",
        icon: "🔁",
        items: [
            {
                name: "for ... in",
                type: "Boucle d'itération",
                syntax: "for element in collection:\n    ...",
                desc: "Itère directement sur les éléments d'une séquence ou de tout objet itérable (liste, chaîne, dictionnaire, range).",
                example: "langages = ['Python', 'HTML', 'CSS']\nfor lang in langages:\n    print(f'J\\\'apprends {lang}')",
                output: "J'apprends Python\nJ'apprends HTML\nJ'apprends CSS",
                params: "Variable d'itération, itérable"
            },
            {
                name: "while",
                type: "Boucle conditionnelle",
                syntax: "while condition:\n    ...",
                desc: "Répète un bloc d'instructions tant que la condition donnée s'évalue à True.",
                example: "compteur = 3\nwhile compteur > 0:\n    print(compteur)\n    compteur -= 1\nprint('Décollage !')",
                output: "3\n2\n1\nDécollage !",
                params: "Condition booléenne"
            }
        ]
    },
    {
        id: "py-functions",
        name: "Fonctions & Lambdas",
        icon: "⚙️",
        items: [
            {
                name: "def",
                type: "Définition de fonction",
                syntax: "def nom_fonction(arg1, arg2=defaut):\n    return ...",
                desc: "Définit une fonction avec ses arguments positionnels ou nommés, et ses valeurs par défaut optionnelles.",
                example: "def calculer_prix_ttc(ht, tva=0.20):\n    return ht * (1 + tva)\n\nprix = calculer_prix_ttc(100)\nprint(f'Prix TTC : {prix} €')",
                output: "Prix TTC : 120.0 €",
                params: "Paramètres, valeurs par défaut"
            },
            {
                name: "return",
                type: "Instruction de retour",
                syntax: "return resultat",
                desc: "Termine l'exécution de la fonction et renvoie une ou plusieurs valeurs (sous forme de tuple si multiples).",
                example: "def min_max(nombres):\n    return min(nombres), max(nombres)\n\nmini, maxi = min_max([12, 5, 89, 3])\nprint(f'Min: {mini}, Max: {maxi}')",
                output: "Min: 3, Max: 89",
                params: "Valeur(s) de retour"
            },
            {
                name: "lambda",
                type: "Fonction anonyme",
                syntax: "lambda x, y: expression",
                desc: "Crée une petite fonction anonyme sur une seule ligne. Très utilisée avec map(), filter() ou sorted().",
                example: "carre = lambda x: x ** 2\nprint(carre(6))\n\npoints = [(1, 2), (3, 1), (5, 0)]\npoints_tries = sorted(points, key=lambda p: p[1])\nprint(points_tries)",
                output: "36\n[(5, 0), (3, 1), (1, 2)]",
                params: "Arguments : expression unique"
            }
        ]
    },
    {
        id: "py-exceptions",
        name: "Gestion des Exceptions",
        icon: "🛡️",
        items: [
            {
                name: "try, except, finally",
                type: "Gestion d'erreurs",
                syntax: "try:\n    ...\nexcept Erreur as e:\n    ...\nfinally:\n    ...",
                desc: "Capture et gère proprement les erreurs d'exécution sans faire planter le programme. finally s'exécute toujours.",
                example: "try:\n    val = int('abc')\nexcept ValueError as err:\n    print(f'Erreur de conversion : {err}')\nfinally:\n    print('Opération terminée')",
                output: "Erreur de conversion : invalid literal for int() with base 10: 'abc'\nOpération terminée",
                params: "Type d'exception, alias d'erreur"
            },
            {
                name: "raise",
                type: "Déclenchement d'erreur",
                syntax: "raise Exception('Message explicatif')",
                desc: "Déclenche manuellement une exception pour signaler une erreur de validation ou un état invalide.",
                example: "def diviser(a, b):\n    if b == 0:\n        raise ZeroDivisionError('Le dénominateur ne peut pas être 0')\n    return a / b\n\nprint(diviser(10, 2))",
                output: "5.0",
                params: "Instance d'Exception"
            }
        ]
    },
    {
        id: "py-context-oop",
        name: "Contexte, POO & Modules",
        icon: "🏛️",
        items: [
            {
                name: "with (Context Manager)",
                type: "Gestionnaire de contexte",
                syntax: "with ressource as r:\n    ...",
                desc: "Garantit la libération automatique des ressources (comme la fermeture de fichier) même si une erreur survient.",
                example: "# Écriture et fermeture automatique\nwith open('demo.txt', 'w') as f:\n    f.write('CodePedia Python')\nprint('Fichier écrit et fermé proprement')",
                output: "Fichier écrit et fermé proprement",
                params: "Objet supportant le protocole de contexte (__enter__, __exit__)"
            },
            {
                name: "class & self",
                type: "Programmation Objet",
                syntax: "class NomClasse:\n    def __init__(self, ...):\n        self.attr = ...",
                desc: "Définit une classe. `self` représente l'instance de l'objet en cours de manipulation et donne accès à ses attributs.",
                example: "class Robot:\n    def __init__(self, nom):\n        self.nom = nom\n    \n    def saluer(self):\n        return f'Bip boop, je suis {self.nom}'\n\nr = Robot('R2D2')\nprint(r.saluer())",
                output: "Bip boop, je suis R2D2",
                params: "Méthodes, constructeur __init__"
            },
            {
                name: "import / from ... import",
                type: "Modularité",
                syntax: "import module\nfrom module import fonction as alias",
                desc: "Permet d'importer des fonctionnalités depuis la bibliothèque standard de Python ou des packages tiers.",
                example: "import math\nfrom datetime import date\n\nprint(f'Pi arrondi : {math.pi:.2f}')\nprint(f'Année actuelle : {date.today().year}')",
                output: "Pi arrondi : 3.14\nAnnée actuelle : 2026",
                params: "Nom de module, fonctions/classes, alias"
            }
        ]
    }
];

// 2. Fonctions Natives Essentielles (Built-ins)
const PYTHON_BUILTINS_CATEGORIES = [
    {
        id: "py-io",
        name: "Entrées / Sorties & Fichiers",
        icon: "💬",
        items: [
            {
                name: "print()",
                type: "Fonction native",
                syntax: "print(*objects, sep=' ', end='\\n')",
                desc: "Affiche des données dans la console standard. Permet de personnaliser le séparateur et le caractère de fin.",
                example: "print('Python', 'est', 'génial', sep=' ➔ ')\nprint('Chargement...', end=' ')\nprint('Terminé !')",
                output: "Python ➔ est ➔ génial\nChargement... Terminé !",
                params: "sep=' ' (séparateur), end='\\n' (fin de ligne)"
            },
            {
                name: "input()",
                type: "Fonction native",
                syntax: "reponse = input('Message : ')",
                desc: "Met en pause le programme et attend la saisie d'un texte par l'utilisateur au clavier. Renvoie toujours un `str`.",
                example: "# saisie = input('Quel est ton prénom ? ')\n# print(f'Enchanté, {saisie} !')\nprint('Enchanté, Alice !')",
                output: "Enchanté, Alice !",
                params: "Message d'invite (prompt)"
            },
            {
                name: "open()",
                type: "Fonction native",
                syntax: "open(fichier, mode='r', encoding='utf-8')",
                desc: "Ouvre un fichier en lecture ('r'), écriture ('w') ou ajout ('a') et renvoie un objet fichier.",
                example: "with open('test.txt', 'w', encoding='utf-8') as f:\n    f.write('Ligne 1\\nLigne 2')\nprint('Fichier créé avec succès')",
                output: "Fichier créé avec succès",
                params: "Chemin, mode ('r','w','a'), encodage"
            }
        ]
    },
    {
        id: "py-conversions",
        name: "Conversions & Types",
        icon: "🔄",
        items: [
            {
                name: "int(), float(), str(), bool()",
                type: "Conversions de type",
                syntax: "int('42') | float('3.14') | str(100) | bool(1)",
                desc: "Convertit une valeur vers un entier, un nombre flottant, une chaîne de caractères ou un booléen.",
                example: "saisie = '42'\nnombre = int(saisie)\nprint(type(nombre), nombre + 8)\nprint(bool(''), bool('CodePedia'))",
                output: "<class 'int'> 50\nFalse True",
                params: "Valeur à convertir"
            },
            {
                name: "type() & isinstance()",
                type: "Inspection de type",
                syntax: "type(objet) | isinstance(objet, Classe)",
                desc: "type() retourne le type exact d'un objet. isinstance() vérifie si l'objet est une instance de la classe (héritage inclus).",
                example: "x = [1, 2, 3]\nprint(type(x))\nprint(isinstance(x, list))\nprint(isinstance(x, (list, tuple)))",
                output: "<class 'list'>\nTrue\nTrue",
                params: "Objet, classe(s)"
            }
        ]
    },
    {
        id: "py-iterables",
        name: "Itérations & Collections",
        icon: "📊",
        items: [
            {
                name: "len()",
                type: "Fonction native",
                syntax: "len(collection)",
                desc: "Renvoie le nombre d'éléments dans une liste, un dictionnaire, un tuple, un set ou une chaîne.",
                example: "titre = 'CodePedia'\nfruits = ['pomme', 'poire', 'banane']\nprint(len(titre), 'caractères')\nprint(len(fruits), 'fruits')",
                output: "9 caractères\n3 fruits",
                params: "Objet itérable ou collection"
            },
            {
                name: "range()",
                type: "Générateur d'entiers",
                syntax: "range([début], stop, [step])",
                desc: "Génère une séquence arithmétique immuable de nombres entiers. Idéal pour les boucles `for`.",
                example: "print(list(range(5)))        # De 0 à 4\nprint(list(range(2, 10, 2)))  # De 2 à 8 par pas de 2",
                output: "[0, 1, 2, 3, 4]\n[2, 4, 6, 8]",
                params: "start (optionnel), stop (exclus), step (pas)"
            },
            {
                name: "enumerate()",
                type: "Fonction native",
                syntax: "enumerate(iterable, start=0)",
                desc: "Ajoute un compteur automatique à un itérable et renvoie des paires `(index, valeur)`.",
                example: "scores = ['Or', 'Argent', 'Bronze']\nfor index, medaille in enumerate(scores, start=1):\n    print(f'{index}e place : {medaille}')",
                output: "1e place : Or\n2e place : Argent\n3e place : Bronze",
                params: "Itérable, index de départ"
            },
            {
                name: "zip()",
                type: "Fonction native",
                syntax: "zip(*iterables)",
                desc: "Agrège plusieurs itérables en parallèle, formant des tuples contenant un élément de chaque collection.",
                example: "prenoms = ['Alice', 'Bob', 'Charlie']\nages = [24, 30, 19]\nfor p, a in zip(prenoms, ages):\n    print(f'{p} a {a} ans')",
                output: "Alice a 24 ans\nBob a 30 ans\nCharlie a 19 ans",
                params: "Plusieurs itérables"
            },
            {
                name: "sorted() & reversed()",
                type: "Fonction native",
                syntax: "sorted(iterable, key=None, reverse=False)",
                desc: "sorted() renvoie une nouvelle liste triée sans modifier la collection d'origine. reversed() inverse l'ordre.",
                example: "notes = [15, 8, 19, 12]\nprint(sorted(notes))\nprint(sorted(notes, reverse=True))\nprint(list(reversed(notes)))",
                output: "[8, 12, 15, 19]\n[19, 15, 12, 8]\n[12, 19, 8, 15]",
                params: "Itérable, fonction clé (key), reverse=True/False"
            }
        ]
    },
    {
        id: "py-math-helpers",
        name: "Calculs & Outils Utiles",
        icon: "🧮",
        items: [
            {
                name: "sum(), min(), max()",
                type: "Agrégations numériques",
                syntax: "sum(iterable) | min(iterable) | max(iterable)",
                desc: "Calcule la somme, trouve la valeur minimale ou maximale parmi les éléments d'un itérable.",
                example: "valeurs = [10, 20, 30, 40]\nprint('Total :', sum(valeurs))\nprint('Min :', min(valeurs))\nprint('Max :', max(valeurs))",
                output: "Total : 100\nMin : 10\nMax : 40",
                params: "Itérable de nombres"
            },
            {
                name: "abs() & round()",
                type: "Fonction mathématique",
                syntax: "abs(x) | round(x, [ndigits])",
                desc: "abs() donne la valeur absolue d'un nombre. round() arrondit un flottant au nombre de décimales spécifié.",
                example: "print(abs(-42))\nprint(round(3.141592, 2))\nprint(round(2.6))",
                output: "42\n3.14\n3",
                params: "Nombre, nombre de décimales"
            }
        ]
    }
];

// 3. Structures de Données & Méthodes (List, Dict, Set, Tuple, Str)
const PYTHON_STRUCTURES_CATEGORIES = [
    {
        id: "py-lists",
        name: "Listes (List) & Slicing",
        icon: "📋",
        items: [
            {
                name: "append(), extend(), insert()",
                type: "Méthodes de Liste",
                syntax: "lst.append(x) | lst.extend(autre) | lst.insert(i, x)",
                desc: "append ajoute un élément à la fin. extend fusionne une autre liste. insert place un élément à un index précis.",
                example: "nombres = [1, 2]\nnombres.append(3)         # [1, 2, 3]\nnombres.extend([4, 5])    # [1, 2, 3, 4, 5]\nnombres.insert(0, 0)      # [0, 1, 2, 3, 4, 5]\nprint(nombres)",
                output: "[0, 1, 2, 3, 4, 5]",
                params: "Élément à ajouter ou index + élément"
            },
            {
                name: "pop(), remove(), clear()",
                type: "Méthodes de Liste",
                syntax: "lst.pop([index]) | lst.remove(valeur)",
                desc: "pop retire et renvoie l'élément à l'index (dernier par défaut). remove supprime la première occurrence d'une valeur.",
                example: "animaux = ['chat', 'chien', 'oiseau', 'chien']\nanimaux.remove('chien')  # Retire le 1er 'chien'\ndernier = animaux.pop()   # Retire 'oiseau'\nprint(animaux, '| Retiré :', dernier)",
                output: "['chat', 'chien'] | Retiré : oiseau",
                params: "Index ou valeur cible"
            },
            {
                name: "List Comprehension",
                type: "Syntaxe puissante",
                syntax: "[expression for item in iterable if condition]",
                desc: "Façon concise et élégante de créer une nouvelle liste à partir d'un itérable en filtrant et transformant.",
                example: "nombres = [1, 2, 3, 4, 5, 6]\n# Carrés des nombres pairs uniquement\ncarres_pairs = [n**2 for n in nombres if n % 2 == 0]\nprint(carres_pairs)",
                output: "[4, 16, 36]",
                params: "Transformation, boucle for, filtre if"
            },
            {
                name: "Slicing [start:stop:step]",
                type: "Découpage de séquence",
                syntax: "sequence[debut:fin:pas]",
                desc: "Extrait une sous-partie d'une liste ou chaîne. Le pas négatif -1 permet d'inverser la séquence instantanément.",
                example: "texte = 'ABCDEFGH'\nprint(texte[1:4])   # 'BCD'\nprint(texte[::2])   # 'ACEG' (un sur deux)\nprint(texte[::-1])  # 'HGFEDCBA' (inversion)",
                output: "BCD\nACEG\nHGFEDCBA",
                params: "start, stop (exclus), step"
            }
        ]
    },
    {
        id: "py-dicts",
        name: "Dictionnaires (Dict)",
        icon: "📖",
        items: [
            {
                name: "dict.get()",
                type: "Méthode de Dictionnaire",
                syntax: "d.get(cle, [valeur_par_defaut])",
                desc: "Récupère la valeur associée à une clé sans jamais lever d'erreur `KeyError` si la clé n'existe pas.",
                example: "user = {'nom': 'Alice', 'role': 'admin'}\nprint(user.get('nom'))\nprint(user.get('email', 'Non renseigné'))",
                output: "Alice\nNon renseigné",
                params: "Clé, valeur de secours optionnelle"
            },
            {
                name: "keys(), values(), items()",
                type: "Méthodes de Dictionnaire",
                syntax: "d.keys() | d.values() | d.items()",
                desc: "Renvoie des vues itérables sur les clés, les valeurs ou les paires clé-valeur (sous forme de tuples).",
                example: "produit = {'nom': 'Clavier', 'prix': 49.99}\nfor cle, val in produit.items():\n    print(f'{cle} ➔ {val}')",
                output: "nom ➔ Clavier\nprix ➔ 49.99",
                params: "Aucun"
            },
            {
                name: "Dict Comprehension",
                type: "Syntaxe de dictionnaire",
                syntax: "{cle: valeur for item in iterable}",
                desc: "Génère un dictionnaire à la volée de manière expressive et optimisée.",
                example: "fruits = ['pomme', 'banane', 'kiwi']\nlongueurs = {f: len(f) for f in fruits}\nprint(longueurs)",
                output: "{'pomme': 5, 'banane': 6, 'kiwi': 4}",
                params: "Paire clé:valeur, boucle for"
            }
        ]
    },
    {
        id: "py-tuples-sets",
        name: "Tuples & Ensembles (Set)",
        icon: "📦",
        items: [
            {
                name: "Tuples & Unpacking",
                type: "Collection immuable",
                syntax: "point = (10, 20)\nx, y = point",
                desc: "Séquence ordonnée mais non modifiable (immutable). Le déballage (unpacking) permet d'assigner les variables directement.",
                example: "coordonnees = (48.8566, 2.3522)\nlat, lon = coordonnees\nprint(f'Latitude : {lat}, Longitude : {lon}')",
                output: "Latitude : 48.8566, Longitude : 2.3522",
                params: "Éléments séparés par des virgules"
            },
            {
                name: "Sets (Ensembles uniques)",
                type: "Collection non ordonnée",
                syntax: "s = {1, 2, 3} | s.add(4)",
                desc: "Stocke des éléments uniques sans doublon. Permet des opérations mathématiques rapides (union, intersection).",
                example: "liste_avec_doublons = [1, 2, 2, 3, 4, 4, 4]\nuniques = set(liste_avec_doublons)\nprint('Sans doublons :', uniques)\n\na = {1, 2, 3}\nb = {2, 3, 4}\nprint('Intersection :', a & b)",
                output: "Sans doublons : {1, 2, 3, 4}\nIntersection : {2, 3}",
                params: "add(), remove(), union (|), intersection (&)"
            }
        ]
    },
    {
        id: "py-strings",
        name: "Chaînes (Str) & Formatage",
        icon: "🔤",
        items: [
            {
                name: "f-strings (Formatage)",
                type: "Formatage de chaînes",
                syntax: "f\"Texte {variable} et {calcul}\"",
                desc: "La manière moderne, concise et performante d'interpoler des expressions Python directement dans du texte.",
                example: "nom = 'CodePedia'\nversion = 3.12\nprint(f'Bienvenue sur {nom} (Python {version:.1f})')",
                output: "Bienvenue sur CodePedia (Python 3.12)",
                params: "Préfixe f avant les guillemets, accolades {}"
            },
            {
                name: "split() & join()",
                type: "Méthodes de Chaîne",
                syntax: "str.split(sep) | sep.join(liste)",
                desc: "split découpe un texte en liste. join assemble une liste de chaînes avec un séparateur.",
                example: "tags = 'python,dev,web,code'\nliste_tags = tags.split(',')\nprint(liste_tags)\nreconstitue = ' • '.join(liste_tags)\nprint(reconstitue)",
                output: "['python', 'dev', 'web', 'code']\npython • dev • web • code",
                params: "Séparateur"
            },
            {
                name: "strip(), lower(), upper(), replace()",
                type: "Nettoyage de texte",
                syntax: "s.strip() | s.lower() | s.replace(ancien, nouveau)",
                desc: "Méthodes pour nettoyer les espaces superflus, changer la casse ou remplacer des portions de texte.",
                example: "brut = '   PYTHON Facile   '\npropre = brut.strip().lower().replace('facile', 'puissant')\nprint(propre)",
                output: "python puissant",
                params: "Aucun ou (ancien, nouveau)"
            }
        ]
    }
];

// 4. Modules Standards Essentiels
const PYTHON_MODULES_CATEGORIES = [
    {
        id: "py-math-random",
        name: "Mathématiques & Aléatoire",
        icon: "🎲",
        items: [
            {
                name: "module random",
                type: "Module standard",
                syntax: "import random",
                desc: "Fournit des fonctions pour générer des nombres pseudo-aléatoires et choisir des éléments au hasard.",
                example: "import random\n\nfaces_de = random.randint(1, 6)\ncouleurs = ['rouge', 'vert', 'bleu']\nchoix = random.choice(couleurs)\nprint(f'Dé : {faces_de}, Couleur : {choix}')",
                output: "Dé : 4, Couleur : vert",
                params: "randint(a, b), choice(seq), shuffle(lst), sample(seq, k)"
            },
            {
                name: "module math",
                type: "Module standard",
                syntax: "import math",
                desc: "Donne accès aux fonctions mathématiques sous-jacentes du langage C (trigonométrie, logarithmes, racines, constantes).",
                example: "import math\n\nprint('Racine de 64 :', math.sqrt(64))\nprint('Pi :', round(math.pi, 4))\nprint('Plafond de 4.2 :', math.ceil(4.2))",
                output: "Racine de 64 : 8.0\nPi : 3.1416\nPlafond de 4.2 : 5",
                params: "sqrt(), pi, ceil(), floor(), sin(), cos()"
            }
        ]
    },
    {
        id: "py-datetime-os",
        name: "Système, Chemins & Dates",
        icon: "📅",
        items: [
            {
                name: "module datetime",
                type: "Module standard",
                syntax: "from datetime import datetime, timedelta",
                desc: "Gestion complète des dates, des heures, des fuseaux horaires et des calculs d'intervalles temporels.",
                example: "from datetime import datetime, timedelta\n\nmaintenant = datetime(2026, 10, 10, 20, 0)\ndemain = maintenant + timedelta(days=1)\nprint('Aujourd\\'hui :', maintenant.strftime('%d/%m/%Y'))\nprint('Demain :', demain.strftime('%d/%m/%Y'))",
                output: "Aujourd'hui : 10/10/2026\nDemain : 11/10/2026",
                params: "now(), strftime(format), timedelta()"
            },
            {
                name: "module pathlib (Path)",
                type: "Module standard",
                syntax: "from pathlib import Path",
                desc: "L'approche moderne orientée objet pour manipuler les chemins de fichiers de manière multiplateforme.",
                example: "from pathlib import Path\n\nchemin = Path('dossier') / 'fichier.txt'\nprint('Nom :', chemin.name)\nprint('Extension :', chemin.suffix)\nprint('Parent :', chemin.parent)",
                output: "Nom : fichier.txt\nExtension : .txt\nParent : dossier",
                params: "Opérateur `/`, exists(), is_file(), read_text()"
            }
        ]
    },
    {
        id: "py-json-re",
        name: "JSON & Expressions Régulières",
        icon: "🔍",
        items: [
            {
                name: "module json",
                type: "Module standard",
                syntax: "import json",
                desc: "Convertit des structures de données Python (dictionnaires, listes) en chaînes JSON et inversement.",
                example: "import json\n\ndonnees = {'nom': 'CodePedia', 'stars': 1200}\ntexte_json = json.dumps(donnees, indent=2)\nprint(texte_json)\n\nrecupere = json.loads(texte_json)\nprint('Nom récupéré :', recupere['nom'])",
                output: "{\n  \"nom\": \"CodePedia\",\n  \"stars\": 1200\n}\nNom récupéré : CodePedia",
                params: "dumps(obj), loads(str), dump(obj, f), load(f)"
            },
            {
                name: "module re (Regex)",
                type: "Module standard",
                syntax: "import re",
                desc: "Effectue des recherches, extractions et remplacements de texte complexes basés sur les expressions régulières.",
                example: "import re\n\ntexte = 'Contactez support@codepedia.fr ou info@site.com'\nemails = re.findall(r'[\\w.-]+@[\\w.-]+\\.\\w+', texte)\nprint('Emails trouvés :', emails)",
                output: "Emails trouvés : ['support@codepedia.fr', 'info@site.com']",
                params: "findall(pattern, str), search(pattern, str), sub(pattern, repl, str)"
            }
        ]
    }
];

// 5. Structure globale centralisée pour la page Python
const PYTHON_COURSE_DATA = {
    keyword: PYTHON_KEYWORDS_CATEGORIES,
    builtin: PYTHON_BUILTINS_CATEGORIES,
    structure: PYTHON_STRUCTURES_CATEGORIES,
    module: PYTHON_MODULES_CATEGORIES
};


// ============================================================
// CodePedia - Base de données & Cours CSS3
// ============================================================

// 1. Propriétés CSS3 (Modèle de boîte, Flexbox, Grid, Couleurs, Typo, Effets)
const CSS_PROPERTIES_CATEGORIES = [
    {
        id: "css-box-model",
        name: "Modèle de Boîte & Dimensions",
        icon: "📦",
        items: [
            {
                name: "margin",
                type: "Modèle de boîte",
                syntax: "margin: [top] [right] [bottom] [left];",
                desc: "Définit l'espace externe tout autour de la bordure d'un élément. `margin: auto;` permet de centrer horizontalement un bloc.",
                example: ".card {\n  margin: 20px auto;\n  margin-bottom: 30px;\n}",
                previewCss: "margin: 15px auto; background: #2c3e50; border: 2px dashed #42b983; padding: 12px; border-radius: 8px; text-align: center; color: #5ff5d0;",
                previewHtml: "Élément centré avec marges externes (margin: 15px auto)",
                values: "px, rem, %, auto, inherit"
            },
            {
                name: "padding",
                type: "Modèle de boîte",
                syntax: "padding: [top] [right] [bottom] [left];",
                desc: "Définit l'espace de respiration interne entre le contenu d'un élément et sa bordure.",
                example: ".bouton {\n  padding: 10px 24px;\n  background: #42b983;\n  color: #10171f;\n}",
                previewCss: "padding: 14px 24px; background: #42b983; color: #10171f; font-weight: bold; border-radius: 6px; display: inline-block;",
                previewHtml: "Bouton avec padding interne de 14px 24px",
                values: "px, rem, em, %"
            },
            {
                name: "width & height",
                type: "Dimensions",
                syntax: "width: 100%; max-width: 800px; height: auto;",
                desc: "Contrôle la largeur et la hauteur de la boîte. Les variantes min-width, max-width garantissent le responsive design.",
                example: ".conteneur {\n  width: 100%;\n  max-width: 600px;\n  height: 80px;\n}",
                previewCss: "width: 100%; max-width: 320px; height: 60px; background: #1a2734; border: 1px solid #00f0ff; border-radius: 6px; display: flex; align-items: center; justify-content: center; color: #00f0ff; font-weight: bold; margin: 0 auto;",
                previewHtml: "Boîte dimensionnée (max-width: 320px)",
                values: "px, rem, %, vw, vh, auto, fit-content"
            },
            {
                name: "box-sizing",
                type: "Modèle de boîte",
                syntax: "box-sizing: border-box | content-box;",
                desc: "border-box inclut le padding et la bordure dans la largeur totale calculée. Indispensable pour éviter que les boîtes ne débordent.",
                example: "* {\n  box-sizing: border-box;\n  margin: 0;\n  padding: 0;\n}",
                previewCss: "box-sizing: border-box; width: 100%; padding: 12px; border: 3px solid #e16219; background: #1e2b37; color: #fff; border-radius: 6px; text-align: center;",
                previewHtml: "box-sizing: border-box (100% de largeur exacte)",
                values: "border-box, content-box"
            },
            {
                name: "border & border-radius",
                type: "Bordures & Coins",
                syntax: "border: 2px solid #42b983;\nborder-radius: 12px;",
                desc: "border dessine un contour (épaisseur, style, couleur). border-radius arrondit les angles (50% crée un cercle parfait).",
                example: ".badge {\n  border: 2px solid #00f0ff;\n  border-radius: 20px;\n  padding: 6px 16px;\n}",
                previewCss: "border: 2px solid #00f0ff; border-radius: 25px; padding: 8px 20px; display: inline-block; color: #00f0ff; font-weight: bold; background: rgba(0, 240, 255, 0.1);",
                previewHtml: "★ Badge aux coins arrondis (border-radius: 25px)",
                values: "solid, dashed, dotted, double, none | px, rem, %"
            }
        ]
    },
    {
        id: "css-layout-flex-grid",
        name: "Disposition, Flexbox & Grid",
        icon: "📐",
        items: [
            {
                name: "display",
                type: "Disposition",
                syntax: "display: flex | grid | block | inline-block | none;",
                desc: "Définit le type de boîte de rendu pour l'élément et le comportement de disposition de ses enfants directs.",
                example: ".flex-box {\n  display: flex;\n  gap: 10px;\n}",
                previewCss: "display: flex; gap: 10px; justify-content: center; padding: 10px; background: #131c26; border-radius: 6px;",
                previewHtml: "<span style=\"background:#42b983; color:#10171f; padding:6px 12px; border-radius:4px; font-weight:bold;\">Bloc 1</span><span style=\"background:#00f0ff; color:#10171f; padding:6px 12px; border-radius:4px; font-weight:bold;\">Bloc 2</span><span style=\"background:#e16219; color:#fff; padding:6px 12px; border-radius:4px; font-weight:bold;\">Bloc 3</span>",
                values: "flex, grid, block, inline, inline-block, none, inline-flex"
            },
            {
                name: "justify-content & align-items",
                type: "Flexbox / Grid",
                syntax: "justify-content: center | space-between;\nalign-items: center | stretch;",
                desc: "justify-content aligne les éléments sur l'axe principal (horizontal). align-items les aligne sur l'axe transversal (vertical).",
                example: ".navbar {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n}",
                previewCss: "display: flex; justify-content: space-between; align-items: center; background: #1a2734; padding: 12px 18px; border-radius: 6px; border-left: 4px solid #42b983;",
                previewHtml: "<span style=\"color:#42b983; font-weight:bold;\">Logo</span><span style=\"color:#bdc3c7; font-size:0.85rem;\">Accueil • Cours • Forum</span>",
                values: "flex-start, flex-end, center, space-between, space-around, space-evenly, stretch"
            },
            {
                name: "grid-template-columns & gap",
                type: "CSS Grid",
                syntax: "grid-template-columns: repeat(3, 1fr);\ngap: 16px;",
                desc: "Définit le nombre et la largeur des colonnes dans une grille CSS. gap gère l'espacement parfait sans marges externes.",
                example: ".grille {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));\n  gap: 15px;\n}",
                previewCss: "display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; padding: 10px; background: #131c26; border-radius: 6px; text-align: center;",
                previewHtml: "<div style=\"background:#24374a; padding:10px; border-radius:4px; color:#5ff5d0;\">Col 1</div><div style=\"background:#24374a; padding:10px; border-radius:4px; color:#5ff5d0;\">Col 2</div><div style=\"background:#24374a; padding:10px; border-radius:4px; color:#5ff5d0;\">Col 3</div>",
                values: "1fr, repeat(), minmax(), px, %, gap"
            },
            {
                name: "position & z-index",
                type: "Positionnement",
                syntax: "position: relative | absolute | fixed | sticky;\nz-index: 10;",
                desc: "Contrôle le positionnement d'un élément par rapport au flux normal, à son parent ou à la fenêtre (top, right, bottom, left).",
                example: ".sticky-header {\n  position: sticky;\n  top: 0;\n  z-index: 1000;\n}",
                previewCss: "position: relative; height: 70px; background: #16222f; border-radius: 6px; border: 1px dashed #42b983;",
                previewHtml: "<div style=\"position: absolute; right: 10px; top: 10px; background: #e16219; color: #fff; padding: 4px 10px; border-radius: 4px; font-size: 0.8rem; font-weight: bold;\">position: absolute</div><div style=\"padding: 10px; color: #95a5a6;\">Parent (position: relative)</div>",
                values: "static, relative, absolute, fixed, sticky | entier pour z-index"
            }
        ]
    },
    {
        id: "css-colors-backgrounds",
        name: "Couleurs & Arrière-plans",
        icon: "🎨",
        items: [
            {
                name: "color & background-color",
                type: "Couleurs",
                syntax: "color: #00f0ff;\nbackground-color: rgba(22, 34, 47, 0.9);",
                desc: "color définit la teinte du texte. background-color applique une couleur pleine ou semi-transparente en arrière-plan.",
                example: ".texte-neon {\n  color: #00f0ff;\n  background-color: #0d1217;\n}",
                previewCss: "color: #00f0ff; background-color: #0d1217; padding: 12px; border-radius: 6px; border: 1px solid #00f0ff; text-align: center; font-weight: bold;",
                previewHtml: "Texte cyan néon (#00f0ff) sur fond sombre",
                values: "Hex (#fff), rgb(), rgba(), hsl(), transparent"
            },
            {
                name: "background-image & linear-gradient",
                type: "Arrière-plans",
                syntax: "background: linear-gradient(135deg, #42b983, #00f0ff);",
                desc: "Applique une image ou un dégradé linéaire ou radial moderne en arrière-plan.",
                example: ".banniere {\n  background: linear-gradient(135deg, #1f4037, #99f2c8);\n}",
                previewCss: "background: linear-gradient(135deg, #42b983 0%, #00f0ff 100%); color: #10171f; padding: 14px; border-radius: 8px; font-weight: bold; text-align: center;",
                previewHtml: "Dégradé linéaire moderne (linear-gradient)",
                values: "linear-gradient(), radial-gradient(), url('image.jpg')"
            },
            {
                name: "opacity",
                type: "Transparence",
                syntax: "opacity: 0.75;",
                desc: "Définit le degré d'opacité de tout l'élément (contenu et enfants compris) entre 0.0 (invisible) et 1.0 (opaque).",
                example: ".element-estompe {\n  opacity: 0.6;\n}",
                previewCss: "display: flex; gap: 12px; justify-content: center;",
                previewHtml: "<span style=\"opacity:1; background:#42b983; color:#10171f; padding:8px 12px; border-radius:4px; font-weight:bold;\">1.0 (100%)</span><span style=\"opacity:0.6; background:#42b983; color:#10171f; padding:8px 12px; border-radius:4px; font-weight:bold;\">0.6 (60%)</span><span style=\"opacity:0.25; background:#42b983; color:#10171f; padding:8px 12px; border-radius:4px; font-weight:bold;\">0.25 (25%)</span>",
                values: "De 0.0 à 1.0"
            }
        ]
    },
    {
        id: "css-typography",
        name: "Typographie & Texte",
        icon: "🔤",
        items: [
            {
                name: "font-family & font-size",
                type: "Typographie",
                syntax: "font-family: 'Segoe UI', sans-serif;\nfont-size: 1.25rem;",
                desc: "font-family spécifie la police d'écriture avec des polices de secours. font-size règle la taille du texte en rem ou px.",
                example: "h1 {\n  font-family: 'Fira Code', monospace;\n  font-size: 1.8rem;\n}",
                previewCss: "font-family: 'Consolas', monospace; font-size: 1.15rem; color: #5ff5d0; background: #121a22; padding: 12px; border-radius: 6px; text-align: center;",
                previewHtml: "CodePedia : Typographie Monospace 1.15rem",
                values: "rem, em, px, %, noms de polices"
            },
            {
                name: "font-weight & text-align",
                type: "Typographie",
                syntax: "font-weight: 700 | bold;\ntext-align: center | left | right;",
                desc: "font-weight règle l'épaisseur des caractères (100 à 900). text-align aligne horizontalement le texte.",
                example: ".titre-centre {\n  font-weight: 800;\n  text-align: center;\n}",
                previewCss: "text-align: center; font-weight: 800; font-size: 1.1rem; color: #42b983;",
                previewHtml: "TEXTE GRAS CENTRÉ (font-weight: 800)",
                values: "normal, bold, 100-900 | left, center, right, justify"
            }
        ]
    },
    {
        id: "css-effects-animations",
        name: "Effets, Transformations & Transitions",
        icon: "✨",
        items: [
            {
                name: "box-shadow & text-shadow",
                type: "Effets visuels",
                syntax: "box-shadow: 0 8px 24px rgba(0, 240, 255, 0.35);",
                desc: "Projette une ou plusieurs ombres réalistes ou luminescentes (effet néon/glow) autour de la boîte ou du texte.",
                example: ".carte-lumineuse {\n  box-shadow: 0 0 20px rgba(66, 185, 131, 0.4);\n}",
                previewCss: "background: #17222c; color: #00f0ff; padding: 14px; border-radius: 8px; text-align: center; font-weight: bold; box-shadow: 0 0 25px rgba(0, 240, 255, 0.45); border: 1px solid #00f0ff;",
                previewHtml: "Effet lumineux néon (Glow box-shadow)",
                values: "offset-x offset-y blur-radius spread-radius color"
            },
            {
                name: "transform & transition",
                type: "Animation & Mouvement",
                syntax: "transition: all 0.3s ease;\ntransform: translateY(-4px) scale(1.05);",
                desc: "transform applique des rotations, échelles ou déplacements 2D/3D. transition anime en douceur le changement d'état.",
                example: ".bouton:hover {\n  transform: translateY(-3px) scale(1.02);\n  transition: transform 0.25s ease;\n}",
                previewCss: "text-align: center; padding: 10px;",
                previewHtml: "<button style=\"background:#42b983; color:#10171f; border:none; padding:10px 22px; border-radius:6px; font-weight:bold; cursor:pointer; transform: scale(1.08); box-shadow: 0 4px 15px rgba(66,185,131,0.4);\">Survolez pour animer</button>",
                values: "scale(), rotate(), translate(), skew() | durée + fonction de timing"
            }
        ]
    }
];

// 2. Sélecteurs CSS (Base, Combinateurs, Attributs)
const CSS_SELECTORS_CATEGORIES = [
    {
        id: "css-basic-selectors",
        name: "Sélecteurs Fondamentaux",
        icon: "🎯",
        items: [
            {
                name: "* (Sélecteur universel)",
                type: "Sélecteur",
                syntax: "* { box-sizing: border-box; }",
                desc: "Cible absolument tous les éléments du document HTML. Fréquemment utilisé pour les réinitialisations CSS (reset).",
                example: "* {\n  margin: 0;\n  padding: 0;\n  box-sizing: border-box;\n}",
                previewCss: "background: #16222f; padding: 12px; border-radius: 6px; color: #5ff5d0; font-family: monospace;",
                previewHtml: "* ➔ Applique la règle à chaque élément HTML",
                values: "Tous les éléments"
            },
            {
                name: ".classe (Sélecteur de classe)",
                type: "Sélecteur",
                syntax: ".nom-de-classe { color: #42b983; }",
                desc: "Cible tous les éléments possédant l'attribut class correspondant. Réutilisable à volonté sur plusieurs éléments.",
                example: ".btn-primary {\n  background-color: #42b983;\n  color: #10171f;\n}",
                previewCss: "background: #1e2b37; padding: 10px; border-radius: 6px;",
                previewHtml: "<span style=\"color:#42b983; font-weight:bold;\">&lt;div class=\"btn-primary\"&gt;</span>",
                values: "Préfixe avec un point (.)"
            },
            {
                name: "#id (Sélecteur d'identifiant)",
                type: "Sélecteur",
                syntax: "#identifiant-unique { ... }",
                desc: "Cible l'unique élément ayant cet attribut `id` dans toute la page HTML. Possède une spécificité très forte.",
                example: "#menu-principal {\n  position: fixed;\n  top: 0;\n}",
                previewCss: "background: #1e2b37; padding: 10px; border-radius: 6px;",
                previewHtml: "<span style=\"color:#00f0ff; font-weight:bold;\">&lt;nav id=\"menu-principal\"&gt;</span>",
                values: "Préfixe avec un dièse (#)"
            }
        ]
    },
    {
        id: "css-combinators",
        name: "Combinateurs de Relation",
        icon: "🔗",
        items: [
            {
                name: "A B (Descendant)",
                type: "Combinateur",
                syntax: "nav a { color: white; }",
                desc: "Cible tous les éléments B qui sont situés à l'intérieur de A (à n'importe quel niveau d'imbrication).",
                example: "nav ul li a {\n  text-decoration: none;\n}",
                previewCss: "background: #16222f; padding: 10px; border-radius: 6px; color: #bdc3c7;",
                previewHtml: "Cible tous les <code>&lt;a&gt;</code> imbriqués dans <code>&lt;nav&gt;</code>",
                values: "Séparé par un espace"
            },
            {
                name: "A > B (Enfant direct)",
                type: "Combinateur",
                syntax: "ul > li { list-style: square; }",
                desc: "Cible uniquement les éléments B qui sont des enfants immédiats (au 1er niveau) de l'élément parent A.",
                example: ".galerie > img {\n  border-radius: 8px;\n}",
                previewCss: "background: #16222f; padding: 10px; border-radius: 6px; color: #5ff5d0;",
                previewHtml: "Cible uniquement les enfants directs (1er niveau)",
                values: "Chevron supérieur (>)"
            },
            {
                name: "A + B (Frère adjacent)",
                type: "Combinateur",
                syntax: "h2 + p { font-size: 1.1rem; }",
                desc: "Cible l'élément B qui suit immédiatement l'élément A au même niveau hiérarchique.",
                example: "h3 + p {\n  margin-top: 4px;\n  color: #bdc3c7;\n}",
                previewCss: "background: #16222f; padding: 10px; border-radius: 6px; color: #e16219;",
                previewHtml: "Cible le premier paragraphe immédiatement après un h3",
                values: "Signe plus (+)"
            }
        ]
    },
    {
        id: "css-attribute-selectors",
        name: "Sélecteurs d'Attributs",
        icon: "🏷️",
        items: [
            {
                name: "[type='text'] (Égalité)",
                type: "Sélecteur d'attribut",
                syntax: "input[type='password'] { ... }",
                desc: "Cible les éléments ayant un attribut avec la valeur exacte spécifiée.",
                example: "input[type='submit'] {\n  background: #42b983;\n  cursor: pointer;\n}",
                previewCss: "background: #16222f; padding: 10px; border-radius: 6px; color: #5ff5d0;",
                previewHtml: "Cible spécifiquement <code>&lt;input type=\"password\"&gt;</code>",
                values: "[attribut='valeur']"
            },
            {
                name: "[href^='https'] (Début / Fin / Contient)",
                type: "Sélecteur avancé",
                syntax: "a[href^='https'] | a[href$='.pdf']",
                desc: "^= cible les valeurs débutant par un texte, $= celles finissant par, *= celles contenant la sous-chaîne.",
                example: "a[href^='https://'] {\n  color: #00f0ff; /* Liens sécurisés */\n}\na[href$='.pdf']::after {\n  content: ' 📄';\n}",
                previewCss: "background: #16222f; padding: 10px; border-radius: 6px; color: #00f0ff;",
                previewHtml: "a[href^='https'] ➔ Cible tous les liens externes sécurisés",
                values: "^= (débute), $= (finit), *= (contient)"
            }
        ]
    }
];

// 3. Pseudo-classes & Pseudo-éléments
const CSS_PSEUDO_CATEGORIES = [
    {
        id: "css-pseudo-states",
        name: "Pseudo-classes d'Interaction & d'État",
        icon: "⚡",
        items: [
            {
                name: ":hover",
                type: "Pseudo-classe",
                syntax: "element:hover { ... }",
                desc: "S'active lorsque le pointeur de la souris survole l'élément. Essentiel pour donner du retour visuel aux boutons et liens.",
                example: ".btn {\n  background: #42b983;\n  transition: 0.2s;\n}\n.btn:hover {\n  background: #00f0ff;\n}",
                previewCss: "text-align: center; padding: 10px;",
                previewHtml: "<button style=\"background:#42b983; color:#10171f; border:none; padding:8px 18px; border-radius:6px; font-weight:bold; cursor:pointer;\">Survolez-moi (:hover)</button>",
                values: "Tous éléments interactifs"
            },
            {
                name: ":focus & :focus-visible",
                type: "Pseudo-classe",
                syntax: "input:focus { outline: 2px solid #00f0ff; }",
                desc: "S'active quand l'élément reçoit le focus clavier (Touche Tab) ou clic de saisie. Crucial pour l'accessibilité.",
                example: "input:focus {\n  border-color: #00f0ff;\n  box-shadow: 0 0 10px rgba(0, 240, 255, 0.4);\n}",
                previewCss: "text-align: center; padding: 10px;",
                previewHtml: "<input type=\"text\" value=\"Champ avec :focus actif\" style=\"background:#0d1217; color:#fff; border:2px solid #00f0ff; padding:8px 14px; border-radius:6px; outline:none; box-shadow:0 0 12px rgba(0,240,255,0.4);\">",
                values: "Champs de formulaire, liens, boutons"
            },
            {
                name: ":disabled & :checked",
                type: "Pseudo-classe d'état",
                syntax: "button:disabled { opacity: 0.5; }\ninput:checked + label { color: #42b983; }",
                desc: "Ciblent les éléments de formulaire selon leur état actif/inactif ou coché.",
                example: "button:disabled {\n  cursor: not-allowed;\n  opacity: 0.5;\n}",
                previewCss: "display: flex; gap: 12px; justify-content: center; align-items: center;",
                previewHtml: "<button disabled style=\"background:#555; color:#aaa; border:none; padding:6px 14px; border-radius:4px; cursor:not-allowed;\">:disabled</button><label style=\"color:#42b983; font-weight:bold;\"><input type=\"checkbox\" checked style=\"accent-color:#42b983;\"> :checked</label>",
                values: "Éléments de formulaire"
            }
        ]
    },
    {
        id: "css-pseudo-structural",
        name: "Pseudo-classes Structurelles",
        icon: "🏗️",
        items: [
            {
                name: ":nth-child(n)",
                type: "Pseudo-classe structurelle",
                syntax: "li:nth-child(2n) { background: #16222f; }",
                desc: "Cible les éléments selon leur position ordonnée parmi leurs frères. Idéal pour colorer une ligne sur deux (`odd` / `even`).",
                example: "tr:nth-child(even) {\n  background-color: #1a252f;\n}",
                previewCss: "display: flex; flex-direction: column; gap: 4px; padding: 8px; background: #10171f; border-radius: 6px;",
                previewHtml: "<div style=\"background:#1a252f; padding:6px 10px; color:#5ff5d0;\">Ligne 1 (Impaire)</div><div style=\"background:#24374a; padding:6px 10px; color:#00f0ff;\">Ligne 2 (:nth-child(even))</div><div style=\"background:#1a252f; padding:6px 10px; color:#5ff5d0;\">Ligne 3 (Impaire)</div>",
                values: "even, odd, formule an+b, entier"
            },
            {
                name: ":not(selecteur)",
                type: "Pseudo-classe de négation",
                syntax: "button:not(.btn-danger) { ... }",
                desc: "Exclut les éléments correspondant au sélecteur passé en argument.",
                example: "p:not(.intro) {\n  color: #bdc3c7;\n}",
                previewCss: "background: #16222f; padding: 10px; border-radius: 6px; color: #5ff5d0;",
                previewHtml: ":not(.special) ➔ Cible tous les paragraphes sauf ceux ayant la classe .special",
                values: "Tout sélecteur CSS valide"
            },
            {
                name: ":root (Variables CSS)",
                type: "Pseudo-classe racine",
                syntax: ":root {\n  --primary-color: #42b983;\n}",
                desc: "Cible la racine du document. C'est l'emplacement standard pour déclarer des variables CSS globales (`--ma-var`).",
                example: ":root {\n  --accent: #00f0ff;\n  --bg-dark: #10171f;\n}\n.titre {\n  color: var(--accent);\n}",
                previewCss: "background: #16222f; padding: 12px; border-radius: 6px; color: #00f0ff; border-left: 3px solid #42b983;",
                previewHtml: "var(--accent) ➔ Utilisation d'une variable CSS globale",
                values: "Déclaration de variables CSS avec préfixe --"
            }
        ]
    },
    {
        id: "css-pseudo-elements",
        name: "Pseudo-éléments",
        icon: "🎭",
        items: [
            {
                name: "::before & ::after",
                type: "Pseudo-élément",
                syntax: "element::before { content: '★'; color: #00f0ff; }",
                desc: "Insère du contenu décoratif stylable avant ou après le contenu réel de l'élément sans alourdir le HTML. Nécessite `content: ''`.",
                example: ".titre::after {\n  content: '';\n  display: block;\n  width: 50px;\n  height: 3px;\n  background: #42b983;\n}",
                previewCss: "text-align: center; padding: 10px; background: #131c26; border-radius: 6px;",
                previewHtml: "<span style=\"color:#fff; font-weight:bold;\">★ Titre décoré par ::before et ::after ★</span>",
                values: "Nécessite la propriété content"
            },
            {
                name: "::placeholder & ::selection",
                type: "Pseudo-élément",
                syntax: "input::placeholder { color: #8899a6; }\n::selection { background: #42b983; }",
                desc: "::placeholder stylise le texte d'aide d'un champ. ::selection personnalise la couleur de surbrillance du texte surligné.",
                example: "::selection {\n  background: #00f0ff;\n  color: #10171f;\n}",
                previewCss: "background: #16222f; padding: 12px; border-radius: 6px; text-align: center;",
                previewHtml: "<span style=\"background:#00f0ff; color:#10171f; padding:2px 6px; font-weight:bold; border-radius:2px;\">Texte surligné avec ::selection</span>",
                values: "color, background, font-style"
            }
        ]
    }
];

// 4. Structure globale centralisée pour la page CSS
const CSS_COURSE_DATA = {
    prop: CSS_PROPERTIES_CATEGORIES,
    sel: CSS_SELECTORS_CATEGORIES,
    pseudo: CSS_PSEUDO_CATEGORIES
};