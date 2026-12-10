import {validarProducto} from '../utils/validarProducto';
import {validarResena} from '../utils/validarResena';
import {filtrarProductos} from '../utils/filtrarProductos';
import {calcularTotal} from '../utils/calcularTotal';
const juego = {nombre:'Elden Ring',categoria:'Videojuego',precio:39000,imagen:'/img/elden-ring.jpg'};
test('acepta un videojuego válido',()=>expect(validarProducto(juego)).toBe(''));
test.each([
 ['nombre','  '],['nombre','x'.repeat(101)],['precio',0],['precio',1.5],
 ['precio',2147483648],['categoria',''],['imagen','archivo.jpg']
])('rechaza el valor inválido de %s (%s)',(campo,valor)=>expect(validarProducto({...juego,[campo]:valor})).toBeTruthy());
test('busca sin distinguir mayúsculas',()=>expect(filtrarProductos([juego],'ELDEN')).toEqual([juego]));
test('un carrito vacío suma cero',()=>expect(calcularTotal([])).toBe(0));
test('rechaza una reseña de nueve caracteres',()=>expect(validarResena('Ana','123456789')).toBe(false));
test('acepta una reseña de diez caracteres',()=>expect(validarResena('Ana','1234567890')).toBe(true));
