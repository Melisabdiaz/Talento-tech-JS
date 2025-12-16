import {guardarCarrito, obtenerCarrito, vaciarCarritoStorage} from "./storage.js";
import {actualizarContador, mostrarMensaje} from "./ui.js";

// Agregar producto
export const agregarAlCarrito = (producto) => {
    const carrito = obtenerCarrito();
    carrito.push(producto);

    guardarCarrito(carrito);

    actualizarContador(carrito);
    mostrarMensaje("Producto agregado");
};

//eliminar producto
export const eliminarProducto = (indice) => {
    const carrito = obtenerCarrito();
    carrito.splice(indice, 1);


    guardarCarrito(carrito); 
    actualizarContador(carrito);
    mostrarMensaje("Producto eliminado");
    
};

//vaciar carrito
export const vaciarCarrito = () => {
    vaciarCarritoStorage();
    actualizarContador([]);
    mostrarMensaje("Carrito vaciado");
};
