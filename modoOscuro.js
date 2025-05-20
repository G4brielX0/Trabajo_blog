// Referencias a los elementos
const darkModeToggle = document.getElementById('darkModeToggle');
const body = document.body;
const header = document.querySelector('header');
const main = document.querySelector('main');
const footer = document.querySelector('footer');

// Evento al hacer clic
darkModeToggle.addEventListener('click', () => {
    body.classList.toggle('dark-mode');
    header.classList.toggle('dark-mode');
    main.classList.toggle('dark-mode');
    footer.classList.toggle('dark-mode');

    // Guardar preferencia
    if (body.classList.contains('dark-mode')) {
        localStorage.setItem('darkMode', 'enabled');
    } else {
        localStorage.setItem('darkMode', 'disabled');
    }
});

// Cargar preferencia al iniciar
if (localStorage.getItem('darkMode') === 'enabled') {
    body.classList.add('dark-mode');
    header.classList.add('dark-mode');
    main.classList.add('dark-mode');
    footer.classList.add('dark-mode');
}
