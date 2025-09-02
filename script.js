// Puedes agregar animaciones o efectos aquí si lo deseas
// Por ejemplo, mostrar un mensaje especial al hacer clic en el título

document.querySelector('h1').addEventListener('click', function() {
    alert('¡Te amo!');
});

// Efecto: al hacer clic en una flor, muestra un mensaje romántico y animación

document.querySelectorAll('.tulipan').forEach(function(tulipan) {
    tulipan.addEventListener('click', function() {
        tulipan.classList.add('destello');
        setTimeout(() => tulipan.classList.remove('destello'), 700);
        alert('¡Eres mi quien llena mi vida de color! 🌷💗');
    });
});

// Animación de destello para la flor seleccionada
const style = document.createElement('style');
style.innerHTML = `
.tulipan.destello {
    box-shadow: 0 0 40px 10px #f7b6cd88, 0 8px 24px #e170a244;
    transition: box-shadow 0.2s;
}
`;
document.head.appendChild(style);