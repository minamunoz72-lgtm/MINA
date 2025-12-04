// === CONTROL DEL VIDEO: PLAY/PAUSE Y MUTE/UNMUTE ===
document.addEventListener('DOMContentLoaded', function () {
    const video = document.getElementById('fullVideo');
    const playPauseBtn = document.getElementById('playPauseBtn');
    const muteBtn = document.getElementById('muteBtn');

    // Validación
    if (!video) {
        console.error('❌ Video no encontrado');
        return;
    }

    // Play/Pause
    playPauseBtn?.addEventListener('click', () => {
        if (video.paused) {
            video.play();
            playPauseBtn.innerHTML = '<i class="fas fa-pause"></i>';
        } else {
            video.pause();
            playPauseBtn.innerHTML = '<i class="fas fa-play"></i>';
        }
    });

    // Mute/Unmute
    muteBtn?.addEventListener('click', () => {
        video.muted = !video.muted;
        muteBtn.innerHTML = video.muted 
            ? '<i class="fas fa-volume-mute"></i>' 
            : '<i class="fas fa-volume-up"></i>';
    });

    // Sincronizar UI
    video.addEventListener('play', () => {
        if (playPauseBtn) playPauseBtn.innerHTML = '<i class="fas fa-pause"></i>';
    });

    video.addEventListener('pause', () => {
        if (playPauseBtn) playPauseBtn.innerHTML = '<i class="fas fa-play"></i>';
    });
});

// === CARRUSEL FUNCIONAL ===
document.addEventListener('DOMContentLoaded', function () {
    const carouselInner = document.getElementById('carouselInner');
    const carouselItems = document.querySelectorAll('.carousel-item');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const dotsContainer = document.getElementById('carouselDots');

    let currentIndex = 0;
    const totalItems = carouselItems.length;

    // Crear puntos
    function createDots() {
        dotsContainer.innerHTML = '';
        carouselItems.forEach((_, i) => {
            const dot = document.createElement('span');
            dot.classList.add('dot');
            if (i === currentIndex) dot.classList.add('active');
            dot.addEventListener('click', () => goToSlide(i));
            dotsContainer.appendChild(dot);
        });
    }

    // Actualizar carrusel
    function updateCarousel() {
        carouselInner.style.transform = `translateX(-${currentIndex * 100}%)`;
        document.querySelectorAll('.dot').forEach((dot, i) => {
            dot.classList.toggle('active', i === currentIndex);
        });
    }

    // Ir a slide
    function goToSlide(index) {
        currentIndex = index;
        updateCarousel();
    }

    // Anterior
    function prevSlide() {
        currentIndex = (currentIndex - 1 + totalItems) % totalItems;
        updateCarousel();
    }

    // Siguiente
    function nextSlide() {
        currentIndex = (currentIndex + 1) % totalItems;
        updateCarousel();
    }

    // Autoavance
    let autoSlide = setInterval(nextSlide, 5000);

    // Pausar al pasar el mouse
    carouselInner.addEventListener('mouseenter', () => clearInterval(autoSlide));
    carouselInner.addEventListener('mouseleave', () => {
        autoSlide = setInterval(nextSlide, 5000);
    });

    // Eventos
    prevBtn.addEventListener('click', prevSlide);
    nextBtn.addEventListener('click', nextSlide);

    // Inicializar
    createDots();
    updateCarousel();
});

