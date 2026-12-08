const params = new URLSearchParams(window.location.search);
const ci = params.get("ci");
const lang = (params.get("lang") || "ES").toUpperCase();

document.addEventListener("DOMContentLoaded", () => {
    cargarIdioma(lang, () => {
        cargarConfiguracion();
        inicializarMenuMovil();
        inicializarBuscadorPerfil();
        actualizarEnlacesHeader();
        cargarScriptPerfil();
    });
});

function cargarIdioma(idioma, callback) {
    const script = document.createElement("script");
    script.src = `./conf/config${idioma}.json`;
    script.onload = callback;
    script.onerror = () => {
        if (idioma !== "ES") cargarIdioma("ES", callback);
    };
    document.head.appendChild(script);
}

function actualizarEnlacesHeader() {
    document.querySelector(".header-link").href = `./index.html?lang=${lang}`;
    document.querySelector(".header-logo a").href = `./profile.html?ci=29661835&lang=${lang}`;
}

function cargarConfiguracion() {
    document.getElementById("profile-text").textContent = config.profile;
    document.getElementById("site").innerHTML =
        `${config.site[0]}<span class="ucv">${config.site[1]}</span>${config.site[2]}`;
    document.getElementById("input-search").placeholder = `${config.name}...`;
    document.getElementById("btn-search").textContent = config.search;
    document.getElementById("copyRight").textContent = config.copyRight;

    document.getElementById("label-color").textContent = `${config.color}:`;
    document.getElementById("label-language").textContent = `${config.language}:`;
}

function cargarScriptPerfil() {
    if (!ci) return;

    const script = document.createElement("script");
    script.src = `./${ci}/profile.json`;
    script.onload = () => mostrarPerfil();
    document.head.appendChild(script);
}

function asignarCampoMultiple(idLabel, idVal, valor, etiquetas) {
    const esPlural = Array.isArray(valor) && valor.length > 1;
    const textoLabel = esPlural ? etiquetas[1] : etiquetas[0];
    const textoValor = Array.isArray(valor) ? valor.join(", ") : valor;

    document.getElementById(idLabel).textContent = `${textoLabel}:`;
    document.getElementById(idVal).textContent = textoValor;
}

function mostrarPerfil() {
    document.title = profile.name;

    document.getElementById("profile-img-big").srcset =
        `./${profile.ci}/${profile.ci}Big${profile.image_ext}`;
    const imgSmall = document.getElementById("profile-img-small");
    imgSmall.src = `./${profile.ci}/${profile.ci}Small${profile.image_ext}`;
    imgSmall.alt = profile.name;

    document.getElementById("profile-name").textContent = profile.name;
    document.getElementById("profile-description").textContent = profile.description;
    document.getElementById("val-color").textContent = profile.color;

    asignarCampoMultiple("label-book", "val-book", profile.book, config.book);
    asignarCampoMultiple("label-music", "val-music", profile.music, config.music);
    asignarCampoMultiple("label-video-game", "val-video-game", profile.video_game, config.video_game);

    document.getElementById("val-language").textContent =
        Array.isArray(profile.language) ? profile.language.join(", ") : profile.language;

    const enlaceEmail = `<a onclick="this.classList.add('clicado')" class="email" href="mailto:${profile.email}">${profile.email}</a>`;
    document.getElementById("label-email").innerHTML = config.email.replace("[email]", enlaceEmail);
}

function inicializarBuscadorPerfil() {
    const form = document.getElementById("search-form");
    const input = document.getElementById("input-search");

    form.addEventListener("submit", (e) => {
        e.preventDefault();
        const query = encodeURIComponent(input.value.trim());
        window.location.href = `./index.html?lang=${lang}&search=${query}`;
    });
}

function inicializarMenuMovil() {
    const btnMenu = document.querySelector(".menu-dispositivos-moviles");
    const nav = document.querySelector(".nav-principal");

    btnMenu.addEventListener("click", () => {
        nav.classList.toggle("menu-abierto");
    });
}