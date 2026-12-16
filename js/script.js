
// =======================================================
// 1. ACTIVAR SCROLLTRIGGER
// =======================================================

gsap.registerPlugin(ScrollTrigger);


// =======================================================
// 2. BASE DE DATOS SIMULADA
// =======================================================

const catalogo = [

    {
        id: 1,
        titulo: "Inception",
        tipo: "pelicula",
        generos: [
            "Acción",
            "Ciencia ficción",
            "Suspenso"
        ],
        anio: 2010,
        estreno: false,
        exclusivo: false,
        disponibleRenta: true,
        recomendado: true,
        popularidad: 98,
        poster:
            "https://picsum.photos/seed/inception/500/750",
        backdrop:
            "https://picsum.photos/seed/inception-backdrop/1600/700",
        descripcion:
            "Un especialista entra en los sueños de otras personas para realizar una misión extraordinaria."
    },

    {
        id: 2,
        titulo: "La La Land",
        tipo: "pelicula",
        generos: [
            "Drama",
            "Musical",
            "Romance"
        ],
        anio: 2016,
        estreno: false,
        exclusivo: false,
        disponibleRenta: true,
        recomendado: true,
        popularidad: 91,
        poster:
            "https://picsum.photos/seed/lalaland/500/750",
        backdrop:
            "https://picsum.photos/seed/lalaland-backdrop/1600/700",
        descripcion:
            "Una historia sobre sueños, música y las decisiones que tomamos para perseguirlos."
    },

    {
        id: 3,
        titulo: "Jurassic World",
        tipo: "pelicula",
        generos: [
            "Aventura",
            "Acción",
            "Ciencia ficción"
        ],
        anio: 2026,
        estreno: true,
        exclusivo: true,
        disponibleRenta: true,
        recomendado: true,
        popularidad: 97,
        poster:
            "https://picsum.photos/seed/jurassic/500/750",
        backdrop:
            "https://picsum.photos/seed/jurassic-backdrop/1600/700",
        descripcion:
            "Una nueva aventura lleva a los protagonistas a un territorio dominado por criaturas extraordinarias."
    },

    {
        id: 4,
        titulo: "Matrix",
        tipo: "pelicula",
        generos: [
            "Acción",
            "Ciencia ficción"
        ],
        anio: 1999,
        estreno: false,
        exclusivo: true,
        disponibleRenta: true,
        recomendado: true,
        popularidad: 95,
        poster:
            "https://picsum.photos/seed/matrix/500/750",
        backdrop:
            "https://picsum.photos/seed/matrix-backdrop/1600/700",
        descripcion:
            "Un hacker descubre que la realidad que conoce es mucho más compleja de lo que imaginaba."
    },

    {
        id: 5,
        titulo: "El Mundo Mágico",
        tipo: "pelicula",
        generos: [
            "Fantasía",
            "Aventura"
        ],
        anio: 2026,
        estreno: true,
        exclusivo: true,
        disponibleRenta: false,
        recomendado: true,
        popularidad: 96,
        poster:
            "https://picsum.photos/seed/wizard/500/750",
        backdrop:
            "https://picsum.photos/seed/wizard-backdrop/1600/700",
        descripcion:
            "Una nueva generación descubre un mundo lleno de magia y aventuras."
    },

    {
        id: 6,
        titulo: "Emociones",
        tipo: "pelicula",
        generos: [
            "Animación",
            "Familiar",
            "Comedia"
        ],
        anio: 2024,
        estreno: false,
        exclusivo: false,
        disponibleRenta: true,
        recomendado: true,
        popularidad: 94,
        poster:
            "https://picsum.photos/seed/emotions/500/750",
        backdrop:
            "https://picsum.photos/seed/emotions-backdrop/1600/700",
        descripcion:
            "Una aventura animada sobre las emociones y los cambios de crecer."
    },

    {
        id: 7,
        titulo: "Barbie",
        tipo: "pelicula",
        generos: [
            "Comedia",
            "Fantasía"
        ],
        anio: 2023,
        estreno: false,
        exclusivo: false,
        disponibleRenta: true,
        recomendado: false,
        popularidad: 89,
        poster:
            "https://picsum.photos/seed/barbie/500/750",
        backdrop:
            "https://picsum.photos/seed/barbie-backdrop/1600/700",
        descripcion:
            "Una aventura colorida que lleva a sus protagonistas fuera de su mundo conocido."
    },

    {
        id: 8,
        titulo: "Operación Secreta",
        tipo: "pelicula",
        generos: [
            "Acción",
            "Suspenso"
        ],
        anio: 2026,
        estreno: true,
        exclusivo: false,
        disponibleRenta: true,
        recomendado: false,
        popularidad: 90,
        poster:
            "https://picsum.photos/seed/spy/500/750",
        backdrop:
            "https://picsum.photos/seed/spy-backdrop/1600/700",
        descripcion:
            "Un agente debe completar una misión que podría cambiar el destino de varias personas."
    },

    {
        id: 9,
        titulo: "Héroe",
        tipo: "pelicula",
        generos: [
            "Acción",
            "Aventura"
        ],
        anio: 2025,
        estreno: false,
        exclusivo: false,
        disponibleRenta: true,
        recomendado: false,
        popularidad: 87,
        poster:
            "https://picsum.photos/seed/hero/500/750",
        backdrop:
            "https://picsum.photos/seed/hero-backdrop/1600/700",
        descripcion:
            "Un héroe inesperado deberá enfrentarse a una amenaza que nadie vio venir."
    },

    {
        id: 10,
        titulo: "Horizonte",
        tipo: "serie",
        generos: [
            "Drama",
            "Ciencia ficción"
        ],
        anio: 2026,
        estreno: true,
        exclusivo: true,
        disponibleRenta: false,
        recomendado: true,
        popularidad: 99,
        poster:
            "https://picsum.photos/seed/horizon/500/750",
        backdrop:
            "https://picsum.photos/seed/horizon-backdrop/1600/700",
        descripcion:
            "Una serie exclusiva sobre una colonia humana que intenta sobrevivir lejos de la Tierra."
    },

    {
        id: 11,
        titulo: "Los Viajeros",
        tipo: "serie",
        generos: [
            "Aventura",
            "Drama"
        ],
        anio: 2025,
        estreno: false,
        exclusivo: true,
        disponibleRenta: false,
        recomendado: true,
        popularidad: 92,
        poster:
            "https://picsum.photos/seed/travelers/500/750",
        backdrop:
            "https://picsum.photos/seed/travelers-backdrop/1600/700",
        descripcion:
            "Un grupo de viajeros descubre secretos que cambiarán su forma de ver el mundo."
    },

    {
        id: 12,
        titulo: "Noche de Acción",
        tipo: "pelicula",
        generos: [
            "Acción",
            "Suspenso"
        ],
        anio: 2025,
        estreno: false,
        exclusivo: true,
        disponibleRenta: true,
        recomendado: false,
        popularidad: 88,
        poster:
            "https://picsum.photos/seed/action-night/500/750",
        backdrop:
            "https://picsum.photos/seed/action-night-backdrop/1600/700",
        descripcion:
            "Una noche aparentemente normal se convierte en una carrera contra el tiempo."
    }

];


