/*==================================================
    DRAWNIKO - LIGHTBOX UNIVERSAL
==================================================*/

document.addEventListener("DOMContentLoaded", () => {

    const imagenes = document.querySelectorAll(`
        .imagen_del_trabajo,
        .imagen_lateral,
        .imagen_mk,
        .imagen_del_trabajo_idvisual,
        .contenido_trabajo .trabajo,
        .contenido_trabajo .Cevichetón
    `);

    if (!imagenes.length) return;

    // Crear el visor automáticamente

    const lightbox = document.createElement("dialog");

    lightbox.className = "lightbox";

    lightbox.setAttribute(
        "aria-label",
        "Vista ampliada del trabajo"
    );

    lightbox.innerHTML = `
        <div class="lightbox__toolbar">

            <button class="lightbox__close"
                    type="button"
                    aria-label="Cerrar imagen">
                &times;
            </button>

        </div>

        <div class="lightbox__content">

            <img class="lightbox__image" alt="">

        </div>

        <div class="lightbox__footer">

            <p class="lightbox__caption"></p>

            <a class="lightbox__link"
               target="_blank"
               rel="noopener noreferrer"
               hidden>
                Visitar sitio web
            </a>

        </div>
    `;

    document.body.appendChild(lightbox);

    const imagenAmpliada = lightbox.querySelector(
        ".lightbox__image"
    );

    const titulo = lightbox.querySelector(
        ".lightbox__caption"
    );

    const botonCerrar = lightbox.querySelector(
        ".lightbox__close"
    );

    const enlaceWeb = lightbox.querySelector(
        ".lightbox__link"
    );

    let imagenActiva = null;

    // Obtener el título correspondiente

    function obtenerTitulo(imagen) {

        const contenedor = imagen.closest(
            ".contenedor_central, " +
            ".contenedor_central_mk, " +
            ".contenido_trabajo"
        );

        if (!contenedor) {
            return imagen.alt || "Drawniko";
        }

        const elementos = contenedor.querySelectorAll(
            ".nombre_del_trabajo, " +
            ".presentacion__titulo, img"
        );

        let nombre = "";

        for (const elemento of elementos) {

            if (elemento === imagen) break;

            if (elemento.matches(
                ".nombre_del_trabajo, .presentacion__titulo"
            )) {
                nombre = elemento.textContent.trim();
            }
        }

        return nombre || imagen.alt || "Drawniko";
    }

    // Abrir visor

    function abrirLightbox(imagen) {

        if (lightbox.open) return;

        imagenActiva = imagen;

        imagenAmpliada.src =
            imagen.dataset.full ||
            imagen.currentSrc ||
            imagen.src;

        imagenAmpliada.alt = imagen.alt || "Trabajo";

        titulo.textContent = obtenerTitulo(imagen);

        // Conservar los enlaces de proyectos web

        const enlaceOriginal = imagen.closest("a[href]");

        if (enlaceOriginal) {

            enlaceWeb.href = enlaceOriginal.href;
            enlaceWeb.hidden = false;

        } else {

            enlaceWeb.hidden = true;
            enlaceWeb.removeAttribute("href");
        }

        document.body.classList.add("lightbox-open");

        lightbox.showModal();

        botonCerrar.focus();
    }

    // Cerrar visor

    function cerrarLightbox() {

        if (lightbox.open) {
            lightbox.close();
        }
    }

    // Activar imágenes

    imagenes.forEach((imagen) => {

        imagen.setAttribute("data-lightbox-ready", "");
        imagen.setAttribute("tabindex", "0");
        imagen.setAttribute("role", "button");
        imagen.setAttribute("aria-haspopup", "dialog");

        imagen.setAttribute(
            "aria-label",
            "Ampliar: " + obtenerTitulo(imagen)
        );

        imagen.addEventListener("click", (evento) => {

            evento.preventDefault();

            abrirLightbox(imagen);
        });

        imagen.addEventListener("keydown", (evento) => {

            if (
                evento.key === "Enter" ||
                evento.key === " "
            ) {
                evento.preventDefault();

                abrirLightbox(imagen);
            }
        });
    });

    // Cerrar mediante botón X

    botonCerrar.addEventListener(
        "click",
        cerrarLightbox
    );

    // Cerrar pulsando la imagen ampliada

    imagenAmpliada.addEventListener(
        "click",
        cerrarLightbox
    );

    // Cerrar pulsando el espacio exterior

    lightbox.addEventListener("click", (evento) => {

        if (
            evento.target === lightbox ||
            evento.target.classList.contains(
                "lightbox__content"
            )
        ) {
            cerrarLightbox();
        }
    });

    // Restaurar página al cerrar, incluido Escape

    lightbox.addEventListener("close", () => {

        document.body.classList.remove("lightbox-open");

        imagenAmpliada.removeAttribute("src");

        if (imagenActiva) {

            imagenActiva.focus({
                preventScroll: true
            });

            imagenActiva = null;
        }
    });

});