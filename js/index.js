const params = new URLSearchParams(window.location.search);
const lang = (params.get("lang") || "ES").toUpperCase();

document.addEventListener("DOMContentLoaded", () => {
    cargarIdioma(lang, () => {
        cargarConfiguracion();
        cargarPerfiles(profiles);
        actualizarEnlacesHeader();
    });
});

function cargarIdioma(idioma, callback) {
    const script = document.createElement("script");
    script.src = `./conf/config${idioma}.json`;
    script.onload = callback;
    // Si alguien escribe un idioma que no existe en la URL, carga ES por defecto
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
    document.getElementById("site").innerHTML = 
        `${config.site[0]}<span class="ucv">${config.site[1]}</span>${config.site[2]}`;
    document.getElementById("input-search").placeholder = `${config.name}...`;
    document.getElementById("btn-search").textContent = config.search;
    document.getElementById("semester").textContent = config.semester;
    document.getElementById("copyRight").textContent = config.copyRight;
}

function cargarPerfiles(lista) {
    const contenedor = document.getElementById("container_person");
    contenedor.innerHTML = "";

    lista.forEach((perfil) => {
        const card = document.createElement("div");
        card.classList.add("card");

        card.innerHTML = `
            <picture>
                <source media="(min-width: 769px)" srcset="./${perfil.ci}/${perfil.ci}Big${perfil.image_ext}">
                <img src="./${perfil.ci}/${perfil.ci}Small${perfil.image_ext}" alt="${perfil.name}">
            </picture>
            <div class="card-info">
                <p>${perfil.name}</p>
            </div>
        `;

        // Conserva el idioma al ir al perfil
        card.addEventListener("click", () => {
            window.location.href = `./profile.html?ci=${perfil.ci}&lang=${lang}`;
        });

        contenedor.appendChild(card);
    });
}