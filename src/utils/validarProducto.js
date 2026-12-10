export function validarProducto({nombre,precio,categoria,imagen}) {
    if (!nombre.trim() || nombre.length > 100) return 'Ingresa un nombre de hasta 100 caracteres.';
    if (!Number.isInteger(Number(precio)) || Number(precio)<1 || Number(precio)>2147483647) return 'Ingresa un precio entero positivo en pesos.';
    if (!categoria.trim() || categoria.length > 80) return 'Ingresa una categoría de hasta 80 caracteres.';
    if (!/^\/img\/[a-zA-Z0-9._-]+$/.test(imagen)) return 'Selecciona una portada válida.';
    return '';
}
