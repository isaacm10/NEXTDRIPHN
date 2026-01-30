document.addEventListener('DOMContentLoaded', () => {
    // Aquí puedes añadir funcionalidades JavaScript
    // Por ejemplo, un contador de ítems en el carrito (solo visual en este demo)
    const cartIcon = document.querySelector('nav ul li a[href="#carrito"]');
    let cartItemCount = 0; // Este sería el número real de ítems

    // Ejemplo: Cuando haces clic en "Añadir al Carrito"
    document.querySelectorAll('.btn-secondary').forEach(button => {
        button.addEventListener('click', () => {
            cartItemCount++;
            cartIcon.textContent = `🛒 (${cartItemCount})`;
            alert('Producto añadido al carrito (demo)!');
            // En una tienda real, aquí añadirías el producto a un array de carrito
            // y posiblemente harías una llamada a un servidor para gestionar el stock.
        });
    });

    // Puedes añadir más interactividad aquí, como:
    // - Un carrusel de imágenes para el héroe.
    // - Filtros para los productos.
    // - Un menú desplegable para móviles.
    // - Validaciones de formulario más avanzadas.
});