let estudiante = {};

const nombreInput = document.getElementById("nombre");
const edadInput = document.getElementById("edad");
const ingresarButton = document.getElementById("btn");
const contenedor= document.getElementById("Estudiantes");


const estudiantes = [];

function actualizarLista(){
    contenedor.innerHTML = "";

    estudiantes.forEach((valor,indice) =>{
        const div = document.createElement("div");
        div.className = "estudiantes"

        const spanNombre = document.createElement("span");
        spanNombre.textContent = "Nombre: "+ valor.nombre;
        div.appendChild(spanNombre);

        const spanEdad = document.createElement("span");
        spanEdad.textContent = "Edad: "+ valor.edad;
        div.appendChild(spanEdad);

        contenedor.appendChild(div);


    })



}

function agregarEstudiante(){
    const nombre= nombreInput.value 
    const edad = parseInt(edadInput.value)

    if (nombre.trim() != "" && isNaN(edad) == false)
        estudiantes.push({
            nombre: nombre,
            edad : edad
    })
    actualizarLista()
    console.log(estudiantes);
    
}

ingresarButton.addEventListener("click", agregarEstudiante);
