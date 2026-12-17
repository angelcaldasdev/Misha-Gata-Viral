// ===== MEJORAS VISUALES · ArcoDev =====
// Se carga después de funciones.js, cuando las tarjetas ya existen.
(() => {
    const barra = document.querySelector(".barra-superior");
    const botonSubir = document.getElementById("botonSubir");

    // Sombra en la barra y botón "volver arriba"
    function alDesplazar() {
        barra.classList.toggle("con-sombra", window.scrollY > 20);
        botonSubir.classList.toggle("visible", window.scrollY > 600);
    }
    window.addEventListener("scroll", alDesplazar, { passive: true });
    botonSubir.addEventListener("click", () => window.scrollTo({ top: 0 }));
    alDesplazar();

    if (!("IntersectionObserver" in window)) return;

    // Aparición suave de los bloques
    const observadorAparicion = new IntersectionObserver((entradas) => {
        entradas.filter((e) => e.isIntersecting).forEach(({ target }, orden) => {
            target.style.transitionDelay = `${orden * 90}ms`;
            target.classList.add("visto");
            observadorAparicion.unobserve(target);
            // Al terminar, se limpian las clases para no afectar el efecto hover
            setTimeout(() => {
                target.classList.remove("revelar", "visto");
                target.style.transitionDelay = "";
            }, 1500);
        });
    }, { threshold: 0.12 });

    document.querySelectorAll(
        ".conoce-foto-caja, .conoce-texto, .dia h2, .paso, .galeria h2, .carrusel, " +
        ".productos h2, .producto-tarjeta, .suscripcion-banner, .social, .donaciones-tarjeta"
    ).forEach((elemento) => {
        elemento.classList.add("revelar");
        observadorAparicion.observe(elemento);
    });

    // Resalta en el menú la sección que se está viendo
    const enlaces = document.querySelectorAll(".nav-principal a");
    const observadorMenu = new IntersectionObserver((entradas) => {
        entradas.filter((e) => e.isIntersecting).forEach(({ target }) => {
            enlaces.forEach((enlace) =>
                enlace.classList.toggle("activo", enlace.hash === `#${target.id}`));
        });
    }, { rootMargin: "-45% 0px -50% 0px" });

    document.querySelectorAll("header[id], section[id]").forEach((s) => observadorMenu.observe(s));
})();
