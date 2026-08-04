/*=========================================
TIENDA REGIONAL
Google Sheets
=========================================*/

const formulario = document.getElementById("formulario");

if(formulario){

formulario.addEventListener("submit", function(e){

e.preventDefault();

const datos = {

nombre: document.getElementById("nombre").value,

correo: document.getElementById("correo").value,

telefono: document.getElementById("telefono").value,

asunto: document.getElementById("asunto").value,

mensaje: document.getElementById("mensaje").value

};

console.log(datos);

/*
Aquí se enviarán los datos
a Google Sheets cuando
tengamos la URL del Apps Script.
*/

});

}
