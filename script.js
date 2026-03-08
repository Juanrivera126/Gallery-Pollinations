// Variables globales
const container = document.getElementById('container');
const imageModal = document.getElementById('imageModal');
const modalImageContent = document.getElementById('modalImageContent');
const modalPromptText = document.getElementById('modalPromptText');
const btnDownloadImage = document.getElementById('btnDownloadImage');
const btnOpenImageTab = document.getElementById('btnOpenImageTab');
const btnToggleFeed = document.getElementById('btnToggleFeed');

let currentModalImageUrl = ""; 
let currentModalPrompt = ""; 
let currentEventSource = null;
let isFeedPaused = false;
let isGeneratingPrompts = false;
let generatedPrompts = [];
let promptIndex = 0;
let selectedStyle = "";
let feedInterval = null;
let userApiKey = "";
let feedStarted = false;
let customPromptMode = false;
let customPrompt = "";
let currentModel = "zimage"; // Modelo por defecto: Z-Image Turbo
let currentLanguage = "es"; // Idioma por defecto: Español

// Sistema de traducción
const translations = {
    es: {
        title: "Galería Pollinations creada por Juan Guillermo Rivera Berrío con tecnología Gemini 2.5",
        apiKeyPlaceholder: "Ingresa tu API Key...",
        getApiKey: "Obtener API Key",
        startGallery: "▶️ Iniciar Galería",
        pauseFeed: "Pausar Feed",
        resumeFeed: "Reanudar Feed",
        customPrompt: "✏️ Prompt Personalizado",
        autoPrompt: "🤖 Prompt Automático",
        styles: "🎨 Estilos",
        closeStyles: "✅ Cerrar Estilos",
        apiKey: "🔑 API Key",
        closeApiKey: "✅ Cerrar API Key",
        selectStyle: "🎨 Selecciona un estilo para las imágenes:",
        enterCustomPrompt: "Ingresa tu prompt personalizado:",
        customPromptPlaceholder: "Ejemplo: A serene mountain landscape at sunset with golden light...",
        download: "Descargar",
        openInTab: "Abrir en otra pestaña",
        generatingPrompts: "Generando Prompts...",
        apiKeyRequired: "⚠️ Por favor ingresa tu API Key primero",
        apiKeySaved: "✅ API Key guardada",
        startingGallery: "✅ Iniciando galería...",
        customPromptActivated: "✏️ Modo prompt personalizado activado",
        autoPromptActivated: "🤖 Modo prompt automático activado",
        selectStyleAndResume: "Selecciona un estilo y reanuda el feed",
        modifyApiKey: "Modifica tu API Key si es necesario",
        zimageActivated: "✅ Modelo Z-Image Turbo activado",
        fluxActivated: "✅ Modelo Flux Schnell activado",
        gptImageWarning: "⚠️ Modelo GPT Image: 80 imágenes por polen",
        enterPromptOrAuto: "⚠️ Ingresa un prompt personalizado o activa el modo automático",
        apiKeyDetected: "API Key detectada. Haz clic en \"Iniciar Galería\" para comenzar",
        welcome: "👋 Bienvenido! Ingresa tu API Key para comenzar",
        apiKeyConfigured: "API Key configurada correctamente",
        configureApiKey: "Configura tu API Key para generar imágenes"
    },
    en: {
        title: "Pollinations Gallery created by Juan Guillermo Rivera Berrío with Gemini 2.5 technology",
        apiKeyPlaceholder: "Enter your API Key...",
        getApiKey: "Get API Key",
        startGallery: "▶️ Start Gallery",
        pauseFeed: "Pause Feed",
        resumeFeed: "Resume Feed",
        customPrompt: "✏️ Custom Prompt",
        autoPrompt: "🤖 Auto Prompt",
        styles: "🎨 Styles",
        closeStyles: "✅ Close Styles",
        apiKey: "🔑 API Key",
        closeApiKey: "✅ Close API Key",
        selectStyle: "🎨 Select a style for the images:",
        enterCustomPrompt: "Enter your custom prompt:",
        customPromptPlaceholder: "Example: A serene mountain landscape at sunset with golden light...",
        download: "Download",
        openInTab: "Open in new tab",
        generatingPrompts: "Generating Prompts...",
        apiKeyRequired: "⚠️ Please enter your API Key first",
        apiKeySaved: "✅ API Key saved",
        startingGallery: "✅ Starting gallery...",
        customPromptActivated: "✏️ Custom prompt mode activated",
        autoPromptActivated: "🤖 Auto prompt mode activated",
        selectStyleAndResume: "Select a style and resume the feed",
        modifyApiKey: "Modify your API Key if necessary",
        zimageActivated: "✅ Z-Image Turbo model activated",
        fluxActivated: "✅ Flux Schnell model activated",
        gptImageWarning: "⚠️ GPT Image model: 80 images per pollen",
        enterPromptOrAuto: "⚠️ Enter a custom prompt or activate auto mode",
        apiKeyDetected: "API Key detected. Click \"Start Gallery\" to begin",
        welcome: "👋 Welcome! Enter your API Key to start",
        apiKeyConfigured: "API Key configured successfully",
        configureApiKey: "Configure your API Key to generate images"
    },
    fr: {
        title: "Galerie Pollinations créée par Juan Guillermo Rivera Berrío avec la technologie Gemini 2.5",
        apiKeyPlaceholder: "Entrez votre clé API...",
        getApiKey: "Obtenir la clé API",
        startGallery: "▶️ Démarrer la galerie",
        pauseFeed: "Mettre en pause",
        resumeFeed: "Reprendre",
        customPrompt: "✏️ Prompt personnalisé",
        autoPrompt: "🤖 Prompt automatique",
        styles: "🎨 Styles",
        closeStyles: "✅ Fermer les styles",
        apiKey: "🔑 Clé API",
        closeApiKey: "✅ Fermer la clé API",
        selectStyle: "🎨 Sélectionnez un style pour les images:",
        enterCustomPrompt: "Entrez votre prompt personnalisé:",
        customPromptPlaceholder: "Exemple: Un paysage de montagne serein au coucher du soleil avec une lumière dorée...",
        download: "Télécharger",
        openInTab: "Ouvrir dans un nouvel onglet",
        generatingPrompts: "Génération de prompts...",
        apiKeyRequired: "⚠️ Veuillez d'abord entrer votre clé API",
        apiKeySaved: "✅ Clé API enregistrée",
        startingGallery: "✅ Démarrage de la galerie...",
        customPromptActivated: "✏️ Mode prompt personnalisé activé",
        autoPromptActivated: "🤖 Mode prompt automatique activé",
        selectStyleAndResume: "Sélectionnez un style et reprenez le flux",
        modifyApiKey: "Modifiez votre clé API si nécessaire",
        zimageActivated: "✅ Modèle Z-Image Turbo activé",
        fluxActivated: "✅ Modèle Flux Schnell activé",
        gptImageWarning: "⚠️ Modèle GPT Image: 80 images par pollen",
        enterPromptOrAuto: "⚠️ Entrez un prompt personnalisé ou activez le mode automatique",
        apiKeyDetected: "Clé API détectée. Cliquez sur \"Démarrer la galerie\" pour commencer",
        welcome: "👋 Bienvenue! Entrez votre clé API pour commencer",
        apiKeyConfigured: "Clé API configurée avec succès",
        configureApiKey: "Configurez votre clé API pour générer des images"
    }
};

