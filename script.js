document.addEventListener('DOMContentLoaded', function() {

    // ===================================================================
    // 1. Mobile Menu Logic (Sidebar) - ACTUALIZADO
    // ===================================================================

    const menuButton = document.getElementById('mobile-menu-button');
    const closeButton = document.getElementById('mobile-menu-close-button');
    const sidebar = document.getElementById('mobile-menu-sidebar');
    const overlay = document.getElementById('mobile-menu-overlay');
    const menuLinks = document.querySelectorAll('#mobile-menu-sidebar a'); // Se actualiza para incluir el nuevo enlace
    const body = document.body;

    /**
     * Abre el menú lateral
     */
    function openMenu() {
        if (sidebar && overlay && body) {
            sidebar.classList.add('open'); // Muestra el sidebar (transform: translateX(0))
            overlay.classList.add('open'); // Muestra el overlay (display: block)
            body.classList.add('menu-open'); // Evita scroll en el body
        }
    }

    /**
     * Cierra el menú lateral
     */
    function closeMenu() {
        if (sidebar && overlay && body) {
            sidebar.classList.remove('open'); // Oculta el sidebar (transform: -translate-x-full)
            overlay.classList.remove('open'); // Oculta el overlay (vuelve a 'hidden' por defecto)
            body.classList.remove('menu-open'); // Permite scroll en el body
        }
    }

    // Event Listener para el botón de hamburguesa (abrir)
    if (menuButton) {
        menuButton.addEventListener('click', function(e) {
            e.stopPropagation(); // Evita que el click se propague
            openMenu();
        });
    }

    // Event Listener para el botón de cerrar (X)
    if (closeButton) {
        closeButton.addEventListener('click', function(e) {
            e.stopPropagation();
            closeMenu();
        });
    }

    // Event Listener para el overlay (cerrar al hacer click fuera)
    if (overlay) {
        overlay.addEventListener('click', function(e) {
            e.stopPropagation();
            closeMenu();
        });
    }

    // Event Listeners para los enlaces del menú (cerrar al seleccionar)
    // Excluimos el botón de escanear de esta lógica
    menuLinks.forEach(link => {
        if (link.id !== 'scan-qr-button') { // NO cerrar el menú si es el botón de escanear
            link.addEventListener('click', () => {
                closeMenu();
                // El comportamiento por defecto del enlace (navegar a #seccion) se mantiene
            });
        }
    });


    // ===================================================================
    // 2. Reservation Logic and WhatsApp Submission
    // ===================================================================

    const form = document.getElementById('reservationForm');
    const confirmationMessage = document.getElementById('confirmation-message');
    const whatsappNumber = '3312643640'; // Define WhatsApp number globally for reuse

    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault(); // Prevent default form submission

            // Get form values
            const nombre = document.getElementById('nombre').value;
            const fecha = document.getElementById('fecha').value;
            const personas = document.getElementById('personas').value;

            // Construct the WhatsApp message
            const mensaje = `Hola, quiero hacer una reservación.\n*Nombre:* ${nombre}\n*Fecha y Hora:* ${new Date(fecha).toLocaleString('es-MX', { dateStyle: 'long', timeStyle: 'short' })}\n*Personas:* ${personas}\n\nEn breve nos estaremos comunicando con usted para confirmar la reservación.`;

            // Encode the message for the URL
            const mensajeCodificado = encodeURIComponent(mensaje);
            
            const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${mensajeCodificado}`;

            // Open WhatsApp in a new tab
            window.open(whatsappUrl, '_blank');

            // Show the confirmation message on the page
            if (confirmationMessage) {
                confirmationMessage.classList.remove('hidden');
            }
            form.reset(); // Clear the form
            
            // Hide the message after 5 seconds
            setTimeout(() => {
                if (confirmationMessage) {
                    confirmationMessage.classList.add('hidden');
                }
            }, 5000);
        });
    }

    // ===================================================================
    // 3. Stories Carousel Logic (Links to TikTok)
    // ===================================================================

    const storiesContainer = document.getElementById('stories-container');

    if (storiesContainer) {
        // Opens the TikTok link in a new tab when a story is clicked
        storiesContainer.querySelectorAll('[data-url]').forEach(story => {
            story.addEventListener('click', () => {
                const tiktokUrl = story.getAttribute('data-url');
                if (tiktokUrl) {
                    // Opens the link in a new tab
                    window.open(tiktokUrl, '_blank');
                }
            });
        });
    }

    // ===================================================================
    // 4. Promotions WhatsApp Logic
    // ===================================================================

    document.querySelectorAll('.promo-button').forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();

            const promoKey = this.getAttribute('data-promo-key');
            // Get the title from the current language's translations
            const promotionTitle = translations[currentLang][promoKey] || 'esta promoción';

            const message = `Hola, quisiera más información sobre la promoción: "${promotionTitle}".`;
            const encodedMessage = encodeURIComponent(message);
            const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;

            window.open(whatsappUrl, '_blank');
        });
    });


    // ===================================================================
    // 5. Translation Logic with Flags
    // ===================================================================

    const translations = {
        es: {
            "app-name": "CineCafeHergal",
            "nav-home": "Inicio",
            "nav-stories": "Historias",
            "nav-promotions": "Promociones",
            "nav-menu": "Menú",
            "nav-contact": "Contacto",
            "nav-scan": "Escanea", // NUEVO
            "video-unsupported": "Tu navegador no soporta la etiqueta de video.",
            "app-title": "CineCafeHergal",
            "slogan": "Disfruta de la mejor cocina tradicional con un toque moderno.",
            "stories-title": "Nuestras Historias",
            "story-new": "NUEVO",
            "featured-dishes-title": "Platillos Destacados",
            "featured-1-title": "Pizza De Pepperoni",
            "featured-1-description": "Pizza artesanal con crujiente masa horneada a la perfección, cubierta con queso derretido y finas rebanadas de pepperoni ligeramente doradas, acompañada de un toque de especias italianas.",
            "featured-2-title": "Chilaquiles Verdes Picantes",
            "featured-2-description": "Totopos de maíz bañados en salsa verde picante, coronados con crema fresca, queso rallado y cebolla morada, acompañados de pollo deshebrado y un toque de cilantro.",
            "featured-3-title": "Chilaquiles Rojas",
            "featured-3-description": "Totopos de maíz crujientes bañados en una salsa roja.",
            "view-menu-button": "Ver menú completo",
            "promotions-title": "Eventos y Promociones",
            "promo-tag-music": "Funcion De Cine",
            "promo-tag-offer": "Promoción",
            "promo-tag-special": "Especial",
            "promo-1-title": "Funcion De Cine",
            "promo-1-description": "Disfruta de peliculas proyectadas. Las mejores peliculas para acompañar tus comidas.",
            "promo-2-title": "Martes de 2x1 en Cafés",
            "promo-2-description": "¡Invita a un amigo! Todos los martes, compra un café y llévate el segundo gratis. Válido en todas nuestras especialidades.",
            "promo-3-title": "Brunch Dominical",
            "promo-3-description": "Termina la semana de la mejor manera. Nuestro menú especial de brunch está disponible de 10:00 a 14:00 cada domingo.",
            "promo-button-info": "Más Información",
            "menu-title": "Nuestro Menú",
            "snacks-category": "Snacks",
            "boneless-title": "BONELESS",
            "boneless-description": "Jugosos trozos de pechuga de pollo empanizados y dorados.",
            "burger-title": "Hamburguesa Tradicional",
            "burger-description": "Clásica hamburguesa de carne jugosa cocinada al término ideal, servida en pan suave con lechuga fresca, jitomate, cebolla y queso derretido, acompañada de papas fritas doradas.",
            "tacos-title": "Tacos De Guisado",
            "tacos-description": "Suaves tortillas de maíz rellenas con guisos caseros tradicionales, servidos calientes y acompañados de salsa al gusto.",
            "tacos-price": "$20 MXN C/U",
            "main-dishes-category": "Platos Fuertes",
            "salmon-title": "Salmón crema zarzamora",
            "salmon-description": "Filete de salmón sellado a la perfección, bañado en una delicada crema de zarzamora con un toque agridulce, acompañado de vegetales frescos al vapor.",
            "chiles-title": "Chiles En Nogada",
            "chiles-description": "Tradicionales chiles poblanos rellenos de un guiso de carne y frutos, cubiertos con suave nogada de nuez y decorados con granada fresca y perejil, un platillo típico de la gastronomía mexicana.",
            "desserts-category": "Postres",
            "cinnamon-roll-title": "Rol De Canela",
            "cinnamon-roll-description": "Esponjoso pan recién horneado con un aromático relleno de canela y azúcar, glaseado con un toque dulce que se derrite en cada bocado.",
            "drinks-category": "Bebidas",
            "affogato-title": "Afogato",
            "affogato-description": "Helado de vainilla servido con café espresso frío, creando un refrescante contraste de sabores cremosos y amargos.",
            "contact-title": "Información y Contacto",
            "reservations-form-title": "Haz una Reserva",
            "form-name-label": "Nombre",
            "form-date-label": "Fecha y Hora",
            "form-people-label": "Número de Personas",
            "reserve-button": "Reservar Mesa",
            "confirmation-message": "En breve nos estaremos comunicando con usted para confirmar la reservación.",
            "location-hours-title": "Ubicación y Horarios",
            "address": "C. Francisco de Miranda 33, Centro, 45500 San Pedro Tlaqueplaque, Jal.",
            "phone-label": "Teléfono:",
            "weekdays-label": "Martes a Domingo:",
            "hours-weekdays": "Martes a Domingo: 09:00 - 22:00",
            "monday-label": "Lunes:",
            "hours-monday": "Lunes: Cerrado",
            "social-media-title": "Síguenos en Redes",
            "footer-text": "&copy; 2024 CineCafeHergal. Todos los derechos reservados.",
            // NUEVAS TRADUCCIONES - ESCÁNER Y RULETA
            "scan-title": "Escanear Código QR",
            "scan-manual-fallback": "O ingresa el código manualmente:",
            "scan-manual-submit": "Verificar",
            "roulette-title": "¡Gira y Gana!",
            "roulette-spin-button": "¡GIRAR!",
            "roulette-result-1": "¡Ganaste 5% de descuento!",
            "roulette-result-2": "¡Ganaste 10% de descuento!",
            "roulette-result-3": "Nada. ¡Suerte la próxima!",
            "roulette-result-4": "¡Vuelve a tirar!"
        },
        en: {
            "app-name": "CineCafeHergal",
            "nav-home": "Home",
            "nav-stories": "Stories",
            "nav-promotions": "Promotions",
            "nav-menu": "Menu",
            "nav-contact": "Contact",
            "nav-scan": "Scan", // NEW
            "video-unsupported": "Your browser does not support the video tag.",
            "app-title": "CineCafeHergal",
            "slogan": "Enjoy the best traditional cuisine with a modern twist.",
            "stories-title": "Our Stories",
            "story-new": "NEW",
            "featured-dishes-title": "Featured Dishes",
            "featured-1-title": "Pepperoni Pizza",
            "featured-1-description": "Artisanal pizza with a crispy crust baked to perfection, topped with melted cheese and thinly sliced, lightly browned pepperoni, accompanied by a touch of Italian spices.",
            "featured-2-title": "Spicy Green Chilaquiles",
            "featured-2-description": "Corn tortilla chips bathed in spicy green sauce, topped with fresh cream, shredded cheese, and purple onion, accompanied by shredded chicken and a touch of cilantro.",
            "featured-3-title": "Red Chilaquiles",
            "featured-3-description": "Crispy corn tortilla chips bathed in a red sauce.",
            "view-menu-button": "View full menu",
            "promotions-title": "Events & Promotions",
            "promo-tag-music": "cinema function",
            "promo-tag-offer": "Offer",
            "promo-tag-special": "Special",
            "promo-1-title": "cinema function",
            "promo-1-description": "Enjoy screened movies. The best films to accompany your meals.",
            "promo-2-title": "2-for-1 Tuesdays on Coffees",
            "promo-2-description": "Bring a friend! Every Tuesday, buy one coffee and get the second one free. Valid on all our specialties.",
            "promo-3-title": "Sunday Brunch",
            "promo-3-description": "End the week in the best way. Our special brunch menu is available from 10:00 AM to 2:00 PM every Sunday.",
            "promo-button-info": "More Information",
            "menu-title": "Our Menu",
            "snacks-category": "Snacks",
            "boneless-title": "BONELESS",
            "boneless-description": "Juicy pieces of breaded and golden chicken breast.",
            "burger-title": "Traditional Burger",
            "burger-description": "Classic juicy meat burger cooked to the ideal doneness, served on a soft bun with fresh lettuce, tomato, onion, and melted cheese, accompanied by golden french fries.",
            "tacos-title": "Stew Tacos",
            "tacos-description": "Soft corn tortillas filled with traditional homemade stews, served hot and accompanied by salsa to taste.",
            "tacos-price": "$20 MXN each",
            "main-dishes-category": "Main Dishes",
            "salmon-title": "Blackberry Cream Salmon",
            "salmon-description": "Salmon fillet seared to perfection, bathed in a delicate blackberry cream with a sweet and sour touch, accompanied by fresh steamed vegetables.",
            "chiles-title": "Chiles En Nogada",
            "chiles-description": "Traditional poblano peppers filled with a stew of meat and fruits, covered with soft walnut cream and decorated with fresh pomegranate and parsley, a typical dish of Mexican gastronomy.",
            "desserts-category": "Desserts",
            "cinnamon-roll-title": "Cinnamon Roll",
            "cinnamon-roll-description": "Fluffy, freshly baked bread with an aromatic cinnamon and sugar filling, glazed with a sweet touch that melts in every bite.",
            "drinks-category": "Drinks",
            "affogato-title": "Affogato",
            "affogato-description": "Vanilla ice cream served with cold espresso coffee, creating a refreshing contrast of creamy and bitter flavors.",
            "contact-title": "Information and Contact",
            "reservations-form-title": "Make a Reservation",
            "form-name-label": "Name",
            "form-date-label": "Date and Time",
            "form-people-label": "Number of People",
            "reserve-button": "Reserve Table",
            "confirmation-message": "We will contact you shortly to confirm the reservation.",
            "location-hours-title": "Location and Hours",
            "address": "C. Francisco de Miranda 33, Centro, 45500 San Pedro Tlaqueplaque, Jal.",
            "phone-label": "Phone:",
            "weekdays-label": "Tuesday to Sunday:",
            "hours-weekdays": "Tuesday to Sunday: 09:00 - 22:00",
            "monday-label": "Monday:",
            "hours-monday": "Monday: Closed",
            "social-media-title": "Follow Us on Social Media",
            "footer-text": "&copy; 2024 CineCafeHergal. All rights reserved.",
            // NEW TRANSLATIONS - SCANNER & ROULETTE
            "scan-title": "Scan QR Code",
            "scan-manual-fallback": "Or enter the code manually:",
            "scan-manual-submit": "Verify",
            "roulette-title": "Spin and Win!",
            "roulette-spin-button": "SPIN!",
            "roulette-result-1": "You won 5% off!",
            "roulette-result-2": "You won 10% off!",
            "roulette-result-3": "Nothing. Better luck next time!",
            "roulette-result-4": "Spin Again!"
        }
    };

    const flagUrls = {
        us: 'https://upload.wikimedia.org/wikipedia/commons/a/a4/Flag_of_the_United_States.svg',
        mx: 'https://upload.wikimedia.org/wikipedia/commons/f/fc/Flag_of_Mexico.svg'
    };

    let currentLang = 'es';
    const translateButtonDesktop = document.getElementById('translate-button');
    const translateButtonMobile = document.getElementById('translate-button-mobile');
    const flagIconDesktop = document.getElementById('flag-icon-desktop');
    const flagIconMobile = document.getElementById('flag-icon-mobile');
    
    function setLanguage(lang) {
        currentLang = lang;
        document.documentElement.lang = lang; 
        
        document.querySelectorAll('[data-lang]').forEach(element => {
            const key = element.getAttribute('data-lang');
            if (translations[lang] && translations[lang][key]) {
                if (element.tagName === 'INPUT' && element.hasAttribute('placeholder')) {
                    element.setAttribute('placeholder', translations[lang][key]);
                } else {
                    element.textContent = translations[lang][key];
                }
            }
        });

        if (flagIconDesktop && flagIconMobile) {
            if (lang === 'es') {
                flagIconDesktop.src = flagUrls.us;
                flagIconMobile.src = flagUrls.us;
                flagIconDesktop.alt = "USA Flag";
                flagIconMobile.alt = "USA Flag";
            } else {
                flagIconDesktop.src = flagUrls.mx;
                flagIconMobile.src = flagUrls.mx;
                flagIconDesktop.alt = "Bandera de México";
                flagIconMobile.alt = "Bandera de México";
            }
        }
    }

    setLanguage(currentLang); // Set initial language

    if (translateButtonDesktop) {
        translateButtonDesktop.addEventListener('click', () => {
            currentLang = currentLang === 'es' ? 'en' : 'es';
            setLanguage(currentLang);
        });
    }

    if (translateButtonMobile) {
        translateButtonMobile.addEventListener('click', () => {
            currentLang = currentLang === 'es' ? 'en' : 'es';
            setLanguage(currentLang);
        });
    }

    // ===================================================================
    // 6. (NUEVO) QR Scanner and Roulette Logic
    // ===================================================================

    // --- Selectores de elementos ---
    const scanButton = document.getElementById('scan-qr-button');
    const scannerModal = document.getElementById('qr-scanner-modal');
    // CORRECCIÓN: Renombrar variable del botón para evitar conflicto con la función
    const closeScannerModal_btn = document.getElementById('close-scanner-modal');
    const manualCodeInput = document.getElementById('manual-code-input');
    const manualCodeSubmit = document.getElementById('manual-code-submit');
    const qrScanResult = document.getElementById('qr-scan-result');
    const qrReaderElement = document.getElementById('qr-reader');

    const rouletteModal = document.getElementById('roulette-modal');
    // CORRECCIÓN: Renombrar variable del botón para evitar conflicto con la función
    const closeRouletteModal_btn = document.getElementById('close-roulette-modal');
    const spinButton = document.getElementById('spin-roulette-button');
    const wheel = document.getElementById('roulette-wheel');
    const rouletteResult = document.getElementById('roulette-result');

    // --- Variables de estado ---
    const correctPassword = "12002195"; // La contraseña que has definido
    const rouletteOptions = [
        { key: "roulette-result-1", text: "5% OFF" },  // Premio 1
        { key: "roulette-result-2", text: "10% OFF" }, // Premio 2
        { key: "roulette-result-3", text: "NADA" },    // Premio 3
        { key: "roulette-result-4", text: "VUELVE A TIRAR" } // Premio 4
    ];
    let html5QrCode = null; // Instancia del escáner
    let isSpinning = false; // Para evitar giros múltiples

    // --- Funciones del Modal Escáner ---

    function openScannerModal() {
        if (scannerModal) {
            scannerModal.classList.remove('hidden');
            body.classList.add('menu-open'); // Reusa clase para bloquear scroll
            startScanner(); // Inicia la cámara al abrir
        }
    }

    function closeScannerModal() {
        if (scannerModal) {
            scannerModal.classList.add('hidden');
            body.classList.remove('menu-open');
            stopScanner(); // Detiene la cámara al cerrar
        }
    }

    function startScanner() {
        // Si el elemento no existe o ya hay un escáner, no hacer nada
        if (!qrReaderElement || html5QrCode) return; 

        try {
            html5QrCode = new Html5Qrcode("qr-reader");
            const qrCodeSuccessCallback = (decodedText, decodedResult) => {
                // Éxito en el escaneo
                console.log(`Code matched: ${decodedText}`);
                verifyCode(decodedText);
            };

            const config = { fps: 10, qrbox: { width: 250, height: 250 } };

            // Inicia el escáner con la cámara trasera
            html5QrCode.start({ facingMode: "environment" }, config, qrCodeSuccessCallback)
                .catch(err => {
                    console.warn(`Error al iniciar escáner: ${err}`);
                    if(qrScanResult) qrScanResult.textContent = "Error al iniciar la cámara. Usa el input manual.";
                });
        } catch (err) {
            console.error("Error al inicializar Html5Qrcode:", err);
            if(qrScanResult) qrScanResult.textContent = "Error de escáner. Usa el input manual.";
        }
    }

    function stopScanner() {
        if (html5QrCode) {
            try {
                html5QrCode.stop().then(() => {
                    console.log("Escáner detenido.");
                }).catch(err => {
                    console.warn(`Error al detener escáner: ${err}`);
                });
                html5QrCode = null; // Limpia la instancia
            } catch (err) {
                console.error("Error al detener escáner:", err);
                html5QrCode = null;
            }
        }
    }

    function verifyCode(code) {
        if (code === correctPassword) {
            qrScanResult.textContent = "¡Código correcto! Abriendo ruleta...";
            qrScanResult.classList.remove('text-red-500');
            qrScanResult.classList.add('text-green-500');
            
            setTimeout(() => {
                closeScannerModal();
                openRouletteModal();
                qrScanResult.textContent = ""; // Resetea mensaje
                qrScanResult.classList.remove('text-green-500');
                if(manualCodeInput) manualCodeInput.value = "";
            }, 1500);
        } else {
            qrScanResult.textContent = "Código incorrecto. Intenta de nuevo.";
            qrScanResult.classList.add('text-red-500');
            if(manualCodeInput) manualCodeInput.value = "";
        }
    }

    // --- Funciones del Modal Ruleta ---

    function openRouletteModal() {
        if (rouletteModal) {
            rouletteModal.classList.remove('hidden');
            body.classList.add('menu-open');
            resetRoulette(); // Prepara la ruleta
        }
    }

    function closeRouletteModal() {
        if (rouletteModal) {
            rouletteModal.classList.add('hidden');
            body.classList.remove('menu-open');
            resetRoulette(); // Resetea al cerrar
        }
    }

    function resetRoulette() {
         if (wheel) {
            wheel.style.transition = 'none'; // Quita transición para reseteo instantáneo
            wheel.style.transform = 'rotate(0deg)'; // Vuelve al inicio
         }
         if (rouletteResult) {
            rouletteResult.textContent = "";
            rouletteResult.classList.remove('text-green-400', 'text-yellow-400', 'text-red-400');
         }
         if (spinButton) {
            spinButton.disabled = false; // Habilita botón
         }
         isSpinning = false;
    }

    function spinWheel() {
        if (isSpinning) return; // No hacer nada si ya está girando
        isSpinning = true;
        spinButton.disabled = true;
        rouletteResult.textContent = "";

        const totalOptions = rouletteOptions.length; // 4 opciones
        const prizeIndex = Math.floor(Math.random() * totalOptions); // 0, 1, 2, o 3
        const prize = rouletteOptions[prizeIndex];
        
        // --- Cálculo de Rotación ---
        // 1. Rotaciones base (para que gire varias veces)
        const baseRotations = (Math.floor(Math.random() * 6) + 5) * 360; // 5-10 giros
        
        // 2. Ángulo del premio
        // Cada segmento mide 90 grados (360 / 4)
        // Segmento 0 (5%): 0-90 deg. Centro ~45
        // Segmento 1 (10%): 90-180 deg. Centro ~135
        // Segmento 2 (Nada): 180-270 deg. Centro ~225
        // Segmento 3 (Tirar): 270-360 deg. Centro ~315
        const segmentAngle = 360 / totalOptions;
        // Posición aleatoria DENTRO del segmento del premio
        const prizeAngle = (prizeIndex * segmentAngle) + (Math.random() * (segmentAngle - 20) + 10);
        
        // 3. Rotación total
        // La flecha está arriba (0 deg). Queremos que el ángulo del premio aterrice ahí.
        // Rotamos en negativo para que el premio "suba" a la flecha.
        const totalRotation = baseRotations - prizeAngle;

        if (wheel) {
            // Aplica la transición y el giro
            wheel.style.transition = 'transform 4s cubic-bezier(0.25, 0.1, 0.25, 1)';
            wheel.style.transform = `rotate(${totalRotation}deg)`;
        }

        // Muestra el resultado después de que termine la animación
        setTimeout(() => {
            displayPrize(prize);
            
            // Si el premio es "Vuelve a tirar", habilita el botón
            if (prize.key === "roulette-result-4") {
                isSpinning = false; // Permite volver a girar
                spinButton.disabled = false;
            } else {
                // Es un premio final, el botón queda deshabilitado
            }
        }, 4100); // Un poco después de que la transición de 4s termine
    }

    function displayPrize(prize) {
        // Obtiene el texto del premio del objeto de traducciones
        const prizeText = translations[currentLang][prize.key] || prize.text;
        if (rouletteResult) {
            rouletteResult.textContent = prizeText;
            // Añade color según el premio
            if (prize.key.includes("1") || prize.key.includes("2")) { // 5% o 10%
                rouletteResult.classList.add('text-green-400');
            } else if (prize.key.includes("3")) { // Nada
                rouletteResult.classList.add('text-red-400');
            } else { // Vuelve a tirar
                rouletteResult.classList.add('text-yellow-400');
            }
        }
    }

    // --- Event Listeners para QR/Ruleta ---
    if (scanButton) {
        scanButton.addEventListener('click', (e) => {
            e.preventDefault();
            closeMenu(); // Cierra el menú lateral primero
            openScannerModal();
        });
    }

    // CORRECCIÓN: Usar la variable del botón renombrada
    if (closeScannerModal_btn) {
        // Llamar a la FUNCIÓN closeScannerModal
        closeScannerModal_btn.addEventListener('click', closeScannerModal);
    }

    if (manualCodeSubmit) {
        manualCodeSubmit.addEventListener('click', () => {
            if (manualCodeInput && manualCodeInput.value) {
                verifyCode(manualCodeInput.value);
            }
        });
    }

    // CORRECCIÓN: Usar la variable del botón renombrada
    if (closeRouletteModal_btn) {
        // Llamar a la FUNCIÓN closeRouletteModal
        closeRouletteModal_btn.addEventListener('click', closeRouletteModal);
    }

    if (spinButton) {
        spinButton.addEventListener('click', spinWheel);
    }

}); // Fin de DOMContentLoaded