// ===  BUSQUEDA EN TIEMPO REAL PARA CONTACTO.HTML ===
document.addEventListener('DOMContentLoaded', function () {
    const searchToggle = document.getElementById('searchToggle');
    const searchCloseMobile = document.getElementById('searchCloseMobile');
    const searchCloseDesktop = document.getElementById('searchCloseDesktop');
    const searchBox = document.getElementById('searchBox');
    const searchInput = document.getElementById('searchInput');
    const searchResults = document.getElementById('searchResults');

    // Validar elementos
    if (!searchToggle || !searchBox || !searchInput || !searchResults) {
        console.error('❌ Elementos de búsqueda no encontrados');
        return;
    }

    // Base de datos de contenido
    const siteContent = [
        { title: "Inicio", url: "../index.html", section: "Página principal", content: "Bienvenido a Nuestra Empresa. Comprometidos con la comunidad, el medio ambiente y el bienestar de todos." },
        { title: "Nuestra Historia", url: "../quienes-somos.html", section: "Quiénes Somos", content: "Hace más de 10 años, un grupo de profesionales comenzó a desarrollar operaciones mineras responsables en La Guajira. Hoy somos líderes en sostenibilidad." },
        { title: "Misión y Visión", url: "../mision-vision.html", section: "Quiénes Somos", content: "Nuestra misión es operar con excelencia, sostenibilidad y responsabilidad social. Nuestra visión es ser referente global en minería responsable." },
        { title: "Contacto", url: "../contacto/contacto.html", section: "Contacto", content: "Av. Principal del Cerrejón, La Guajira, Colombia. Teléfono: +57 300 123 4567. Correo: info@empresa.com" },
        { title: "Política de Privacidad", url: "../politica-privacidad.html", section: "Legal", content: "Ley 1581 de 2012. Protegemos tus datos. Solo recopilamos información del formulario de contacto." },
        { title: "Términos de Uso", url: "../terminos-uso.html", section: "Legal", content: "Condiciones para el uso del sitio web. Ley 527 de 1999, Estatuto del Consumidor." },
        { title: "Labor Social", url: "../labor-social/labor-social.html", section: "Responsabilidad Social", content: "Transformamos vidas: de animales y personas. Voluntarios cuidando mascotas, rescate de animales." }
    ];

    // Mostrar resultados
    function showResults(query) {
        if (!query.trim()) {
            searchResults.innerHTML = '';
            return;
        }

        const terms = query.toLowerCase().split(' ').filter(t => t);
        const filtered = siteContent.filter(item =>
            terms.some(term =>
                item.title.toLowerCase().includes(term) ||
                item.section.toLowerCase().includes(term) ||
                item.content.toLowerCase().includes(term)
            )
        );

        if (filtered.length === 0) {
            searchResults.innerHTML = `
                <div class="search-result-item">
                    <i class="fas fa-search"></i>
                    <span>No se encontraron resultados para "<strong>${escapeHtml(query)}</strong>"</span>
                </div>
            `;
            return;
        }

        searchResults.innerHTML = filtered.map(item => `
            <a href="${item.url}" class="search-result-item">
                <i class="fas fa-file-alt"></i>
                <div>
                    <div><strong>${item.title}</strong> <small>(${item.section})</small></div>
                    <small>...${item.content.substring(0, 80)}...</small>
                </div>
            </a>
        `).join('');
    }

    // Evitar XSS
    function escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }

    // Abrir búsqueda
    searchToggle.addEventListener('click', function (e) {
        e.stopPropagation();
        searchBox.classList.add('active');
        setTimeout(() => searchInput.focus(), 100);
    });

    // Cerrar con flecha (móvil) o X (escritorio)
    [searchCloseMobile, searchCloseDesktop].forEach(btn => {
        btn?.addEventListener('click', function (e) {
            e.stopPropagation();
            searchBox.classList.remove('active');
            searchInput.value = '';
            searchResults.innerHTML = '';
        });
    });

    // Cerrar al hacer clic fuera
    document.addEventListener('click', function (e) {
        if (!searchBox.contains(e.target) && !searchToggle.contains(e.target)) {
            searchBox.classList.remove('active');
            searchInput.value = '';
            searchResults.innerHTML = '';
        }
    });

    // Cerrar con ESC
    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') {
            searchBox.classList.remove('active');
            searchInput.value = '';
            searchResults.innerHTML = '';
        }
    });

    // Búsqueda en tiempo real
    searchInput.addEventListener('input', () => {
        showResults(searchInput.value);
    });

    searchInput.addEventListener('focus', () => {
        if (searchInput.value) showResults(searchInput.value);
    });
});