// Función para traducir la interfaz
function translateUI() {
    const lang = currentLanguage;
    const t = translations[lang];
    
    // Traducir elementos con data-i18n
    document.querySelectorAll('[data-i18n]').forEach(element => {
        const key = element.getAttribute('data-i18n');
        if (t[key]) {
            if (element.tagName === 'INPUT' || element.tagName === 'TEXTAREA') {
                element.value = t[key];
            } else {
                element.textContent = t[key];
            }
        }
    });
    
    // Traducir placeholders
    document.querySelectorAll('[data-i18n-placeholder]').forEach(element => {
        const key = element.getAttribute('data-i18n-placeholder');
        if (t[key]) {
            element.placeholder = t[key];
        }
    });
}

// ========== IMPLEMENTACIÓN BYOP (Bring Your Own Pollen) ==========

// Función para obtener la API key del usuario
function getUserApiKey() {
    const input = document.getElementById('apiKeyInput');
    const inputKey = input?.value.trim();
    
    if (inputKey) {
        userApiKey = inputKey;
        return userApiKey;
    }
    
    if (!userApiKey) {
        userApiKey = localStorage.getItem('pollinations_api_key') || '';
    }
    
    return userApiKey;
}

// Función para guardar la API key
function saveApiKey(apiKey) {
    const trimmedKey = apiKey.trim();
    userApiKey = trimmedKey;
    localStorage.setItem('pollinations_api_key', trimmedKey);
    
    const input = document.getElementById('apiKeyInput');
    if (input) {
        input.value = trimmedKey;
    }
}

