// ----- Shared by pro.html (accounts for professionals) and marketplace.html -----
// For now everything is saved in localStorage, so it only exists on this device.
// When the Python back end is ready, loadPros() / savePros() are the two places that will talk to it.

// ----- Language -----
const language = localStorage.getItem("language") || "es";

const translations = {
    en: {
        locale: "en-GB",
        themeAuto: "🌗 Auto",
        themeLight: "☀️ Light",
        themeDark: "🌙 Dark",
        // accounts
        proTitle: "Abant for professionals",
        proIntro: "Create your account, add your services and prices, and publish your page in the Abant marketplace.",
        signUp: "Create account",
        logIn: "Log in",
        logOut: "Log out",
        yourName: "Your name",
        email: "Email",
        password: "Password",
        passwordHint: "At least 6 characters",
        signUpError: "Please fill in your name, a valid email and a password of 6 or more characters.",
        emailTaken: "There's already an account with that email on this device. Log in instead.",
        logInError: "Wrong email or password.",
        hello: "Hi",
        deviceOnly: "For now your account is saved only on this device. When the Abant server is ready, it will be saved there.",
        businessProfile: "Business profile",
        businessName: "Business name",
        category: "Main category",
        chooseCategory: "Choose a category",
        city: "City",
        whatsapp: "WhatsApp (10 digits)",
        bio: "About you",
        bioPlaceholder: "What you do, where you work, what makes you special…",
        saveProfile: "Save profile",
        saved: "Saved ✓",
        services: "Services",
        serviceName: "Service",
        price: "Price ($)",
        minutes: "Minutes",
        addService: "+ Add service",
        serviceError: "Please fill in the service, price and minutes.",
        quickAdd: "Quick add",
        noServices: "No services yet.",
        delete: "Delete",
        publish: "Marketplace",
        published: "Your page is published in the marketplace.",
        notPublished: "Your page is not published yet.",
        publishButton: "Publish my page",
        unpublishButton: "Hide my page",
        missing: "Before publishing, add:",
        viewMyPage: "View my page",
        myAgenda: "Go to my agenda",
        // marketplace
        marketTitle: "Find your beauty professional",
        marketIntro: "Browse services and prices, then ask for a cita on WhatsApp.",
        searchPlaceholder: "🔍 Search a name or service",
        allCategories: "All",
        allCities: "All cities",
        from: "From",
        servicesCount: "services",
        example: "Example",
        noResults: "No professionals found.",
        joinAsPro: "Are you a professional? Join",
        back: "‹ Back",
        chooseServices: "Choose your services",
        preferredDate: "Preferred day",
        preferredTime: "Preferred time",
        yourNameClient: "Your name",
        askOnWhatsApp: "Ask for a cita on WhatsApp",
        exampleNoBooking: "This is an example profile, so it can't take bookings.",
        chooseOneService: "Choose at least one service.",
        bookingMessage: "Hi {business}! I found you on Abant. I'd like to book: {services}.",
        bookingDay: "Preferred day: {day}.",
        bookingTime: "Preferred time: {time}.",
        bookingName: "My name is {name}.",
        total: "Total"
    },
    es: {
        locale: "es-MX",
        themeAuto: "🌗 Automático",
        themeLight: "☀️ Claro",
        themeDark: "🌙 Oscuro",
        proTitle: "Abant para profesionales",
        proIntro: "Crea tu cuenta, agrega tus servicios y precios, y publica tu página en el marketplace de Abant.",
        signUp: "Crear cuenta",
        logIn: "Iniciar sesión",
        logOut: "Cerrar sesión",
        yourName: "Tu nombre",
        email: "Correo",
        password: "Contraseña",
        passwordHint: "Mínimo 6 caracteres",
        signUpError: "Por favor, escribe tu nombre, un correo válido y una contraseña de 6 caracteres o más.",
        emailTaken: "Ya hay una cuenta con ese correo en este dispositivo. Mejor inicia sesión.",
        logInError: "Correo o contraseña incorrectos.",
        hello: "Hola",
        deviceOnly: "Por ahora tu cuenta se guarda solo en este dispositivo. Cuando el servidor de Abant esté listo, se guardará ahí.",
        businessProfile: "Perfil del negocio",
        businessName: "Nombre del negocio",
        category: "Categoría principal",
        chooseCategory: "Elige una categoría",
        city: "Ciudad",
        whatsapp: "WhatsApp (10 dígitos)",
        bio: "Sobre ti",
        bioPlaceholder: "Qué haces, dónde trabajas, qué te hace especial…",
        saveProfile: "Guardar perfil",
        saved: "Guardado ✓",
        services: "Servicios",
        serviceName: "Servicio",
        price: "Precio ($)",
        minutes: "Minutos",
        addService: "+ Agregar servicio",
        serviceError: "Por favor, completa el servicio, el precio y los minutos.",
        quickAdd: "Agregar rápido",
        noServices: "Todavía no hay servicios.",
        delete: "Eliminar",
        publish: "Marketplace",
        published: "Tu página está publicada en el marketplace.",
        notPublished: "Tu página todavía no está publicada.",
        publishButton: "Publicar mi página",
        unpublishButton: "Ocultar mi página",
        missing: "Antes de publicar, agrega:",
        viewMyPage: "Ver mi página",
        myAgenda: "Ir a mi agenda",
        marketTitle: "Encuentra a tu profesional de belleza",
        marketIntro: "Mira servicios y precios, y pide tu cita por WhatsApp.",
        searchPlaceholder: "🔍 Busca un nombre o servicio",
        allCategories: "Todas",
        allCities: "Todas las ciudades",
        from: "Desde",
        servicesCount: "servicios",
        example: "Ejemplo",
        noResults: "No se encontraron profesionales.",
        joinAsPro: "¿Eres profesional? Únete",
        back: "‹ Volver",
        chooseServices: "Elige tus servicios",
        preferredDate: "Día que prefieres",
        preferredTime: "Hora que prefieres",
        yourNameClient: "Tu nombre",
        askOnWhatsApp: "Pedir cita por WhatsApp",
        exampleNoBooking: "Este es un perfil de ejemplo, así que no recibe citas.",
        chooseOneService: "Elige al menos un servicio.",
        bookingMessage: "¡Hola {business}! Te encontré en Abant. Me gustaría agendar: {services}.",
        bookingDay: "Día que prefiero: {day}.",
        bookingTime: "Hora que prefiero: {time}.",
        bookingName: "Me llamo {name}.",
        total: "Total"
    }
};