// =======================================================
// 3. BANNERS
// =======================================================

const banners = {

    inicio:
        "img/banners/inicio.png",

    estrenos:
        "img/banners/estrenos.png",

    exclusivo:
        "img/banners/exclusivo.png",

    peliculas:
        "img/banners/peliculas.png",

    series:
        "img/banners/series.png",

    renta:
        "img/banners/renta.png",

    maratones:
        "img/banners/maratones.png"

};


// =======================================================
// 4. ELEMENTOS DEL DOM
// =======================================================

const app =
    document.getElementById("app");

const searchInput =
    document.getElementById("searchInput");

const modalElement =
    document.getElementById("movieModal");

const modalBody =
    document.getElementById("movieModalBody");

let movieModal = null;

if (modalElement) {

    movieModal =
        new bootstrap.Modal(
            modalElement
        );

}


// =======================================================
// 5. CONSULTAS
// =======================================================

function obtenerPeliculas() {

    return catalogo.filter(
        item =>
            item.tipo === "pelicula"
    );

}


function obtenerSeries() {

    return catalogo.filter(
        item =>
            item.tipo === "serie"
    );

}


function obtenerEstrenos() {

    return catalogo.filter(
        item =>
            item.estreno === true
    );

}


function obtenerExclusivos() {

    return catalogo.filter(
        item =>
            item.exclusivo === true
    );

}


function obtenerRentas() {

    return catalogo.filter(
        item =>
            item.disponibleRenta === true
    );

}