// Capturar API key del hash de la URL al regresar de la autorización
document.addEventListener('DOMContentLoaded', () => {
    // Cargar idioma guardado
    const savedLanguage = localStorage.getItem('pollinations_language') || 'es';
    currentLanguage = savedLanguage;
    document.getElementById('languageSelect').value = savedLanguage;
    translateUI();
    
    const hashParams = new URLSearchParams(window.location.hash.slice(1));
    const apiKey = hashParams.get('api_key');

    if (apiKey) {
        saveApiKey(apiKey);
        window.history.replaceState(null, null, window.location.pathname + window.location.search);
        console.log('✅ API Key obtenida con éxito');
        showNotification(translations[currentLanguage].apiKeyConfigured, 'success');
    } else {
        const savedKey = localStorage.getItem('pollinations_api_key') || '';
        if (savedKey) {
            const input = document.getElementById('apiKeyInput');
            if (input) {
                input.value = savedKey;
            }
            userApiKey = savedKey;
        }
    }
});

// Función para iniciar el flujo de autorización
function startAuthFlow() {
    const redirectUrl = window.location.href.split('#')[0];
    window.location.href = `https://enter.pollinations.ai/authorize?redirect_url=${encodeURIComponent(redirectUrl)}`;
}

// Función para mostrar notificaciones
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 80px;
        right: 20px;
        padding: 15px 20px;
        background: ${type === 'success' ? '#28a745' : type === 'error' ? '#dc3545' : '#007bff'};
        color: white;
        border-radius: 5px;
        box-shadow: 0 4px 8px rgba(0,0,0,0.2);
        z-index: 10000;
        font-size: 14px;
        animation: slideIn 0.3s ease-out;
    `;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease-out';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// ========== FIN IMPLEMENTACIÓN BYOP ==========

function extractPromptFromUrl(imageUrl) {
    const promptPrefix = "https://enter.pollinations.ai/api/generate/image/";
    let promptText = "Prompt no disponible.";
    if (imageUrl && imageUrl.startsWith(promptPrefix)) {
        try {
            const urlWithoutParams = imageUrl.split('?')[0];
            promptText = decodeURIComponent(urlWithoutParams.substring(promptPrefix.length).replace(/\+/g, ' '));
        } catch (e) {
            console.error("Error decodificando el prompt:", e);
            promptText = imageUrl.substring(promptPrefix.length).split('?')[0]; 
        }
    }
    return promptText;
}

// Generar prompts usando la API de Pollinations con modelo gemini-fast
async function generateImagePrompts(count) {
    if (customPromptMode && customPrompt.trim() !== "") {
        const basePrompt = customPrompt.trim();
        const promptWithStyle = selectedStyle 
            ? `${basePrompt}, ${selectedStyle}` 
            : basePrompt;
        return Array(count).fill(promptWithStyle);
    }
    
    const apiKey = getUserApiKey();
    
    if (!apiKey) {
        console.warn('No hay API key configurada');
        showNotification(translations[currentLanguage].configureApiKey, 'error');
        return generateAdvancedPrompts(count);
    }
    
    const url = 'https://text.pollinations.ai/openai/v1/chat/completions';
    const randomSeed = Math.floor(Math.random() * 1000000);
    
    // Instrucción de idioma para los prompts
    let languageInstruction = '';
    if (currentLanguage === 'es') {
        languageInstruction = 'Generate prompts in Spanish. ';
    } else if (currentLanguage === 'fr') {
        languageInstruction = 'Generate prompts in French. ';
    } else {
        languageInstruction = 'Generate prompts in English. ';
    }
    
    // Instrucción de estilo más fuerte
    const styleInstruction = selectedStyle 
        ? `IMPORTANT: ALL prompts MUST include this exact style at the end: "${selectedStyle}". ` 
        : '';
    
    const systemPrompt = `${languageInstruction}${styleInstruction}Generate ${count} completely different and unique image prompts. Each must be TOTALLY DIFFERENT from the others.

Rules:
- NO repetition of concepts, subjects, or scenes
- Mix unexpected elements
- Be specific and detailed
- 10-20 words each
- One per line, no numbers
${selectedStyle ? `- MANDATORY: End each prompt with: ${selectedStyle}` : ''}

