/*=========================================
TIENDA REGIONAL
JavaScript Principal
=========================================*/

// Menú hamburguesa

const btnMenu = document.getElementById("btnMenu");

const menu = document.getElementById("menu");

btnMenu.addEventListener("click", () => {

    menu.classList.toggle("mostrar");

});
/*=========================================
EFECTOS DE LA PÁGINA
=========================================*/

// Mensaje de bienvenida

window.addEventListener("load", () => {

    console.log("Bienvenido a Tienda Regional Guatemala");

});

// Efecto para el botón

const botones = document.querySelectorAll(".btn");

botones.forEach((boton) => {

    boton.addEventListener("mouseover", () => {

        boton.style.transform = "scale(1.05)";

    });

    boton.addEventListener("mouseout", () => {

        boton.style.transform = "scale(1)";

    });

});

// Desplazamiento suave hacia arriba

window.addEventListener("scroll", () => {

    if(window.scrollY > 200){

        document.querySelector("header").style.boxShadow = "0px 5px 15px rgba(0,0,0,.3)";

    }else{

        document.querySelector("header").style.boxShadow = "none";

    }

});