function obtenerRecomendados() {

    return catalogo

        .filter(
            item =>
                item.recomendado === true
        )

        .sort(
            (a, b) =>
                b.popularidad -
                a.popularidad
        );

}


function buscarContenido(texto) {

    const termino =
        texto
            .toLowerCase()
            .trim();


    if (!termino) {

        return catalogo;

    }


    return catalogo.filter(
        item => {

            const titulo =
                item.titulo
                    .toLowerCase()
                    .includes(termino);


            const genero =
                item.generos.some(
                    nombre =>
                        nombre
                            .toLowerCase()
                            .includes(termino)
                );


            return titulo || genero;

        }
    );

}


// =======================================================
// 6. CREAR TARJETA
// =======================================================

function crearTarjeta(item) {

    let badges = "";


    if (item.estreno) {

        badges +=
            "<span class=\"movie-badge badge-yellow\">" +
                "ESTRENO" +
            "</span>";

    }


    if (item.exclusivo) {

        badges +=
            "<span class=\"movie-badge badge-blue\">" +
                "EXCLUSIVO" +
            "</span>";

    }


    const tipo =
        item.tipo === "serie"
            ? "Serie"
            : "Película";


    return (

        "<article " +

            "class=\"movie-card\" " +

            "data-movie-id=\"" +
                item.id +
            "\" " +

            "tabindex=\"0\" " +

            "aria-label=\"Ver información de " +
                item.titulo +
            "\"" +

        ">" +


            "<div class=\"poster-wrapper\">" +


                "<img " +

                    "src=\"" +
                        item.poster +
                    "\" " +

                    "alt=\"" +
                        item.titulo +
                    "\" " +

                    "loading=\"lazy\"" +

                ">" +


                "<div class=\"movie-badges\">" +

                    badges +

                "</div>" +


                "<div class=\"movie-hover\">" +


                    "<button " +
                        "class=\"play-button\" " +
                        "type=\"button\"" +
                    ">" +

                        "<i class=\"bi bi-play-fill\"></i>" +

                    "</button>" +


                    "<strong>" +
                        item.titulo +
                    "</strong>" +


                    "<span>" +

                        item.anio +

                        " · " +

                        tipo +

                    "</span>" +


                "</div>" +


            "</div>" +


        "</article>"

    );

}


// =======================================================
// 7. CREAR CARRUSEL
// =======================================================

let contadorCarruseles = 0;


function crearCarrusel(
    titulo,
    peliculas,
    opciones
) {

    if (!opciones) {
        opciones = {};
    }


    if (!peliculas.length) {

        return (

            "<section class=\"catalog-section\">" +

                "<div class=\"section-heading\">" +

                    "<h2>" +
                        titulo +
                    "</h2>" +

                "</div>" +

                "<div class=\"empty-state\">" +

                    "No encontramos contenido " +
                    "para esta sección." +

                "</div>" +

            "</section>"

        );

    }


    contadorCarruseles++;

    const id =
        "carousel-" +
        contadorCarruseles;


    let verTodo = "";


    if (opciones.verTodo) {

        const pagina =
            opciones.href
                ? opciones.href.replace("#", "")
                : "";


        verTodo =

            "<a " +

                "href=\"" +
                    (opciones.href || "#") +
                "\" " +

                "data-page=\"" +
                    pagina +
                "\"" +

            ">" +

                opciones.verTodo +

                " <i class=\"bi bi-chevron-right\"></i>" +

            "</a>";

    }


    const tarjetas =
        peliculas
            .map(crearTarjeta)
            .join("");


    return (

        "<section class=\"catalog-section\">" +


            "<div class=\"section-heading\">" +

                "<h2>" +
                    titulo +
                "</h2>" +

                verTodo +

            "</div>" +


            "<div class=\"movie-carousel-wrapper\">" +


                "<button " +

                    "class=\"movie-arrow movie-prev\" " +

                    "data-target=\"" +
                        id +
                    "\" " +

                    "aria-label=\"Anterior\"" +

                ">" +

                    "<i class=\"bi bi-chevron-left\"></i>" +

                "</button>" +


                "<div " +

                    "class=\"movie-row\" " +

                    "id=\"" +
                        id +
                    "\"" +

                ">" +

                    tarjetas +

                "</div>" +


                "<button " +

                    "class=\"movie-arrow movie-next\" " +

                    "data-target=\"" +
                        id +
                    "\" " +

                    "aria-label=\"Siguiente\"" +

                ">" +

                    "<i class=\"bi bi-chevron-right\"></i>" +

                "</button>" +


            "</div>" +


        "</section>"

    );

}