Generate ${count} unique prompts:`;

    try {
        const response = await fetch(url, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${apiKey}`
            },
            body: JSON.stringify({
                model: 'gemini-search',
                messages: [{ role: 'user', content: systemPrompt }],
                temperature: 1.5,
                top_p: 0.98,
                seed: randomSeed
            })
        });

        if (!response.ok) {
            console.error(`Error ${response.status}: No se pudieron generar prompts con IA`);
            throw new Error(`Error ${response.status}`);
        }

        const data = await response.json();
        const generatedText = data.choices?.[0]?.message?.content || '';
        
        console.log('Respuesta de IA:', generatedText);
        
        // Detectar mensajes de error o avisos de la API
        const errorPatterns = [
            /pollinations.*deprecated/i,
            /important notice/i,
            /api.*depolated/i,
            /authenticated users/i,
            /legacy.*api/i,
            /note:.*anonymous/i,
            /enter\.pollinations\.ai/i
        ];
        
        const hasError = errorPatterns.some(pattern => pattern.test(generatedText));
        
        if (hasError) {
            console.warn('API devolvió mensaje de error, usando generación avanzada');
            return generateAdvancedPrompts(count);
        }
        
        let prompts = generatedText
            .split('\n')
            .map(p => p.trim())
            .filter(p => p.length > 10 && !p.match(/^\d+[\.\):\-\*]/))
            .slice(0, count);
        
        // GARANTIZAR que el estilo se agregue a cada prompt
        if (selectedStyle) {
            prompts = prompts.map(prompt => {
                // Si el prompt ya contiene el estilo, no lo duplicamos
                if (prompt.toLowerCase().includes(selectedStyle.toLowerCase().split(',')[0])) {
                    return prompt;
                }
                // Agregar el estilo al final del prompt
                return `${prompt}, ${selectedStyle}`;
            });
            console.log('Prompts con estilo aplicado:', prompts);
        }
        
        if (prompts.length < count) {
            console.warn('Pocos prompts generados, usando generación avanzada');
            return generateAdvancedPrompts(count);
        }
        
        return prompts;
    } catch (error) {
        console.error('Error generando prompts:', error);
        return generateAdvancedPrompts(count);
    }
}

