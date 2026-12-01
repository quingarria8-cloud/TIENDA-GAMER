
let total = 0;

function agregar(nombre, precio) {

    let lista = document.getElementById("lista-carrito");
    let totalHTML = document.getElementById("total-pagar");

    if (!lista || !totalHTML) {
        alert("Error: No se encontró el carrito en el HTML");
        return;
    }

    let producto = document.createElement("li");

    producto.textContent = nombre + " - $" +
        Number(precio).toLocaleString("es-CO");

    lista.appendChild(producto);

    total += Number(precio);

    totalHTML.textContent = total.toLocaleString("es-CO");
}

function vaciarCarrito() {

    let lista = document.getElementById("lista-carrito");
    let totalHTML = document.getElementById("total-pagar");

    lista.innerHTML = "";

    total = 0;

    totalHTML.textContent = "0";
}

console.log("SCRIPT CARGADO CORRECTAMENTE");