// =======================================================
// 8. HERO
// =======================================================

function crearHero(
    pagina,
    item,
    etiqueta,
    descripcionExtra
) {

    if (!item) {
        return "";
    }


    const banner =
        banners[pagina] ||
        item.backdrop;


    const descripcion =
        descripcionExtra ||
        item.descripcion;


    return (

        "<section class=\"hero-section\">" +


            "<div " +

                "class=\"hero-background\" " +

                "style=\"background-image: url('" +
                    banner +
                "')\"" +

            "></div>" +


            "<div class=\"hero-overlay\"></div>" +


            "<div " +

                "class=\"container-fluid " +
                "px-4 px-lg-5\"" +

            ">" +


                "<div class=\"hero-content\">" +


                    "<span class=\"eyebrow\">" +

                        etiqueta +

                    "</span>" +


                    "<h1>" +

                        item.titulo +

                    "</h1>" +


                    "<p>" +

                        descripcion +

                    "</p>" +


                    "<div class=\"hero-actions\">" +


                        "<button " +

                            "class=\"btn btn-yellow\" " +

                            "data-movie-id=\"" +
                                item.id +
                            "\"" +

                        ">" +

                            "<i class=\"bi bi-play-fill\"></i>" +

                            " Ver ahora" +

                        "</button>" +


                        "<button " +

                            "class=\"btn btn-outline-light\" " +

                            "data-movie-id=\"" +
                                item.id +
                            "\"" +

                        ">" +

                            "<i class=\"bi bi-plus-lg\"></i>" +

                            " Mi lista" +

                        "</button>" +


                    "</div>" +


                "</div>" +


            "</div>" +


        "</section>"

    );

}


// =======================================================
// 9. QUICK LINKS
// =======================================================

function crearQuickLink(
    titulo,
    subtitulo,
    icono,
    pagina,
    color
) {

    return (

        "<div " +

            "class=\"col-6 col-md-4 col-xl-2\"" +

        ">" +


            "<a " +

                "href=\"#" +
                    pagina +
                "\" " +

                "class=\"quick-card " +
                    color +
                "\" " +

                "data-page=\"" +
                    pagina +
                "\"" +

            ">" +


                "<i class=\"bi " +
                    icono +
                "\"></i>" +


                "<div>" +


                    "<strong>" +
                        titulo +
                    "</strong>" +


                    "<span>" +
                        subtitulo +
                    "</span>" +


                "</div>" +


            "</a>" +


        "</div>"

    );

}


// =======================================================
// 10. INICIO
// =======================================================

function renderInicio() {

    contadorCarruseles = 0;


    const recomendados =
        obtenerRecomendados();


    const estrenos =
        obtenerEstrenos();


    const exclusivos =
        obtenerExclusivos();


    const peliculas =
        obtenerPeliculas().sort(
            (a, b) =>
                b.popularidad -
                a.popularidad
        );


    const hero =
        estrenos[0] ||
        recomendados[0];


    let html = "";


    html +=
        crearHero(
            "inicio",
            hero,
            "VUELVE LA MAGIA DEL CINE",
            "Un viaje inolvidable en el tiempo, que nunca pasa de moda."
        );


    html +=
        "<div " +
            "class=\"quick-links " +
            "container-fluid px-3 px-lg-4\"" +
        ">" +


            "<div class=\"row g-3\">" +


                crearQuickLink(
                    "Renta",
                    "Estrenos al instante",
                    "bi-ticket-perforated-fill",
                    "renta",
                    "yellow"
                ) +


                crearQuickLink(
                    "Estrenos Exclusivos",
                    "Lo más nuevo",
                    "bi-star-fill",
                    "estrenos",
                    "blue"
                ) +


                crearQuickLink(
                    "Contenido Exclusivo",
                    "Solo en Blockbuster",
                    "bi-crown-fill",
                    "exclusivo",
                    "yellow"
                ) +


                crearQuickLink(
                    "Series",
                    "Tus historias favoritas",
                    "bi-play-btn-fill",
                    "series",
                    "blue"
                ) +


                crearQuickLink(
                    "Películas",
                    "Explora el catálogo",
                    "bi-film",
                    "peliculas",
                    "yellow"
                ) +


                crearQuickLink(
                    "Maratones",
                    "Colecciones especiales",
                    "bi-collection-play-fill",
                    "maratones",
                    "blue"
                ) +


            "</div>" +


        "</div>";


    html +=
        "<div class=\"catalog-container\">";


    html +=
        crearCarrusel(
            "Recomendado para ti",
            recomendados,
            {
                verTodo: "Ver todo",
                href: "#peliculas"
            }
        );


    html +=
        crearCarrusel(
            "Estrenos Exclusivos",
            estrenos,
            {
                verTodo: "Ver todo",
                href: "#estrenos"
            }
        );


    html +=
        crearCarrusel(
            "Contenido Exclusivo",
            exclusivos,
            {
                verTodo: "Ver todo",
                href: "#exclusivo"
            }
        );


    html +=
        crearCarrusel(
            "Películas populares",
            peliculas
        );


    html +=
        "</div>";


    app.innerHTML = html;


    animarHero();
    animarHeroBackground();
    animarTarjetas();
    animarSecciones();

}