// Sistema de generación avanzado con máxima variedad
function generateAdvancedPrompts(count) {
    const categories = {
        subjects: [
            "elderly woman", "young child", "street musician", "astronaut", "chef", "dancer", "scientist", "warrior",
            "monk", "pirate", "witch", "robot", "alien", "mermaid", "centaur", "phoenix", "griffin", "sphinx",
            "elephant", "wolf", "eagle", "whale", "butterfly", "octopus", "peacock", "tiger", "owl", "fox",
            "deer", "raven", "snake", "bear", "lion", "dolphin", "hummingbird", "chameleon", "jellyfish", "mantis",
            "vintage car", "hot air balloon", "sailing ship", "lighthouse", "windmill", "carousel", "telescope",
            "hourglass", "compass", "pocket watch", "music box", "typewriter", "gramophone", "lantern", "mirror",
            "abandoned mansion", "secret garden", "hidden cave", "ancient ruins", "modern skyscraper", "village square",
            "train station", "library", "observatory", "greenhouse", "workshop", "marketplace", "cathedral", "pagoda",
            "waterfall", "volcano", "geyser", "canyon", "glacier", "sand dunes", "coral reef", "mangrove forest",
            "bamboo grove", "cherry blossom tree", "giant sequoia", "mushroom circle", "moss garden", "rock formation",
            "portal", "vortex", "constellation", "nebula", "black hole", "time rift", "dimension gate", "energy sphere"
        ],
        actions: [
            "dancing in", "sleeping under", "reading beside", "painting", "playing music near", "meditating in",
            "flying over", "swimming through", "climbing up", "falling from", "emerging from", "dissolving into",
            "transforming within", "reflecting in", "glowing within", "floating above", "sinking below", "spinning around",
            "melting into", "freezing in", "burning through", "growing from", "shrinking in", "expanding across",
            "weaving through", "carving into", "building within", "destroying", "creating", "discovering",
            "exploring", "guarding", "hunting in", "hiding in", "celebrating in", "mourning in", "dreaming of",
            "remembering", "forgetting", "watching", "listening to", "touching", "tasting", "smelling",
            "running through", "walking in", "standing on", "sitting by", "lying under", "leaning against",
            "reaching for", "grasping", "releasing", "holding", "carrying", "throwing", "catching",
            "opening", "closing", "entering", "exiting", "ascending", "descending", "circling", "spiraling"
        ],
        environments: [
            "misty morning", "stormy night", "golden hour", "blue hour", "midnight", "high noon", "twilight", "dawn",
            "foggy evening", "rainy afternoon", "snowy day", "sunny morning", "cloudy sky", "clear night",
            "desert heat", "arctic cold", "tropical humidity", "mountain air", "ocean breeze", "forest shade",
            "urban chaos", "rural peace", "suburban quiet", "industrial noise", "natural silence", "cosmic void",
            "underwater depth", "underground darkness", "aerial height", "ground level", "rooftop view", "basement shadow",
            "neon glow", "candlelight", "moonlight", "sunlight", "starlight", "firelight", "electric light", "bioluminescence",
            "rainbow colors", "monochrome tones", "sepia warmth", "cool blues", "warm oranges", "vibrant reds", "deep purples",
            "soft pastels", "harsh contrasts", "subtle gradients", "bold patterns", "delicate textures", "rough surfaces",
            "smooth reflections", "distorted mirrors", "clear glass", "frosted ice", "liquid metal", "solid stone",
            "flowing fabric", "rigid structure", "organic forms", "geometric shapes", "chaotic arrangement", "ordered symmetry",
            "minimal space", "crowded scene", "empty void", "full frame", "negative space", "positive energy",
            "dark mood", "light atmosphere", "mysterious aura", "cheerful vibe", "melancholic tone", "energetic feel",
            "calm serenity", "intense drama", "subtle elegance", "bold statement", "quiet whisper", "loud proclamation"
        ],
        elements: [
            "with floating particles", "with falling leaves", "with rising smoke", "with flowing water", "with drifting clouds",
            "with scattered petals", "with swirling dust", "with dancing flames", "with melting ice", "with growing vines",
            "with flying birds", "with swimming fish", "with crawling insects", "with blooming flowers", "with wilting plants",
            "with shining crystals", "with glowing gems", "with sparkling diamonds", "with rusting metal", "with weathered wood",
            "with cracked stone", "with smooth marble", "with rough concrete", "with soft silk", "with coarse burlap",
            "with transparent glass", "with opaque walls", "with reflective surfaces", "with absorbing shadows", "with emitting light",
            "with ancient symbols", "with modern technology", "with natural patterns", "with artificial designs", "with random chaos",
            "with perfect order", "with broken pieces", "with whole forms", "with empty spaces", "with filled areas",
            "with sharp edges", "with round curves", "with straight lines", "with wavy patterns", "with spiral motifs",
            "with layered depth", "with flat planes", "with three dimensions", "with two dimensions", "with abstract concepts",
            "with realistic details", "with stylized forms", "with exaggerated features", "with minimized elements", "with balanced composition"
        ],
        lighting: [
            "bathed in amber light", "illuminated by violet rays", "shadowed by crimson darkness", "highlighted with emerald glow",
            "backlit by sapphire radiance", "side-lit with golden beams", "top-lit by silver moonbeams", "under-lit with ruby fire",
            "rim-lit with turquoise aura", "spot-lit by jade spotlight", "diffused through pearl mist", "filtered through coral haze",
            "reflected in obsidian surface", "refracted through diamond prism", "scattered by opal dust", "absorbed by onyx void",
            "emanating magenta energy", "radiating cyan waves", "pulsing with indigo rhythm", "flickering with chartreuse sparks",
            "glimmering with bronze sheen", "shimmering with platinum luster", "gleaming with copper tones", "glinting with brass accents",
            "dappled with lime patterns", "mottled with rust textures", "streaked with lavender lines", "striped with mint bands",
            "spotted with peach dots", "speckled with teal flecks", "marbled with cream swirls", "veined with burgundy threads",
            "tinged with salmon hues", "tinted with periwinkle shades", "washed with mauve tones", "stained with ochre marks"
        ]
    };
    
    const prompts = [];
    const usedPrompts = new Set();
    let attempts = 0;
    const maxAttempts = count * 10;
    
    while (prompts.length < count && attempts < maxAttempts) {
        attempts++;
        
        const subject = categories.subjects[Math.floor(Math.random() * categories.subjects.length)];
        const action = categories.actions[Math.floor(Math.random() * categories.actions.length)];
        const environment = categories.environments[Math.floor(Math.random() * categories.environments.length)];
        const element = categories.elements[Math.floor(Math.random() * categories.elements.length)];
        const lighting = categories.lighting[Math.floor(Math.random() * categories.lighting.length)];
        
        let prompt;
        const structure = Math.floor(Math.random() * 4);
        
        switch(structure) {
            case 0:
                prompt = `${subject} ${action} ${environment} ${element} ${lighting}`;
                break;
            case 1:
                prompt = `${subject} ${element} ${action} ${environment}, ${lighting}`;
                break;
            case 2:
                prompt = `${environment} scene with ${subject} ${action}, ${element}, ${lighting}`;
                break;
            case 3:
                prompt = `${lighting}, ${subject} ${action} ${environment} ${element}`;
                break;
        }
        
        if (selectedStyle) {
            prompt += `, ${selectedStyle}`;
        }
        
        if (!usedPrompts.has(prompt)) {
            usedPrompts.add(prompt);
            prompts.push(prompt);
        }
    }
    
    return prompts;
}

function displayModal(imageUrl, originalPrompt) {
    currentModalImageUrl = imageUrl;
    currentModalPrompt = originalPrompt; 
    
    modalImageContent.src = imageUrl;
    modalPromptText.textContent = originalPrompt;
    imageModal.style.display = 'flex';
}

function closeModal() {
    imageModal.style.display = 'none';
    modalImageContent.src = ""; 
    modalPromptText.textContent = ""; 
    currentModalImageUrl = "";
    currentModalPrompt = "";
}

