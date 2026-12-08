document.addEventListener("DOMContentLoaded", () => {
    cargarConfiguracion();
    cargarPerfiles(profiles);
});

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

        card.addEventListener("click", () => {
            window.location.href = `./profile.html?ci=${perfil.ci}`;
        });

        contenedor.appendChild(card);
    });
}