// ===  ACCESIBILIDAD ===
document.addEventListener('DOMContentLoaded', function () {
    // Elementos
    const toggle = document.getElementById('accessibilityToggle');
    const panel = document.getElementById('accessibilityPanel');
    const closeBtn = document.getElementById('closeAccessibility');
    const body = document.body;

    const increaseText = document.getElementById('increaseText');
    const decreaseText = document.getElementById('decreaseText');
    const highContrast = document.getElementById('highContrast');
    const readingMode = document.getElementById('readingMode');
    const resetBtn = document.getElementById('resetAccessibility');

    // Validación
    if (!toggle || !panel) {
        console.warn('Botón de accesibilidad no encontrado');
        return;
    }

    // Estado guardado
    const saved = JSON.parse(localStorage.getItem('accessibility') || '{}');

    // Aplicar estado inicial (solo si no es 1 o está definido)
    function applySavedState() {
        if (saved.fontSize !== undefined && saved.fontSize !== 1) {
            document.documentElement.style.setProperty('--font-scale', saved.fontSize.toFixed(2));
        }
        if (saved.contrast) {
            body.classList.add('accessibility-high-contrast');
        }
        if (saved.reading) {
            body.classList.add('accessibility-reading-mode');
        }
    }

    // Funciones de tamaño
    function increaseFontSize() {
        const current = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--font-scale'));
        const newScale = Math.min(current + 0.15, 1.5);
        document.documentElement.style.setProperty('--font-scale', newScale.toFixed(2));
        saved.fontSize = newScale;
        localStorage.setItem('accessibility', JSON.stringify(saved));
    }

    function decreaseFontSize() {
        const current = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--font-scale'));
        const newScale = Math.max(current - 0.15, 0.85);
        document.documentElement.style.setProperty('--font-scale', newScale.toFixed(2));
        saved.fontSize = newScale;
        localStorage.setItem('accessibility', JSON.stringify(saved));
    }

    // Alto contraste
    function toggleHighContrast() {
        body.classList.toggle('accessibility-high-contrast');
        saved.contrast = body.classList.contains('accessibility-high-contrast');
        localStorage.setItem('accessibility', JSON.stringify(saved));
    }

    // Modo lectura
    function toggleReadingMode() {
        body.classList.toggle('accessibility-reading-mode');
        saved.reading = body.classList.contains('accessibility-reading-mode');
        localStorage.setItem('accessibility', JSON.stringify(saved));
    }

    // Restablecer
    function resetAll() {
        document.documentElement.style.setProperty('--font-scale', 1);
        body.classList.remove('accessibility-high-contrast', 'accessibility-reading-mode');
        localStorage.removeItem('accessibility');
        location.reload();
    }

    // Eventos
    toggle.addEventListener('click', (e) => {
        e.stopPropagation();
        panel.classList.toggle('active');
    });

    closeBtn?.addEventListener('click', (e) => {
        e.stopPropagation();
        panel.classList.remove('active');
    });

    document.addEventListener('click', (e) => {
        if (!panel.contains(e.target) && !toggle.contains(e.target)) {
            panel.classList.remove('active');
        }
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && panel.classList.contains('active')) {
            panel.classList.remove('active');
        }
    });

    // Botones
    increaseText?.addEventListener('click', increaseFontSize);
    decreaseText?.addEventListener('click', decreaseFontSize);
    highContrast?.addEventListener('click', toggleHighContrast);
    readingMode?.addEventListener('click', toggleReadingMode);
    resetBtn?.addEventListener('click', resetAll);

    // Aplicar estado guardado
    applySavedState();
});