function loadImage(data) {
    const imageWrapper = document.createElement('div');
    imageWrapper.className = 'image';
    
    const img = document.createElement('img');
    img.src = data.imageURL;
    img.alt = "Imagen generada por IA";

    const promptText = extractPromptFromUrl(data.imageURL);

    imageWrapper.dataset.imageUrl = data.imageURL;
    imageWrapper.dataset.prompt = promptText;

    imageWrapper.appendChild(img); 
    
    if (container.children.length > 200) {
        container.removeChild(container.firstElementChild);
    }
    container.appendChild(imageWrapper);

    imageWrapper.addEventListener('click', () => {
        displayModal(
            imageWrapper.dataset.imageUrl,
            imageWrapper.dataset.prompt
        );
    });
}

// Generar imagen desde prompt
async function generateImageFromPrompt(prompt) {
    const seed = Math.floor(Math.random() * 4000) + 1000;
    const apiKey = getUserApiKey();
    
    if (!apiKey) {
        console.warn('No hay API key configurada para generar imágenes');
        return;
    }
    
    const imageURL = `https://enter.pollinations.ai/api/generate/image/${encodeURIComponent(prompt)}?key=${apiKey}&model=${currentModel}&seed=${seed}`;
    
    loadImage({ imageURL });
}

// Event listeners para el modal
modalImageContent.addEventListener('click', () => {
    closeModal();
});

imageModal.addEventListener('click', (event) => {
    if (event.target === imageModal) {
        closeModal();
    }
});

btnDownloadImage.addEventListener('click', async () => {
    if (!currentModalImageUrl) return;

    try {
        const response = await fetch(currentModalImageUrl);
        if (!response.ok) {
            console.error(`Error al obtener la imagen: ${response.status}`);
            alert("No se pudo iniciar la descarga directa. Intentando abrir en una nueva pestaña para descarga manual.");
            window.open(currentModalImageUrl, '_blank');
            return;
        }
        const blob = await response.blob();
        const objectUrl = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = objectUrl;

        let filename = "pollinations_image.jpg"; 
        if (currentModalPrompt && currentModalPrompt !== "Prompt no disponible.") {
            filename = currentModalPrompt.toLowerCase()
                                     .replace(/[^a-z0-9\s-]/g, '') 
                                     .replace(/\s+/g, '_') 
                                     .substring(0, 50) + ".jpg"; 
            if (filename === ".jpg" || filename.length <= 4) filename = "pollinations_image.jpg";
        }
        
        link.download = filename;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(objectUrl);

    } catch (error) {
        console.error("Error al procesar la descarga:", error);
        alert("Ocurrió un error al intentar descargar la imagen. Por favor, intente abrirla en una nueva pestaña y guardarla manualmente.");
        if (!currentModalImageUrl.startsWith('blob:')) {
             window.open(currentModalImageUrl, '_blank');
        }
    }
});

btnOpenImageTab.addEventListener('click', () => {
    if (currentModalImageUrl) {
        window.open(currentModalImageUrl, '_blank');
    }
});

function startFeed() {
    if (feedInterval) {
        console.log("El feed ya está activo.");
        return;
    }
    console.log('Iniciando feed...');
    
    const existingErrorMsg = container.querySelector('.error-message-feed');
    if (existingErrorMsg) existingErrorMsg.remove();

    // Ocultar selector de estilos al reanudar
    const styleContainer = document.getElementById('styleSelectorContainer');
    const btnStyles = document.getElementById('btnShowStyles');
    if (styleContainer.classList.contains('visible')) {
        styleContainer.classList.remove('visible');
        btnStyles.textContent = '🎨 Estilos';
        btnStyles.classList.remove('active');
    }
    
    // Ocultar controles de API key al reanudar
    const apiKeySection = document.getElementById('apiKeySection');
    const btnApiKey = document.getElementById('btnShowApiKey');
    if (!apiKeySection.classList.contains('hidden')) {
        apiKeySection.classList.add('hidden');
        btnApiKey.textContent = '🔑 API Key';
        btnApiKey.classList.remove('active');
    }
    
    // Desactivar botones durante la generación
    btnStyles.disabled = true;
    document.getElementById('btnTogglePrompt').disabled = true;
    btnApiKey.disabled = true;
    document.getElementById('btnModelZImage').disabled = true;
    document.getElementById('btnModelFlux').disabled = true;
    document.getElementById('btnModelGPT').disabled = true;

    // Generar prompts iniciales
    if (!isGeneratingPrompts && generatedPrompts.length === 0) {
        isGeneratingPrompts = true;
        
        const generatingMsg = document.createElement('p');
        generatingMsg.className = 'generating-prompts-message';
        generatingMsg.textContent = "Generando Prompts...";
        generatingMsg.style.textAlign = "center";
        generatingMsg.style.color = "#4F46E5";
        generatingMsg.style.marginTop = "20px";
        generatingMsg.style.fontSize = "1.2em";
        generatingMsg.style.fontWeight = "600";
        generatingMsg.style.width = "100%";
        container.prepend(generatingMsg);

        generateImagePrompts(4).then(prompts => {
            generatedPrompts = prompts;
            promptIndex = 0;
            isGeneratingPrompts = false;
            
            const msg = container.querySelector('.generating-prompts-message');
            if (msg) msg.remove();
            
            prompts.forEach(prompt => {
                generateImageFromPrompt(prompt);
            });
            
            setTimeout(() => {
                generateImagePrompts(8).then(newPrompts => {
                    generatedPrompts = [...generatedPrompts, ...newPrompts];
                });
            }, 2000);
        });
    }

    feedInterval = setInterval(() => {
        if (isFeedPaused) {
            clearInterval(feedInterval);
            feedInterval = null;
            return;
        }
        
        if (generatedPrompts.length > 0) {
            const prompt = generatedPrompts[promptIndex % generatedPrompts.length];
            generateImageFromPrompt(prompt);
            promptIndex++;
            
            if (promptIndex % 10 === 0) {
                generateImagePrompts(8).then(newPrompts => {
                    generatedPrompts = [...generatedPrompts, ...newPrompts];
                });
            }
        }
    }, 5000);

    btnToggleFeed.textContent = translations[currentLanguage].pauseFeed;
    btnToggleFeed.classList.remove('paused');
    isFeedPaused = false;
}

