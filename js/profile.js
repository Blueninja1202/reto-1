document.addEventListener("DOMContentLoaded", () => {
    cargarConfiguracion();
    cargarScriptPerfil();
});

function cargarConfiguracion() {
    document.getElementById("site").innerHTML =
        `${config.site[0]}<span class="ucv">${config.site[1]}</span>${config.site[2]}`;
    document.getElementById("input-search").placeholder = `${config.name}...`;
    document.getElementById("btn-search").textContent = config.search;
    document.getElementById("copyRight").textContent = config.copyRight;

    // Etiquetas fijas de la interfaz
    document.getElementById("label-color").textContent = `${config.color}:`;
    document.getElementById("label-language").textContent = `${config.language}:`;
    document.getElementById("label-email").textContent = `${config.email}: `;
}

function cargarScriptPerfil() {
    const params = new URLSearchParams(window.location.search);
    const ci = params.get("ci");

    if (!ci) return;

    const script = document.createElement("script");
    script.src = `./${ci}/profile.json`;
    script.onload = () => mostrarPerfil();
    document.head.appendChild(script);
}

// Selecciona singular o plural según la cantidad de elementos en el arreglo
function asignarCampoMultiple(idLabel, idVal, valor, etiquetas) {
    const esPlural = Array.isArray(valor) && valor.length > 1;
    const textoLabel = esPlural ? etiquetas[1] : etiquetas[0];
    const textoValor = Array.isArray(valor) ? valor.join(", ") : valor;

    document.getElementById(idLabel).textContent = `${textoLabel}:`;
    document.getElementById(idVal).textContent = textoValor;
}

function mostrarPerfil() {
    document.title = profile.name;

    // Imágenes responsive (Big para PC, Small para móvil/tablet)
    document.getElementById("profile-img-big").srcset =
        `./${profile.ci}/${profile.ci}Big${profile.image_ext}`;

    const imgSmall = document.getElementById("profile-img-small");
    imgSmall.src = `./${profile.ci}/${profile.ci}Small${profile.image_ext}`;
    imgSmall.alt = profile.name;

    // Datos básicos
    document.getElementById("profile-name").textContent = profile.name;
    document.getElementById("profile-description").textContent = profile.description;
    document.getElementById("val-color").textContent = profile.color;

    // Campos con singular/plural (book, music, video_game)
    asignarCampoMultiple("label-book", "val-book", profile.book, config.book);
    asignarCampoMultiple("label-music", "val-music", profile.music, config.music);
    asignarCampoMultiple("label-video-game", "val-video-game", profile.video_game, config.video_game);

    // Lenguajes (arreglo unido por comas)
    document.getElementById("val-language").textContent =
        Array.isArray(profile.language) ? profile.language.join(", ") : profile.language;

    // Correo electrónico
    const emailEl = document.getElementById("val-email");
    emailEl.href = `mailto:${profile.email}`;
    emailEl.textContent = profile.email;
}