// ===  ALERTA DE ERROR: 100% FUNCIONAL ===
document.addEventListener('DOMContentLoaded', function () {
    // Elementos
    const mediaErrorModal = document.getElementById('mediaErrorModal');
    const closeMediaError = document.getElementById('closeMediaError');
    const acceptMediaError = document.getElementById('acceptMediaError');
    const mediaErrorMessage = document.getElementById('mediaErrorMessage');

    // Validación estricta
    if (!mediaErrorModal) {
        console.error('❌ #mediaErrorModal no encontrado en el DOM');
        return;
    }

    // Mostrar alerta
    window.showMediaError = function (message = 'No se pudo cargar la imagen o video.') {
        // Asegurar que el estilo base esté correcto
        mediaErrorModal.style.display = 'flex';
        setTimeout(() => {
            mediaErrorModal.classList.add('active');
        }, 10);

        if (mediaErrorMessage) {
            mediaErrorMessage.textContent = message;
        }

        document.body.style.overflow = 'hidden';
        setTimeout(() => acceptMediaError?.focus(), 500);
    };

    // Cerrar alerta
    function closeMediaErrorModal() {
        mediaErrorModal.classList.remove('active');
        setTimeout(() => {
            mediaErrorModal.style.display = 'none';
        }, 400); // Tiempo de transición
        document.body.style.overflow = '';
    }

    // Eventos
    closeMediaError?.addEventListener('click', (e) => {
        e.stopPropagation();
        closeMediaErrorModal();
    });

    acceptMediaError?.addEventListener('click', () => {
        closeMediaErrorModal();
    });

    // Cerrar con clic fuera
    mediaErrorModal?.addEventListener('click', (e) => {
        if (e.target === mediaErrorModal) {
            closeMediaErrorModal();
        }
    });

    // Cerrar con ESC
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && mediaErrorModal.classList.contains('active')) {
            closeMediaErrorModal();
        }
    });

    // ===  MONITOREO DE IMÁGENES ===
    const images = document.querySelectorAll('img');
    if (images.length === 0) {
        console.warn('⚠️ No se encontraron imágenes para monitorear');
    } else {
        images.forEach(img => {
            if (img.complete && img.naturalWidth === 0) {
                // Error previo de carga
                console.warn('❌ Imagen rota detectada:', img.src);
                showMediaError('Una imagen no se pudo cargar.');
            }

            img.addEventListener('error', function () {
                console.warn('❌ Error al cargar imagen:', this.src);
                showMediaError('No se pudo cargar una imagen.');
            });
        });
    }

    // === MONITOREO DE VIDEOS ===
    const videos = document.querySelectorAll('video');
    videos.forEach(video => {
        video.addEventListener('error', function () {
            console.warn('❌ Error al cargar video:', this.currentSrc);
            showMediaError('No se pudo cargar el video. Revisa tu conexión.');
        });
    });

    //  PRUEBA: Activa esta línea para probar
    // setTimeout(() => showMediaError('✅ Prueba: la alerta funciona'), 1500);
});

