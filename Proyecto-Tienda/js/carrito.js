/*=========================================
TIENDA REGIONAL
Carrito de Compras
=========================================*/

let carrito = [];

const botones = document.querySelectorAll(".agregar-carrito");

const listaCarrito = document.getElementById("lista-carrito");

const total = document.getElementById("total");

const btnVaciar = document.getElementById("vaciar-carrito");

/*=========================
AGREGAR PRODUCTOS
=========================*/

botones.forEach((boton) => {

    boton.addEventListener("click", (e) => {

        const producto = e.target.parentElement;

        agregarProducto(producto);

    });

});

function agregarProducto(producto){

    const infoProducto = {

        nombre: producto.querySelector("h3").textContent,

        precio: parseFloat(
            producto.querySelector("h4").textContent.replace("Q","")
        )

    };

    carrito.push(infoProducto);

    mostrarCarrito();

}
/*=========================
MOSTRAR CARRITO
=========================*/

function mostrarCarrito(){

    listaCarrito.innerHTML = "";

    let suma = 0;

    carrito.forEach((producto, index)=>{

        const item = document.createElement("p");

        item.innerHTML = `
        ${producto.nombre} - Q${producto.precio.toFixed(2)}
        <button onclick="eliminarProducto(${index})">❌</button>
        `;

        listaCarrito.appendChild(item);

        suma += producto.precio;

    });

    total.textContent = "Q" + suma.toFixed(2);

}

/*=========================
ELIMINAR PRODUCTO
=========================*/

function eliminarProducto(index){

    carrito.splice(index,1);

    mostrarCarrito();

}

/*=========================
VACIAR CARRITO
=========================*/

btnVaciar.addEventListener("click",()=>{

    carrito=[];

    mostrarCarrito();

});

/*=========================
INICIALIZAR CARRITO
=========================*/

mostrarCarrito();