// =======================================================
// 11. CATÁLOGOS
// =======================================================

function renderCatalogo(tipo) {

    contadorCarruseles = 0;


    let titulo = "";
    let descripcion = "";
    let contenidos = [];


    switch (tipo) {

        case "peliculas":

            titulo =
                "Películas";

            descripcion =
                "Explora nuestro catálogo de películas.";

            contenidos =
                obtenerPeliculas();

            break;


        case "series":

            titulo =
                "Series";

            descripcion =
                "Descubre historias para disfrutar episodio tras episodio.";

            contenidos =
                obtenerSeries();

            break;


        case "renta":

            titulo =
                "Renta";

            descripcion =
                "Disfruta tus películas favoritas al instante.";

            contenidos =
                obtenerRentas();

            break;


        case "estrenos":

            titulo =
                "Estrenos Exclusivos";

            descripcion =
                "Las novedades que llegan primero a Blockbuster Play.";

            contenidos =
                obtenerEstrenos();

            break;


        case "exclusivo":

            titulo =
                "Contenido Exclusivo";

            descripcion =
                "Contenido que solo puedes encontrar en Blockbuster Play.";

            contenidos =
                obtenerExclusivos();

            break;


        default:

            renderInicio();

            return;

    }


    contenidos.sort(
        (a, b) =>
            b.popularidad -
            a.popularidad
    );


    let html = "";


    if (contenidos.length) {

        html +=
            crearHero(
                tipo,
                contenidos[0],
                titulo.toUpperCase(),
                descripcion
            );

    }


    html +=
        "<section " +
            "class=\"catalog-page " +
            "container-fluid px-3 px-lg-4\"" +
        ">";


    html +=

        "<div class=\"catalog-title\">" +

            "<div>" +

                "<span class=\"eyebrow\">" +
                    "CATÁLOGO" +
                "</span>" +

                "<h2>" +
                    titulo +
                "</h2>" +

                "<p>" +
                    descripcion +
                "</p>" +

            "</div>" +


            "<div class=\"catalog-count\">" +

                contenidos.length +

                " títulos" +

            "</div>" +

        "</div>";


    html +=
        "<div class=\"filter-bar\">";


    html +=
        "<button " +
            "class=\"filter-button active\" " +
            "data-filter=\"todos\"" +
        ">" +
            "Todos" +
        "</button>";


    html +=
        "<button " +
            "class=\"filter-button\" " +
            "data-filter=\"Acción\"" +
        ">" +
            "Acción" +
        "</button>";


    html +=
        "<button " +
            "class=\"filter-button\" " +
            "data-filter=\"Aventura\"" +
        ">" +
            "Aventura" +
        "</button>";


    html +=
        "<button " +
            "class=\"filter-button\" " +
            "data-filter=\"Ciencia ficción\"" +
        ">" +
            "Ciencia ficción" +
        "</button>";


    html +=
        "<button " +
            "class=\"filter-button\" " +
            "data-filter=\"Drama\"" +
        ">" +
            "Drama" +
        "</button>";


    html +=
        "<button " +
            "class=\"filter-button\" " +
            "data-filter=\"Comedia\"" +
        ">" +
            "Comedia" +
        "</button>";


    html +=
        "</div>";


    html +=
        "<div " +
            "class=\"catalog-grid\" " +
            "id=\"catalogGrid\"" +
        ">";


    html +=
        contenidos
            .map(crearTarjeta)
            .join("");


    html +=
        "</div>";


    html +=
        "</section>";


    app.innerHTML = html;


    animarHero();
    animarHeroBackground();
    animarTarjetas();

}