// ===  CHATBOT: VERSIÓN FINAL - "ESCRIBIENDO..." EN CADA MENSAJE ===
document.addEventListener('DOMContentLoaded', function () {
    // Elementos
    const chatbotToggle = document.getElementById('chatbotToggle');
    const chatbotModal = document.getElementById('chatbotModal');
    const closeChatbot = document.getElementById('closeChatbot');
    const chatbotMessages = document.getElementById('chatbotMessages');
    const chatbotInput = document.getElementById('chatbotInput');
    const sendChatbot = document.getElementById('sendChatbot');

    // Validación
    if (!chatbotToggle || !chatbotModal || !chatbotMessages || !chatbotInput || !sendChatbot) {
        console.warn('❌ Elementos del chatbot no encontrados');
        return;
    }

    // Referencia al indicador
    const typingIndicator = document.getElementById('typing');

    // Base de conocimiento
    const faq = [
        { q: ['hola', 'hello', 'hi'], a: '¡Hola! 👋 Bienvenido. Soy tu asistente virtual. ¿En qué puedo ayudarte?' },
        { q: ['quienes somos', 'historia', 'empresa'], a: 'Somos una empresa minera comprometida con la comunidad, el medio ambiente y el desarrollo sostenible en La Guajira.' },
        { q: ['mision', 'vision', 'valores'], a: 'Nuestra misión es operar con excelencia, sostenibilidad y responsabilidad social. Nuestra visión es ser referente global en minería responsable.' },
        { q: ['operacion', 'tecnologia', 'extraccion'], a: 'Utilizamos tecnología de punta y procesos seguros para la extracción de carbón. Nuestro centro de control opera 24/7 garantizando eficiencia y seguridad industrial.' },
        { q: ['sostenibilidad', 'medio ambiente', 'ecologia'], a: 'Protegemos el medio ambiente, conservamos el agua, promovemos la biodiversidad y tenemos un plan de cierre minero para rehabilitar el territorio.' },
        { q: ['contacto', 'telefono', 'email', 'direccion'], a: 'Puedes contactarnos en:\n📞 +57 300 123 4567\n✉️ info@empresa.com\n📍 Av. Principal del Cerrejón, La Guajira, Colombia' },
        { q: ['gracias', 'muchas gracias'], a: '¡De nada! 😊 Estoy aquí para ayudarte.' },
    ];

    // Normalizar texto
    function normalizeText(text) {
        return text.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    }

    // Mostrar mensaje
    function addMessage(text, sender = 'user') {
        const message = document.createElement('div');
        message.className = `message ${sender}`;
        message.innerHTML = text.replace(/\n/g, '<br>');
        
        // Insertar antes del indicador de escritura
        chatbotMessages.insertBefore(message, typingIndicator);
        
        // Asegurar scroll
        chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
    }

    // ===  MOSTRAR "ESCRIBIENDO..." ===
    function showTyping() {
        if (typingIndicator && !typingIndicator.parentElement) {
            // Si fue eliminado, volver a añadirlo
            chatbotMessages.appendChild(typingIndicator);
        }
        typingIndicator.style.display = 'flex';
        chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
    }

    // ===  OCULTAR "ESCRIBIENDO..." ===
    function hideTyping() {
        if (typingIndicator) {
            typingIndicator.style.display = 'none';
        }
    }

    // ===  ENVIAR MENSAJE ===
    function sendMessage() {
        const text = chatbotInput.value.trim();
        if (!text) return;

        // Agregar mensaje del usuario
        addMessage(text, 'user');
        chatbotInput.value = '';

        // Forzar scroll después del mensaje
        chatbotMessages.scrollTop = chatbotMessages.scrollHeight;

        // Mostrar "escribiendo..."
        showTyping();

        // Responder después de un retraso natural
        setTimeout(() => {
            hideTyping();
            const lowerText = normalizeText(text);
            const response = faq.find(item =>
                item.q.some(keyword => lowerText.includes(normalizeText(keyword)))
            );
            addMessage(response 
                ? response.a 
                : 'No entiendo tu pregunta. Intenta con: "misión", "operación" o "contacto".', 
                'bot'
            );
        }, 800);
    }

    // ===  EVENTOS ===
    chatbotToggle?.addEventListener('click', () => {
        chatbotModal.classList.toggle('active');
        if (chatbotModal.classList.contains('active')) {
            chatbotInput.focus();
        }
    });

    closeChatbot?.addEventListener('click', () => {
        chatbotModal.classList.remove('active');
    });

    sendChatbot?.addEventListener('click', sendMessage);

    chatbotInput?.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            sendMessage();
        }
    });

    // Cerrar con ESC
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && chatbotModal.classList.contains('active')) {
            chatbotModal.classList.remove('active');
        }
    });
});