document.addEventListener('DOMContentLoaded', function () {
    const hamburger = document.getElementById('hamburger');
    const mobileMenu = document.getElementById('mobileMenu');
    const closeBtn = document.getElementById('closeMenu');
    const overlay = document.getElementById('overlay');
    const video = document.getElementById('helpVideo');
    const playPauseBtn = document.getElementById('playPauseBtn');
    const soundToggle = document.getElementById('soundToggle');

    // === MENÚ MÓVIL ===
    function openMenu() {
        mobileMenu.classList.add('active');
        overlay.classList.add('active');
        document.body.style.overflow = 'hidden';
        // Cerrar submenús al abrir el menú principal
        document.querySelectorAll('.mobile-dropdown').forEach(d => d.classList.remove('active'));
    }

    function closeMenu() {
        mobileMenu.classList.remove('active');
        overlay.classList.remove('active');
        document.body.style.overflow = '';
        document.querySelectorAll('.mobile-dropdown').forEach(d => d.classList.remove('active'));
    }

    hamburger.addEventListener('click', openMenu);
    closeBtn.addEventListener('click', closeMenu);
    overlay.addEventListener('click', closeMenu);

    // === SUBMENÚ MÓVIL: Quiénes Somos ===
    const dropdownBtn = document.querySelector('.mobile-dropbtn');
    const dropdown = dropdownBtn.closest('.mobile-dropdown');

    dropdownBtn.addEventListener('click', function (e) {
        // Si el submenú está cerrado, prevenir redirección y abrirlo
        if (!dropdown.classList.contains('active')) {
            e.preventDefault();
            dropdown.classList.add('active');
        }
        // Si ya está abierto, permite que el enlace funcione (redirige)
    });

    // === CERRAR MENÚ AL HACER CLIC EN UN ENLACE (excepto el botón de submenú) ===
    document.querySelectorAll('.mobile-links a').forEach(link => {
        link.addEventListener('click', function (e) {
            const isDropdownButton = this.classList.contains('mobile-dropbtn');
            if (!isDropdownButton) {
                // Pequeño delay para asegurar navegación
                setTimeout(closeMenu, 100);
            }
        });
    });

    // === SUBMENÚ ESCRITORIO ===
    const dropdowns = document.querySelectorAll('.dropdown');
    dropdowns.forEach(dropdown => {
        const dropbtn = dropdown.querySelector('.dropbtn');

        dropbtn.addEventListener('click', function (e) {
            if (window.innerWidth <= 767) {
                const isActive = dropdown.classList.contains('active');
                if (isActive) return; // Si ya está abierto, permite redirigir
                e.preventDefault();
                dropdown.classList.add('active');
            }
        });

        if (window.innerWidth > 767) {
            dropdown.addEventListener('mouseenter', () => dropdown.classList.add('active'));
            dropdown.addEventListener('mouseleave', () => dropdown.classList.remove('active'));
        }
    });

    // === CARRUSEL DE FOTOS ===
    const carouselInner = document.getElementById('carouselInner');
    const carouselItems = document.querySelectorAll('.carousel-item');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const dotsContainer = document.getElementById('carouselDots');

    let currentIndex = 0;
    const totalItems = carouselItems.length;
    let autoSlide;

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

    function updateCarousel() {
        carouselInner.style.transform = `translateX(-${currentIndex * 100}%)`;
        document.querySelectorAll('.dot').forEach((dot, i) => {
            dot.classList.toggle('active', i === currentIndex);
        });
    }

    function goToSlide(index) {
        currentIndex = index;
        updateCarousel();
        resetAutoSlide();
    }

    function prevSlide() {
        currentIndex = (currentIndex - 1 + totalItems) % totalItems;
        updateCarousel();
        resetAutoSlide();
    }

    function nextSlide() {
        currentIndex = (currentIndex + 1) % totalItems;
        updateCarousel();
        resetAutoSlide();
    }

    function startAutoSlide() {
        autoSlide = setInterval(() => {
            nextSlide();
        }, 5000);
    }

    function resetAutoSlide() {
        clearInterval(autoSlide);
        startAutoSlide();
    }

    prevBtn.addEventListener('click', prevSlide);
    nextBtn.addEventListener('click', nextSlide);

    createDots();
    updateCarousel();
    startAutoSlide();

    carouselInner.parentElement.addEventListener('mouseenter', () => clearInterval(autoSlide));
    carouselInner.parentElement.addEventListener('mouseleave', startAutoSlide);

    // === CONTROL DEL VIDEO ===
    // Reproducir automáticamente (necesario en mute para autoplay)
    video.muted = true;
    video.play().catch(e => console.log("Autoplay bloqueado:", e));

    // Botón Play/Pausa
    playPauseBtn.addEventListener('click', function () {
        if (video.paused) {
            video.play();
            playPauseBtn.querySelector('i').classList.replace('fa-play', 'fa-pause');
            playPauseBtn.setAttribute('aria-label', 'Pausar');
        } else {
            video.pause();
            playPauseBtn.querySelector('i').classList.replace('fa-pause', 'fa-play');
            playPauseBtn.setAttribute('aria-label', 'Reproducir');
        }
    });

    // Botón Sonido/Mudo
    soundToggle.addEventListener('click', function () {
        video.muted = !video.muted;
        const icon = soundToggle.querySelector('i');
        if (video.muted) {
            icon.classList.replace('fa-volume-up', 'fa-volume-mute');
            soundToggle.setAttribute('aria-label', 'Activar sonido');
        } else {
            icon.classList.replace('fa-volume-mute', 'fa-volume-up');
            soundToggle.setAttribute('aria-label', 'Silenciar');
        }
    });

    // Actualizar botones según estado del video
    video.addEventListener('play', () => {
        playPauseBtn.querySelector('i').classList.replace('fa-play', 'fa-pause');
        playPauseBtn.setAttribute('aria-label', 'Pausar');
    });

    video.addEventListener('pause', () => {
        playPauseBtn.querySelector('i').classList.replace('fa-pause', 'fa-play');
        playPauseBtn.setAttribute('aria-label', 'Reproducir');
    });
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

// ===  BÚSQUEDA EN TIEMPO REAL PARA CONTACTO.HTML ===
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
        { title: "Inicio", url: "index.html", section: "Página principal", content: "Agrominera Muñoz es una empresa con raíces en la tradición minera." },
        { title: "Misión y Visión", url: "quienes-somos.html", section: "Quiénes Somos", content: "Nuestra misión y vision" },
        { title: "Contacto", url: "contacto.html", section: "Contacto", content: "Amalfi Antioquia" },
        { title: "Política de Privacidad", url: "politica-privacidad.html", section: "Legal", content: "Politica y Privacidad" },
        { title: "Términos de Uso", url: "terminos-uso.html", section: "Legal", content: "Terminos de Uso" },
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
        { q: ['mision', 'valores'], a: 'Empresa dedicada a la explotación de metales preciosos y al suministro de materias primas industriales, utilizando tecnología que permita operar con eficiencia; trabajando en equipo y con calidad, creando valor para sus accionistas y oportunidades de desarrollo para sus colaboradores y la comunidad, dentro del marco del desarrollo sostenible.' },
        { q: ['vision', 'visión'], a: 'En el año 2025 ser reconocida en el nordeste antioqueño como una empresa minera innovadora y rentable, líder en el ámbito social, ambiental y sostenible.' },
        { q: ['Ubicacion', 'ubicacion', 'lugar'], a: '📍Estamos ubicados en Amalfi Antioquia' },
        { q: ['contacto', 'telefono', 'email', 'direccion'], a: 'Puedes contactarnos en: ✉️ agromineramunoz@gmail.com\n📍Municipio de Amalfi Antioquia - Colombia' },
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