// =======================================================
// 12. MARATONES
// =======================================================

function renderMaratones() {

    contadorCarruseles = 0;


    const populares =
        catalogo
            .slice()
            .sort(
                (a, b) =>
                    b.popularidad -
                    a.popularidad
            );


    let html = "";


    html +=
        crearHero(
            "maratones",
            populares[0],
            "MARATONES BLOCKBUSTER",
            "Colecciones pensadas para disfrutar varias historias de principio a fin."
        );


    html +=
        "<div class=\"catalog-container\">";


    html +=
        crearCarrusel(
            "Noche de acción",
            catalogo.filter(
                item =>
                    item.generos.includes(
                        "Acción"
                    )
            )
        );


    html +=
        crearCarrusel(
            "Aventuras para toda la familia",
            catalogo.filter(
                item =>
                    item.generos.includes(
                        "Aventura"
                    ) ||
                    item.generos.includes(
                        "Familiar"
                    )
            )
        );


    html +=
        crearCarrusel(
            "Ciencia ficción",
            catalogo.filter(
                item =>
                    item.generos.includes(
                        "Ciencia ficción"
                    )
            )
        );


    html +=
        "</div>";


    app.innerHTML = html;


    animarHero();
    animarHeroBackground();
    animarTarjetas();
    animarSecciones();

}


// =======================================================
// 13. ANIMACIÓN HERO
// =======================================================

function animarHero() {

    const hero =
        document.querySelector(
            ".hero-section"
        );


    if (!hero)
        return;


    const background =
        hero.querySelector(
            ".hero-background"
        );


    const content =
        hero.querySelector(
            ".hero-content"
        );


    if (!background || !content)
        return;


    const tl =
        gsap.timeline();


    tl.fromTo(

        background,

        {
            scale: 1.12,
            opacity: 0
        },

        {
            scale: 1,
            opacity: 1,
            duration: 1.4,
            ease: "power3.out"
        }

    );


    tl.fromTo(

        content,

        {
            x: -60,
            opacity: 0
        },

        {
            x: 0,
            opacity: 1,
            duration: 1,
            ease: "power3.out"
        },

        "-=0.9"

    );

}


// =======================================================
// 14. MOVIMIENTO CINEMATOGRÁFICO
// =======================================================

function animarHeroBackground() {

    const background =
        document.querySelector(
            ".hero-background"
        );


    if (!background)
        return;


    gsap.to(

        background,

        {
            scale: 1.06,
            duration: 8,
            ease: "none",
            repeat: -1,
            yoyo: true
        }

    );

}


// =======================================================
// 15. ANIMACIÓN DE TARJETAS
// =======================================================

function animarTarjetas() {

    const cards =
        document.querySelectorAll(
            ".movie-card"
        );


    if (!cards.length)
        return;


    gsap.fromTo(

        cards,

        {
            y: 35,
            opacity: 0
        },

        {
            y: 0,
            opacity: 1,
            duration: 0.65,
            stagger: 0.06,
            ease: "power3.out"
        }

    );

}


// =======================================================
// 16. ANIMACIÓN DE SECCIONES
// =======================================================

function animarSecciones() {

    const sections =
        document.querySelectorAll(
            ".catalog-section"
        );


    sections.forEach(
        section => {

            gsap.fromTo(

                section,

                {
                    y: 40,
                    opacity: 0
                },

                {
                    y: 0,
                    opacity: 1,
                    duration: 0.8,
                    ease: "power3.out",

                    scrollTrigger: {

                        trigger:
                            section,

                        start:
                            "top 85%",

                        once:
                            true

                    }

                }

            );

        }
    );

}


// =======================================================
// 17. ANIMACIÓN DEL MODAL
// =======================================================

