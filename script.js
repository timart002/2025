document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('reserva-form');
    const nombreInput = document.getElementById('nombre');
    const cantidadInput = document.getElementById('cantidad');
    const tipoEntradaSelect = document.getElementById('tipoEntrada');
    const codigoDescuentoInput = document.getElementById('codigoDescuento');
    const alertContainer = document.getElementById('alert-container');
    const resultadoDiv = document.getElementById('resultado');

    // Mapeo de precios por tipo de entrada
    const precios = {
        'general': 10,
        'dia-completo': 25,
        'vip': 50
    };

    form.addEventListener('submit', (e) => {
        e.preventDefault(); // Previene el envío del formulario por defecto

        // Limpiar mensajes anteriores
        alertContainer.innerHTML = '';
        resultadoDiv.innerHTML = '';

        // 1. Validación de datos
        const nombre = nombreInput.value.trim();
        const cantidad = parseInt(cantidadInput.value);
        const tipoEntrada = tipoEntradaSelect.value;
        const codigoDescuento = codigoDescuentoInput.value.trim();

        if (nombre === '') {
            mostrarMensaje('El nombre no puede estar vacío.', 'error');
            return;
        }

        if (isNaN(cantidad) || cantidad < 1) {
            mostrarMensaje('La cantidad de entradas debe ser un número válido y mayor a 0.', 'error');
            return;
        }

        // 2. Cálculo del total
        let precioBase = precios[tipoEntrada];
        let total = precioBase * cantidad;

        // Aplicar descuento si el código es "FILM10"
        if (codigoDescuento.toUpperCase() === 'FILM10') {
            total *= 0.90; // Aplicar 10% de descuento
            mostrarMensaje('¡Descuento aplicado correctamente!', 'success');
        }

        // 3. Mostrar resultados
        mostrarResultado(nombre, total.toFixed(2));
    });

    /**
     * Muestra un mensaje de alerta en el contenedor.
     * @param {string} mensaje - El texto del mensaje a mostrar.
     * @param {string} tipo - 'error' o 'success' para el estilo de la alerta.
     */
    function mostrarMensaje(mensaje, tipo) {
        const alerta = document.createElement('div');
        alerta.className = `alert alert-${tipo}`;
        alerta.textContent = mensaje;
        alertContainer.appendChild(alerta);
    }

    /**
     * Muestra el resultado final del cálculo.
     * @param {string} nombre - El nombre del usuario.
     * @param {string} total - El total a pagar, formateado.
     */
    function mostrarResultado(nombre, total) {
        resultadoDiv.innerHTML = `
            <h3>Reserva Exitosa</h3>
            <p><strong>${nombre}</strong>, el total a pagar es: <strong>$${total}</strong></p>
            <p>¡Gracias por tu reserva! Te esperamos en el festival.</p>
        `;
    }
});