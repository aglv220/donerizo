/******** FUNCIONES DE LA PAGINA PRINCIPAL *******/

// OPCIONES DEL OBSERVADOR
const observador_opciones = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1
};

// ITERACION DEL OBSERVADOR EN CADA UNO DE LOS ELEMENTOS
const observador = new IntersectionObserver((elementos, observador) => {
    elementos.forEach(elem => {
        if (elem.isIntersecting) {
            // AGREGAR LA CLASE 'is-visible' CUANDO SE ENCUENTRE VISIBLE
            elem.target.classList.add('is-visible');

            // DEJAR DE OBSERVAR EL ELEMENTO ACTUAL
            observador.unobserve(elem.target);
        }
    });
}, observador_opciones);

// SELECCIONAR TODOS LOS ELEMENTOS CON LA CLASE "fade-in-up"
const elementos_animados = document.querySelectorAll('.fade-in-up');

// HACER QUE EL OBSERVADOR REVISE CADA UNO DE LOS ELEMENTOS CON LA CLASE "fade-in-up"
elementos_animados.forEach(elem => {
    observador.observe(elem);
});