function animarModal() {

    const poster =
        document.querySelector(
            ".modal-poster"
        );


    const text =
        document.querySelector(
            ".modal-text"
        );


    if (!poster || !text)
        return;


    gsap.fromTo(

        poster,

        {
            x: -40,
            opacity: 0
        },

        {
            x: 0,
            opacity: 1,
            duration: 0.6,
            ease: "power3.out"
        }

    );


    gsap.fromTo(

        text,

        {
            x: 40,
            opacity: 0
        },

        {
            x: 0,
            opacity: 1,
            duration: 0.6,
            delay: 0.1,
            ease: "power3.out"
        }

    );

}


// =======================================================
// 18. ABRIR DETALLE
// =======================================================

function abrirDetalle(id) {

    const item =
        catalogo.find(
            movie =>
                movie.id === Number(id)
        );


    if (!item)
        return;


    if (!modalBody || !movieModal)
        return;


    const etiqueta =
        item.exclusivo
            ? "CONTENIDO EXCLUSIVO"
            : item.estreno
                ? "ESTRENO"
                : "BLOCKBUSTER PLAY";


    const tipo =
        item.tipo === "serie"
            ? "Serie"
            : "Película";


    modalBody.innerHTML =

        "<div " +

            "class=\"modal-backdrop-image\" " +

            "style=\"background-image: url('" +
                item.backdrop +
            "')\"" +

        "></div>" +


        "<div class=\"modal-gradient\"></div>" +


        "<div class=\"modal-info\">" +


            "<div class=\"modal-poster\">" +

                "<img " +

                    "src=\"" +
                        item.poster +
                    "\" " +

                    "alt=\"" +
                        item.titulo +
                    "\"" +

                ">" +

            "</div>" +


            "<div class=\"modal-text\">" +


                "<span class=\"eyebrow\">" +

                    etiqueta +

                "</span>" +


                "<h2>" +

                    item.titulo +

                "</h2>" +


                "<p class=\"modal-meta\">" +

                    item.anio +

                    " · " +

                    tipo +

                    " · " +

                    item.generos.join(" · ") +

                "</p>" +


                "<p>" +

                    item.descripcion +

                "</p>" +


                "<button " +

                    "class=\"btn btn-yellow\" " +
                    "type=\"button\"" +

                ">" +

                    "<i class=\"bi bi-play-fill\"></i>" +

                    " Ver ahora" +

                "</button>" +


            "</div>" +


        "</div>";


    movieModal.show();


    setTimeout(
        animarModal,
        150
    );

}


// =======================================================
// 19. FILTROS
// =======================================================

function aplicarFiltro(genero) {

    const cards =
        document.querySelectorAll(
            "#catalogGrid .movie-card"
        );


    cards.forEach(
        card => {

            const id =
                Number(
                    card.dataset.movieId
                );


            const item =
                catalogo.find(
                    movie =>
                        movie.id === id
                );


            if (!item)
                return;


            const mostrar =
                genero === "todos" ||
                item.generos.includes(
                    genero
                );


            if (mostrar) {

                card.style.display = "";


                gsap.fromTo(

                    card,

                    {
                        scale: 0.92,
                        opacity: 0
                    },

                    {
                        scale: 1,
                        opacity: 1,
                        duration: 0.35,
                        ease: "power2.out"
                    }

                );

            } else {

                card.style.display =
                    "none";

            }

        }
    );

}


// =======================================================
// 20. NAVEGACIÓN
// =======================================================

function navegar(pagina) {

    document
        .querySelectorAll(
            ".nav-link"
        )
        .forEach(
            link => {

                link.classList.toggle(

                    "active",

                    link.dataset.page ===
                        pagina

                );

            }
        );


    switch (pagina) {

        case "inicio":

            renderInicio();

            break;


        case "peliculas":

        case "series":

        case "renta":

        case "estrenos":

        case "exclusivo":

            renderCatalogo(
                pagina
            );

            break;


        case "maratones":

            renderMaratones();

            break;


        default:

            renderInicio();

            break;

    }


    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

}


// =======================================================
// 21. CLICK GLOBAL
// =======================================================

