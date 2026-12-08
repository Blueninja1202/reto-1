document.addEventListener("DOMContentLoaded", () => {
    cargarConfiguracion();
});

function cargarConfiguracion() {
    // Título del sitio: ["ATI", "[UCV]", "Log"]
    document.getElementById("site").innerHTML = 
        `${config.site[0]}<span class="ucv">${config.site[1]}</span>${config.site[2]}`;

    // Buscador
    document.getElementById("input-search").placeholder = `${config.name}...`;
    document.getElementById("btn-search").textContent = config.search;

    // Semestre y footer
    document.getElementById("semester").textContent = config.semester;
    document.getElementById("copyRight").textContent = config.copyRight;
}