function pauseFeed() {
    if (feedInterval) {
        clearInterval(feedInterval);
        feedInterval = null;
    }
    console.log('Feed pausado.');
    btnToggleFeed.textContent = translations[currentLanguage].resumeFeed;
    btnToggleFeed.classList.add('paused');
    isFeedPaused = true;
    
    // Reactivar botones cuando se pausa
    document.getElementById('btnShowStyles').disabled = false;
    document.getElementById('btnTogglePrompt').disabled = false;
    document.getElementById('btnShowApiKey').disabled = false;
    document.getElementById('btnModelZImage').disabled = false;
    document.getElementById('btnModelFlux').disabled = false;
    document.getElementById('btnModelGPT').disabled = false;
}

// Función para cambiar el modelo activo
function setActiveModel(model) {
    currentModel = model;
    
    // Actualizar estilos de botones
    const btnZImage = document.getElementById('btnModelZImage');
    const btnFlux = document.getElementById('btnModelFlux');
    const btnGPT = document.getElementById('btnModelGPT');
    
    btnZImage.classList.remove('active');
    btnFlux.classList.remove('active');
    btnGPT.classList.remove('active');
    
    if (model === 'zimage') {
        btnZImage.classList.add('active');
        showNotification(translations[currentLanguage].zimageActivated, 'success');
    } else if (model === 'flux') {
        btnFlux.classList.add('active');
        showNotification(translations[currentLanguage].fluxActivated, 'success');
    } else if (model === 'gptimage') {
        btnGPT.classList.add('active');
        showNotification(translations[currentLanguage].gptImageWarning, 'info');
    }
    
    // Limpiar prompts para regenerar con nuevo modelo
    generatedPrompts = [];
    promptIndex = 0;
}

// Event listener para el botón de Iniciar
document.getElementById('btnStartFeed').addEventListener('click', () => {
    const apiKey = getUserApiKey();
    
    if (!apiKey) {
        showNotification(translations[currentLanguage].apiKeyRequired, 'error');
        document.getElementById('apiKeyInput').focus();
        return;
    }
    
    saveApiKey(apiKey);
    document.getElementById('apiKeySection').classList.add('hidden');
    
    feedStarted = true;
    document.getElementById('btnStartFeed').style.display = 'none';
    document.getElementById('btnToggleFeed').style.display = 'inline-block';
    document.getElementById('btnTogglePrompt').style.display = 'inline-block';
    document.getElementById('btnShowStyles').style.display = 'inline-block';
    document.getElementById('btnShowApiKey').style.display = 'inline-block';
    document.querySelector('.model-buttons').style.display = 'flex';
    
    showNotification(translations[currentLanguage].startingGallery, 'success');
    startFeed();
});

// Event listener para el botón de pausar/reanudar
btnToggleFeed.addEventListener('click', () => {
    if (isFeedPaused) {
        if (customPromptMode) {
            const promptInput = document.getElementById('customPromptInput').value.trim();
            if (promptInput) {
                customPrompt = promptInput;
            } else {
                showNotification(translations[currentLanguage].enterPromptOrAuto, 'error');
                return;
            }
        }
        
        // El estilo ya está actualizado por el event listener del selector
        // Solo limpiamos prompts si hay un cambio
        if (generatedPrompts.length === 0) {
            generatedPrompts = [];
            promptIndex = 0;
        }
        
        startFeed();
    } else {
        pauseFeed();
    }
});

