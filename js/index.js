const params = new URLSearchParams(window.location.search);
const lang = (params.get("lang") || "ES").toUpperCase();
const searchQuery = params.get("search") || "";

document.addEventListener("DOMContentLoaded", () => {
    cargarIdioma(lang, () => {
        cargarConfiguracion();
        inicializarMenuMovil()
        actualizarEnlacesHeader();
        inicializarBuscador();

        if (searchQuery) {
            document.getElementById("input-search").value = searchQuery;
            filtrarPerfiles(searchQuery);
        } else {
            cargarPerfiles(profiles);
        }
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
    document.getElementById("semester").textContent = config.semester;
    document.getElementById("copyRight").textContent = config.copyRight;
}

function inicializarBuscador() {
    const form = document.getElementById("search-form");
    const input = document.getElementById("input-search");

    // Filtra en vivo mientras el usuario escribe
    input.addEventListener("input", (e) => {
        filtrarPerfiles(e.target.value);
    });

    // Evita que el botón "Buscar" o Enter recarguen la página
    form.addEventListener("submit", (e) => {
        e.preventDefault();
        filtrarPerfiles(input.value);
    });
}

function filtrarPerfiles(texto) {
    const query = texto.trim();
    const filtrados = profiles.filter((perfil) =>
        perfil.name.toLowerCase().includes(query.toLowerCase())
    );

    if (filtrados.length === 0) {
        const contenedor = document.getElementById("container_person");
        const mensaje = config.no_results.replace("[query]", query);
        contenedor.innerHTML = `<p class="no-results">${mensaje}</p>`;
    } else {
        cargarPerfiles(filtrados);
    }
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

        card.addEventListener("click", () => {
            window.location.href = `./profile.html?ci=${perfil.ci}&lang=${lang}`;
        });

        contenedor.appendChild(card);
    });
}

function inicializarMenuMovil() {
    const btnMenu = document.querySelector(".menu-dispositivos-moviles");
    const nav = document.querySelector(".nav-principal");

    btnMenu.addEventListener("click", () => {
        nav.classList.toggle("menu-abierto");
    });
}