function t(key) {
    return translations[language][key];
}

function translatePage() {
    document.documentElement.lang = language;
    document.querySelectorAll("[data-text]").forEach(function (element) {
        element.textContent = t(element.dataset.text);
    });
    document.querySelectorAll("[data-placeholder]").forEach(function (element) {
        element.placeholder = t(element.dataset.placeholder);
    });
}

// "Nails / Uñas" -> "Uñas" in Spanish, "Nails" in English
function localName(name) {
    const parts = name.split(" / ");
    if (language === "es") {
        return parts.pop();
    }
    return parts[0];
}

// ----- Language and theme menus (same settings as the agenda) -----
function setUpMenus() {
    const languageSelect = document.getElementById("language-select");
    languageSelect.value = language;
    languageSelect.addEventListener("change", function () {
        localStorage.setItem("language", languageSelect.value);
        location.reload();
    });

    const themeSelect = document.getElementById("theme-select");
    const phoneDark = window.matchMedia("(prefers-color-scheme: dark)");
    themeSelect.value = localStorage.getItem("theme") || "auto";
    function applyTheme() {
        const theme = themeSelect.value;
        const dark = theme === "dark" || (theme === "auto" && phoneDark.matches);
        document.documentElement.classList.toggle("dark", dark);
    }
    applyTheme();
    themeSelect.addEventListener("change", function () {
        localStorage.setItem("theme", themeSelect.value);
        applyTheme();
    });
    phoneDark.addEventListener("change", applyTheme);
}

// ----- Categories -----
const categories = [
    { id: "nails", name: "Nails / Uñas", icon: "💅" },
    { id: "lashes", name: "Lashes & brows / Pestañas y cejas", icon: "👁️" },
    { id: "hair", name: "Hair / Cabello", icon: "💇‍♀️" },
    { id: "skin", name: "Facials & skin / Faciales y piel", icon: "🧖‍♀️" },
    { id: "waxing", name: "Waxing / Depilación", icon: "🌸" },
    { id: "makeup", name: "Makeup / Maquillaje", icon: "💄" },
    { id: "massage", name: "Massage / Masajes", icon: "💆‍♀️" }
];

function categoryById(id) {
    return categories.find(function (category) {
        return category.id === id;
    });
}

// Common beauty services for "Quick add" (same as the agenda's catalog)
const commonServices = [
    { name: "Nails / Uñas", price: 300, duration: 120 },
    { name: "Gelish", price: 150, duration: 60 },
    { name: "Gelish feet / Gelish pies", price: 200, duration: 60 },
    { name: "Pedicure / Pedicura", price: 400, duration: 120 },
    { name: "Gel removal / Retiro de gel", price: 50, duration: 30 },
    { name: "Lash lifting / Lifting de pestañas", price: 200, duration: 60 },
    { name: "Eyebrows / Cejas", price: 200, duration: 60 },
    { name: "Facial", price: 350, duration: 90 },
    { name: "Wax eyebrows / Cera en cejas", price: 100, duration: 40 },
    { name: "Express hairstyle / Peinado express", price: 200, duration: 90 }
];

// ----- Professionals (saved on this device for now) -----
function loadPros() {
    return JSON.parse(localStorage.getItem("abantPros")) || [];
}

function savePros(pros) {
    localStorage.setItem("abantPros", JSON.stringify(pros));
}

function lowestPrice(pro) {
    if (pro.services.length === 0) {
        return 0;
    }
    return Math.min.apply(null, pro.services.map(function (service) {
        return service.price;
    }));
}

// Turns minutes into "1 h 30 min"
function lengthText(minutes) {
    let text = "";
    if (minutes >= 60) {
        text = Math.floor(minutes / 60) + " h";
    }
    if (minutes % 60 > 0) {
        text = (text + " " + (minutes % 60) + " min").trim();
    }
    return text;
}

// Passwords are never saved as they are typed: only a scrambled version (a hash).
// Real accounts will be checked by the server later; this keeps the password out of plain sight until then.
async function hashPassword(password, salt) {
    const bytes = new TextEncoder().encode(salt + password);
    const digest = await crypto.subtle.digest("SHA-256", bytes);
    return Array.from(new Uint8Array(digest)).map(function (b) {
        return b.toString(16).padStart(2, "0");
    }).join("");
}

function newSalt() {
    const bytes = crypto.getRandomValues(new Uint8Array(16));
    return Array.from(bytes).map(function (b) {
        return b.toString(16).padStart(2, "0");
    }).join("");
}