document.addEventListener(
    "click",
    event => {


        // -----------------------------------------------
        // NAVEGACIÓN
        // -----------------------------------------------

        const pageLink =
            event.target.closest(
                "[data-page]"
            );


        if (pageLink) {

            event.preventDefault();


            const pagina =
                pageLink.dataset.page;


            if (!pagina)
                return;


            navegar(pagina);


            const navbar =
                document.getElementById(
                    "mainNavbar"
                );


            if (
                navbar &&
                navbar.classList.contains(
                    "show"
                )
            ) {

                bootstrap.Collapse
                    .getOrCreateInstance(
                        navbar
                    )
                    .hide();

            }


            return;

        }


        // -----------------------------------------------
        // TARJETA
        // -----------------------------------------------

        const movieCard =
            event.target.closest(
                ".movie-card"
            );


        if (movieCard) {

            abrirDetalle(
                movieCard.dataset.movieId
            );

            return;

        }


        // -----------------------------------------------
        // BOTONES DEL HERO
        // -----------------------------------------------

        const movieButton =
            event.target.closest(
                ".hero-actions [data-movie-id]"
            );


        if (movieButton) {

            abrirDetalle(
                movieButton.dataset.movieId
            );

            return;

        }


        // -----------------------------------------------
        // CARRUSEL
        // -----------------------------------------------

        const arrow =
            event.target.closest(
                ".movie-arrow"
            );


        if (arrow) {

            const targetId =
                arrow.dataset.target;


            const row =
                document.getElementById(
                    targetId
                );


            if (!row)
                return;


            const amount =
                row.clientWidth * 0.8;


            row.scrollBy({

                left:
                    arrow.classList.contains(
                        "movie-next"
                    )
                        ? amount
                        : -amount,

                behavior:
                    "smooth"

            });


            return;

        }


        // -----------------------------------------------
        // FILTROS
        // -----------------------------------------------

        const filter =
            event.target.closest(
                ".filter-button"
            );


        if (filter) {

            document
                .querySelectorAll(
                    ".filter-button"
                )
                .forEach(
                    button =>
                        button.classList.remove(
                            "active"
                        )
                );


            filter.classList.add(
                "active"
            );


            aplicarFiltro(
                filter.dataset.filter
            );


            return;

        }

    }
);


// =======================================================
// 22. BUSCADOR
// =======================================================

if (searchInput) {

    searchInput.addEventListener(
        "keydown",
        event => {

            if (
                event.key !== "Enter"
            )
                return;


            const termino =
                searchInput.value.trim();


            if (!termino) {

                navegar("inicio");

                return;

            }


            const resultados =
                buscarContenido(
                    termino
                );


            let html = "";


            html +=
                "<section " +
                    "class=\"search-results " +
                    "container-fluid px-3 px-lg-4\"" +
                ">";


            html +=
                "<div class=\"catalog-title\">" +

                    "<div>" +

                        "<span class=\"eyebrow\">" +
                            "BUSCADOR" +
                        "</span>" +

                        "<h2>" +

                            "Resultados para \"" +

                            termino +

                            "\"" +

                        "</h2>" +

                        "<p>" +

                            resultados.length +

                            " resultados encontrados." +

                        "</p>" +

                    "</div>" +

                "</div>";


            if (resultados.length) {

                html +=
                    "<div class=\"catalog-grid\">";


                html +=
                    resultados
                        .map(crearTarjeta)
                        .join("");


                html +=
                    "</div>";

            } else {

                html +=
                    "<div class=\"empty-state\">" +

                        "No encontramos " +
                        "películas o series " +
                        "con ese nombre." +

                    "</div>";

            }


            html +=
                "</section>";


            app.innerHTML =
                html;


            animarTarjetas();


            document
                .querySelectorAll(
                    ".nav-link"
                )
                .forEach(
                    link =>
                        link.classList.remove(
                            "active"
                        )
                );


            window.scrollTo({

                top: 0,

                behavior:
                    "smooth"

            });

        }
    );

}


// =======================================================
// 23. NAVBAR AL HACER SCROLL
// =======================================================

window.addEventListener(
    "scroll",
    () => {

        const header =
            document.querySelector(
                ".site-header"
            );


        if (!header)
            return;


        if (
            window.scrollY > 40
        ) {

            header.classList.add(
                "scrolled"
            );

        } else {

            header.classList.remove(
                "scrolled"
            );

        }

    }
);


// =======================================================
// 24. SOPORTE PARA ENTER EN TARJETAS
// =======================================================

document.addEventListener(
    "keydown",
    event => {

        if (
            event.key !== "Enter"
        )
            return;


        const card =
            event.target.closest(
                ".movie-card"
            );


        if (!card)
            return;


        abrirDetalle(
            card.dataset.movieId
        );

    }
);


// =======================================================
// 25. INICIALIZACIÓN
// =======================================================

renderInicio();