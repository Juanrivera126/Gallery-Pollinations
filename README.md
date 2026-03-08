# 🎨 Galería Pollinations - Generador de Imágenes con IA

Una aplicación web interactiva que genera imágenes artísticas únicas utilizando la API de [Pollinations.ai](https://pollinations.ai/) con tres modelos de IA: Z-Image Turbo, Flux Schnell y GPT Image. Crea galerías infinitas con prompts generados por IA o personalizados, con más de 50 estilos artísticos para elegir y soporte multiidioma.

![Galería Pollinations](https://img.shields.io/badge/Pollinations-AI%20Gallery-purple?style=for-the-badge)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)

## ✨ Características Principales

### 🌍 Soporte Multiidioma
- **3 idiomas disponibles**: Español (por defecto), Inglés y Francés
- **Traducción completa**: Interfaz, notificaciones y prompts generados
- **Persistencia**: El idioma seleccionado se guarda automáticamente
- **Prompts localizados**: La IA genera prompts en el idioma seleccionado

### 🤖 Generación Inteligente de Prompts
- **IA Creativa**: Utiliza Gemini Fast para generar prompts únicos y originales
- **Sistema Combinatorio**: Más de 5 mil millones de combinaciones posibles
- **Sin Repeticiones**: Algoritmo que evita prompts duplicados
- **Variedad Masiva**: 80+ sujetos, 70+ acciones, 100+ ambientes, 60+ elementos, 40+ iluminaciones
- **Multiidioma**: Genera prompts en español, inglés o francés según tu preferencia

### 🖼️ Tres Modelos de Generación
- **Z-Image Turbo** (por defecto): Generación rápida y eficiente
- **Flux Schnell**: Modelo equilibrado de alta calidad
- **GPT Image**: Máxima calidad artística (80 imágenes por polen)
- **Cambio Instantáneo**: Alterna entre modelos con un solo clic durante la pausa
- **Notificaciones**: Advertencias sobre límites de uso

### 🎨 50 Estilos Artísticos
Selector dropdown con amplia variedad de estilos:
- **Fotografía**: Realista, Fotográfico, Tilt-Shift, Doble Exposición, Larga Exposición
- **Animación**: Pixar, Cartoon 3D, Anime, Claymation, Pixel Art
- **Pintura**: Acuarela, Óleo, Impresionista, Expresionista, Puntillismo, Renacimiento
- **Arte Moderno**: Pop Art, Art Deco, Art Nouveau, Cubista, Abstracto, Surrealista
- **Estilos Digitales**: Cyberpunk, Steampunk, Vaporwave, Glitch, Holográfico, Low Poly
- **Técnicas Especiales**: Vitral, Origami, Ukiyo-e, Biomecánico, Psicodélico
- Y muchos más...

### ✏️ Modo Prompt Personalizado
- Escribe tus propios prompts
- Genera múltiples variaciones con diferentes semillas
- Combina automáticamente con el estilo seleccionado
- Alterna fácilmente entre modo automático y personalizado

### 🔑 Sistema BYOP (Bring Your Own Pollen)
- **Flujo de Autorización Seguro**: Obtén tu API key directamente desde Pollinations
- **Entrada Manual**: O ingresa tu propia API key
- **Persistencia**: Guarda tu clave de forma segura en localStorage
- **Sin Claves Hardcodeadas**: Máxima seguridad y privacidad
- **Gestión Flexible**: Modifica tu API key en cualquier momento durante la pausa

### 🖼️ Galería Interactiva
- **Feed Continuo**: Generación automática de imágenes cada 5 segundos
- **Modal de Vista Previa**: Amplía las imágenes con un clic
- **Descarga Directa**: Guarda tus imágenes favoritas
- **Abrir en Nueva Pestaña**: Visualiza en tamaño completo
- **Límite Inteligente**: Mantiene máximo 200 imágenes para rendimiento óptimo
- **Interfaz Limpia**: Controles se ocultan durante la generación para maximizar espacio

### 🎮 Controles Intuitivos
- **Pausar/Reanudar**: Control total sobre la generación
- **Selector de Estilos**: Dropdown compacto y fácil de usar
- **Selector de Idiomas**: Cambia el idioma de la interfaz al instante
- **Gestión de API Key**: Botón de llave para modificar credenciales
- **Cambio de Modelo**: Tres botones independientes para cada modelo
- **Notificaciones**: Feedback visual de todas las acciones
- **Responsive**: Funciona perfectamente en desktop y móvil
- **Botones Contextuales**: Solo activos cuando es apropiado (durante pausa)

## 🚀 Inicio Rápido

### Requisitos Previos
- Navegador web moderno (Chrome, Firefox, Safari, Edge)
- API Key de Pollinations (obtén una gratis en [enter.pollinations.ai](https://enter.pollinations.ai/))

### Instalación

#### Opción 1: Uso Directo
1. Descarga o clona este repositorio
2. Abre `index.html` en tu navegador
3. Selecciona tu idioma preferido (Español, English, Français)
4. Haz clic en "Obtener API Key" o ingresa tu propia clave
5. Haz clic en "▶️ Iniciar Galería"
6. ¡Disfruta de las imágenes generadas!

#### Opción 2: Servidor Local
```bash
# Con Python 3
python -m http.server 8000

# Con Node.js (http-server)
npx http-server

# Luego abre http://localhost:8000
```

## 📖 Guía de Uso

### 1. Seleccionar Idioma
- Usa el selector en la parte superior derecha
- Elige entre Español 🇪🇸, English 🇬🇧 o Français 🇫🇷
- La interfaz y los prompts se traducen automáticamente
- Tu preferencia se guarda para futuras sesiones

### 2. Configurar API Key

#### Opción A: Obtener Automáticamente
1. Haz clic en el botón verde "Obtener API Key"
2. Serás redirigido a Pollinations
3. Autoriza la aplicación
4. Regresarás automáticamente con tu clave configurada

#### Opción B: Ingresar Manualmente
1. Obtén tu API key desde [enter.pollinations.ai](https://enter.pollinations.ai/)
2. Pégala en el campo de entrada
3. Presiona Enter o haz clic fuera del campo

### 3. Iniciar la Galería
- Haz clic en "▶️ Iniciar Galería"
- Las imágenes comenzarán a generarse automáticamente
- Los controles de configuración se ocultan para maximizar el espacio
- Aparecen los botones de control y selección de modelo

### 4. Seleccionar Modelo de IA
Durante la pausa, elige entre tres modelos:
- **⚡ Z-Image Turbo**: Rápido y eficiente (por defecto)
- **🌊 Flux Schnell**: Equilibrado, alta calidad
- **🖼️ GPT Image**: Máxima calidad (80 imágenes/polen)

### 5. Seleccionar un Estilo
1. Haz clic en "Pausar Feed"
2. Haz clic en "🎨 Estilos"
3. Selecciona un estilo del dropdown (50 opciones)
4. Haz clic en "Reanudar Feed"
5. Las nuevas imágenes usarán ese estilo

### 6. Usar Prompt Personalizado
1. Pausa el feed
2. Haz clic en "✏️ Prompt Personalizado"
3. Escribe tu prompt en el cuadro de texto
4. Ejemplos:
   - Español: `Un castillo mágico flotando en las nubes al atardecer`
   - English: `A magical castle floating in the clouds at sunset`
   - Français: `Un château magique flottant dans les nuages au coucher du soleil`
5. Reanuda el feed
6. Todas las imágenes usarán tu prompt con diferentes semillas

### 7. Volver a Modo Automático
1. Pausa el feed
2. Haz clic en "🤖 Prompt Automático" (botón azul)
3. Reanuda el feed
4. Volverá a generar prompts aleatorios en el idioma seleccionado

### 8. Modificar API Key
1. Pausa el feed
2. Haz clic en "🔑 API Key"
3. Aparecen los controles de API key
4. Modifica tu clave o obtén una nueva
5. Los controles se ocultarán automáticamente al reanudar

### 9. Ver y Descargar Imágenes
1. Haz clic en cualquier imagen para ampliarla
2. En el modal verás:
   - La imagen en tamaño grande
   - El prompt usado para generarla
   - Botón "Descargar"
   - Botón "Abrir en otra pestaña"
3. Haz clic fuera del modal o en la imagen para cerrar

## 🛠️ Tecnologías Utilizadas

- **HTML5**: Estructura semántica y modular
- **CSS3**: Diseño moderno y responsive con animaciones
- **JavaScript Vanilla**: Sin dependencias externas, código limpio
- **Pollinations API**: Generación de imágenes con tres modelos
  - **Z-Image Turbo**: Modelo rápido y eficiente
  - **Flux Schnell**: Modelo equilibrado de alta calidad
  - **GPT Image**: Modelo de máxima calidad (80 imágenes/polen)
- **Gemini Fast**: Generación de prompts creativos multiidioma
- **LocalStorage**: Persistencia de configuración (API key, idioma)

## 🎯 Características Técnicas

### Arquitectura Modular
```
proyecto/
├── index.html          # Estructura HTML
├── styles.css          # Estilos CSS
├── script.js           # Lógica JavaScript
└── README.md          # Documentación
```

### Sistema de Traducción
```javascript
// Soporte para 3 idiomas
const translations = {
    es: { /* Español */ },
    en: { /* English */ },
    fr: { /* Français */ }
};

// Traducción automática de interfaz y prompts
function translateUI() { ... }
```

### Modelos de Generación
```javascript
// Z-Image Turbo (por defecto)
model: 'zimage'
- Generación rápida
- Sin límite de imágenes
- Calidad consistente

// Flux Schnell
model: 'flux'
- Equilibrado
- Alta calidad
- Sin límite de imágenes

// GPT Image
model: 'gptimage'
- Máxima calidad artística
- 80 imágenes por polen
- Detalles más refinados
```

### Generación de Prompts
```javascript
// Sistema combinatorio con 5+ mil millones de combinaciones
- 80 sujetos diferentes
- 70 acciones únicas
- 100 ambientes y atmósferas
- 60 elementos adicionales
- 40 iluminaciones específicas
- 4 estructuras de frase variables
- Generación en 3 idiomas
```

### Optimizaciones
- **Lazy Loading**: Carga de imágenes bajo demanda
- **Límite de Memoria**: Máximo 200 imágenes en DOM
- **Caché de Prompts**: Genera en lotes para mejor rendimiento
- **Debouncing**: En inputs para evitar llamadas excesivas
- **UI Adaptativa**: Controles se ocultan/muestran según contexto
- **Botones Contextuales**: Solo activos cuando es apropiado
- **Selector Dropdown**: Interfaz compacta para 50 estilos

### Seguridad
- ✅ Sin API keys hardcodeadas
- ✅ Validación de entrada
- ✅ Limpieza de URL después de autorización
- ✅ Almacenamiento local seguro
- ✅ Gestión segura de credenciales

## 📱 Compatibilidad

- ✅ Chrome/Edge (Recomendado)
- ✅ Firefox
- ✅ Safari
- ✅ Opera
- ✅ Navegadores móviles (iOS/Android)

## 🎨 Personalización

### Modificar Estilos CSS
Edita `styles.css` para cambiar colores, tamaños y animaciones:
```css
/* Ejemplo: Cambiar color primario */
.btn-start-feed {
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}
```

### Agregar Nuevos Estilos Artísticos
1. Abre `index.html`
2. Busca el `<select id="styleSelect">`
3. Agrega una nueva opción:
```html
<option value="tu descripción de estilo">🎨 Tu Estilo</option>
```

### Agregar Nuevo Idioma
1. Abre `script.js`
2. Busca el objeto `translations`
3. Agrega un nuevo idioma:
```javascript
const translations = {
    es: { /* Español */ },
    en: { /* English */ },
    fr: { /* Français */ },
    de: { /* Deutsch - Nuevo */ }
};
```
4. Agrega la opción en el selector de idiomas en `index.html`:
```html
<option value="de">🇩🇪 Deutsch</option>
```

### Modificar Categorías de Prompts
Edita la función `generateAdvancedPrompts()` en `script.js`:
```javascript
const categories = {
    subjects: [...], // Agrega más sujetos
    actions: [...],  // Agrega más acciones
    // etc.
};
```

## 🤝 Contribuciones

Las contribuciones son bienvenidas! Si deseas mejorar la aplicación:

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📝 Ideas para Futuras Mejoras

- [ ] Historial de imágenes generadas
- [ ] Favoritos y colecciones
- [ ] Compartir en redes sociales
- [ ] Exportar galería completa
- [ ] Modo oscuro/claro
- [ ] Filtros y búsqueda
- [ ] Generación por lotes
- [ ] Configuración de semillas personalizadas
- [ ] Integración con más modelos de IA
- [ ] Estadísticas de uso (imágenes generadas, polen consumido)
- [ ] Presets de estilos favoritos
- [ ] Modo comparación entre modelos

## 🐛 Solución de Problemas

### Las imágenes no se generan
- ✅ Verifica que hayas ingresado una API key válida
- ✅ Revisa la consola del navegador (F12) para errores
- ✅ Asegúrate de tener conexión a internet
- ✅ Verifica que tu API key tenga créditos disponibles (polen)

### El botón "Obtener API Key" no funciona
- ✅ Verifica que no haya bloqueadores de pop-ups
- ✅ Asegúrate de estar usando HTTPS o localhost
- ✅ Intenta ingresar la API key manualmente

### Las imágenes se cargan lentamente
- ✅ Es normal, la generación de imágenes toma tiempo
- ✅ Flux Schnell es más rápido que GPT Image
- ✅ Reduce la frecuencia de generación modificando el intervalo
- ✅ Pausa el feed si necesitas revisar las imágenes actuales

### GPT Image consume mucho polen
- ✅ GPT Image tiene un límite de 80 imágenes por polen
- ✅ Usa Flux Schnell para generación ilimitada
- ✅ Alterna entre modelos según tus necesidades
- ✅ Pausa el feed cuando no estés usando la app

### Los botones no responden
- ✅ Los botones de configuración solo están activos durante la pausa
- ✅ Pausa el feed primero para acceder a Estilos, Prompt Personalizado, API Key y Modelo
- ✅ Durante la generación solo "Pausar Feed" está activo

## 📄 Licencia

Este proyecto está bajo la Licencia MIT. Consulta el archivo `LICENSE` para más detalles.

## 👨‍💻 Autor

Creado con ❤️ por Juan Guillermo Rivera Berrío utilizando tecnología Gemini 2.5 y Pollinations API

## 🙏 Agradecimientos

- [Pollinations.ai](https://pollinations.ai/) - Por proporcionar la API de generación de imágenes
- [Flux Schnell](https://blackforestlabs.ai/) - Modelo de generación rápida
- [GPT Image](https://pollinations.ai/) - Modelo de alta calidad artística
- [Google Gemini](https://deepmind.google/technologies/gemini/) - Generación de prompts creativos
- Comunidad de desarrolladores por el feedback y sugerencias

## 🔗 Enlaces Útiles

- [Documentación de Pollinations](https://pollinations.ai/docs)
- [BYOP Implementation Guide](./BYOP_IMPLEMENTATION.md)
- [Obtener API Key](https://enter.pollinations.ai/)

---

⭐ Si te gusta este proyecto, dale una estrella en GitHub!

🐛 ¿Encontraste un bug? [Reporta un issue](../../issues)

💡 ¿Tienes una idea? [Comparte tu sugerencia](../../discussions)