// Event listener para el botón de toggle prompt
document.getElementById('btnTogglePrompt').addEventListener('click', () => {
    customPromptMode = !customPromptMode;
    const btn = document.getElementById('btnTogglePrompt');
    const container = document.getElementById('customPromptContainer');
    
    if (customPromptMode) {
        btn.textContent = '🤖 Prompt Automático';
        btn.classList.add('auto-mode');
        container.classList.add('visible');
        showNotification('✏️ Modo prompt personalizado activado', 'info');
    } else {
        btn.textContent = '✏️ Prompt Personalizado';
        btn.classList.remove('auto-mode');
        container.classList.remove('visible');
        customPrompt = "";
        showNotification('🤖 Modo prompt automático activado', 'info');
    }
    
    generatedPrompts = [];
    promptIndex = 0;
});

// Event listener para el selector de estilos
document.getElementById('styleSelect').addEventListener('change', (e) => {
    selectedStyle = e.target.value;
    console.log('Estilo seleccionado:', selectedStyle);
    
    // Limpiar prompts para regenerar con el nuevo estilo
    generatedPrompts = [];
    promptIndex = 0;
    
    if (selectedStyle) {
        showNotification(`✅ Estilo "${e.target.options[e.target.selectedIndex].text}" seleccionado`, 'success');
    } else {
        showNotification('✅ Modo aleatorio activado', 'success');
    }
});

// Event listener para el botón de mostrar/ocultar estilos
document.getElementById('btnShowStyles').addEventListener('click', () => {
    const styleContainer = document.getElementById('styleSelectorContainer');
    const btn = document.getElementById('btnShowStyles');
    
    if (styleContainer.classList.contains('visible')) {
        styleContainer.classList.remove('visible');
        btn.textContent = translations[currentLanguage].styles;
        btn.classList.remove('active');
    } else {
        styleContainer.classList.add('visible');
        btn.textContent = translations[currentLanguage].closeStyles;
        btn.classList.add('active');
        showNotification(translations[currentLanguage].selectStyleAndResume, 'info');
    }
});

// Event listener para el botón de mostrar/ocultar API key
document.getElementById('btnShowApiKey').addEventListener('click', () => {
    const apiKeySection = document.getElementById('apiKeySection');
    const btn = document.getElementById('btnShowApiKey');
    
    if (apiKeySection.classList.contains('hidden')) {
        apiKeySection.classList.remove('hidden');
        btn.textContent = translations[currentLanguage].closeApiKey;
        btn.classList.add('active');
        showNotification(translations[currentLanguage].modifyApiKey, 'info');
    } else {
        apiKeySection.classList.add('hidden');
        btn.textContent = translations[currentLanguage].apiKey;
        btn.classList.remove('active');
    }
});

// Event listeners para los botones de modelo
document.getElementById('btnModelZImage').addEventListener('click', () => {
    setActiveModel('zimage');
});

document.getElementById('btnModelFlux').addEventListener('click', () => {
    setActiveModel('flux');
});

document.getElementById('btnModelGPT').addEventListener('click', () => {
    setActiveModel('gptimage');
});

// Event listener para el selector de idiomas
document.getElementById('languageSelect').addEventListener('change', (e) => {
    currentLanguage = e.target.value;
    localStorage.setItem('pollinations_language', currentLanguage);
    translateUI();
    
    // Limpiar prompts para regenerar en el nuevo idioma
    generatedPrompts = [];
    promptIndex = 0;
});

// Event listener para el botón de configurar API Key
document.getElementById('btnGetApiKey').addEventListener('click', () => {
    startAuthFlow();
});

// Event listeners para el input de API key
document.getElementById('apiKeyInput').addEventListener('input', (e) => {
    const apiKey = e.target.value.trim();
    if (apiKey && apiKey.length > 5) {
        userApiKey = apiKey;
    }
});

document.getElementById('apiKeyInput').addEventListener('blur', (e) => {
    const apiKey = e.target.value.trim();
    if (apiKey) {
        saveApiKey(apiKey);
        showNotification(translations[currentLanguage].apiKeySaved, 'success');
    }
});

document.getElementById('apiKeyInput').addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        const apiKey = e.target.value.trim();
        if (apiKey) {
            saveApiKey(apiKey);
            showNotification(translations[currentLanguage].apiKeySaved, 'success');
            e.target.blur();
            
            if (!feedStarted) {
                document.getElementById('btnStartFeed').click();
            }
        }
    }
});

// Verificar si hay API key al iniciar
const savedKey = getUserApiKey();
if (savedKey) {
    showNotification(translations[currentLanguage].apiKeyDetected, 'info');
} else {
    showNotification(translations[currentLanguage].welcome, 'info');
}
