document.addEventListener('DOMContentLoaded', () => {
    // Funcionalidad para el botón de la tarjeta
    const cardButton = document.querySelector('.card button');
    if(cardButton) {
        cardButton.addEventListener('click', () => {
            window.location.href = 'explorador.html';
        });
    }
    // Alternar fondo de la tarjeta entre dos imágenes
    setInterval(() => {
        const card = document.querySelector('.card');
        if (!card) return;
        const currentBg = card.style.backgroundImage || window.getComputedStyle(card).backgroundImage;
        let color;
        if (currentBg.includes('publicidad1..png')) {
            card.style.backgroundImage = "url('../../imagenes/publicidad2..png')";
            color = '#ebe3e3ff'; // Texto oscuro para imagen clara
        } else {
            card.style.backgroundImage = "url('../../imagenes/publicidad1..png')";
            color = '#d1e2c4ff'; // Texto claro para imagen oscura
        }
        // Aplica el color a todos los elementos de texto dentro de la tarjeta
        card.style.color = color;
        card.querySelectorAll('h2, p, strong, button').forEach(el => {
            el.style.color = color;
        });
        card.style.backgroundSize = "cover";
        card.style.backgroundPosition = "center";
        card.style.backgroundRepeat = "no-repeat";
    }, 4000);
});