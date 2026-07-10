/* BASE DE DATOS */
const cursos = [

{
    id:1,
    tipo:"Diplomado",
    nombre:"Seguridad del Paciente y Cultura de Calidad",
    fecha:"15 Febrero 2026",
    horas:"120 Horas",
    modalidad:"Virtual",
    imagen:"img/cursos/curso1.jpg"
},

{
    id:2,
    tipo:"Curso",
    nombre:"Ultrasonografía POCUS en Urgencias",
    fecha:"20 Marzo 2026",
    horas:"48 Horas",
    modalidad:"Presencial",
    imagen:"img/cursos/curso2.jpg"
},

{
    id:3,
    tipo:"Taller",
    nombre:"Manejo Integral del Paciente Crítico",
    fecha:"5 Abril 2026",
    horas:"24 Horas",
    modalidad:"Virtual",
    imagen:"img/cursos/curso3.jpg"
},

{
    id:4,
    tipo:"Diplomado",
    nombre:"Gestión Clínica y Calidad",
    fecha:"18 Mayo 2026",
    horas:"140 Horas",
    modalidad:"Híbrido",
    imagen:"img/cursos/curso4.jpg"
}

];


/* VARIABLES */

const contenedor=document.getElementById("contenedorCards");
const buscador=document.getElementById("buscar");

const botonesFiltro=document.querySelectorAll(".filtro");

const contador=document.getElementById("contadorCursos");

const modal=document.getElementById("modal");

const cerrar=document.getElementById("cerrarModal");

const cancelar=document.getElementById("btnCancelar");

const continuar=document.getElementById("btnContinuar");


/* CONTADOR HERO */

contador.textContent=cursos.length;


/* GENERAR TARJETAS */

function mostrarCursos(lista){

contenedor.innerHTML="";

lista.forEach(curso=>{

contenedor.innerHTML+=`

<div class="card fade">

<div class="card-img">

<img src="${curso.imagen}" alt="${curso.nombre}">

<span class="tipo">

${curso.tipo}

</span>

</div>

<div class="card-body">

<div class="badges">

<span class="badge">

${curso.modalidad}

</span>

</div>

<h3>

${curso.nombre}

</h3>

<div class="info">

<div class="info-item">

<i class="fa-regular fa-calendar"></i>

${curso.fecha}

</div>

<div class="info-item">

<i class="fa-regular fa-clock"></i>

${curso.horas}

</div>

<div class="info-item">

<i class="fa-solid fa-laptop"></i>

${curso.modalidad}

</div>

</div>

<div class="botones">

<a
href="detalle.html?id=${curso.id}"
class="btn btn-info">

Ver información

</a>

<button
class="btn btn-inscribir"
onclick="abrirModal(${curso.id})">

Inscribirme

</button>

</div>

</div>

</div>

`;

});

}

mostrarCursos(cursos);


/* BUSCADOR */

buscador.addEventListener("keyup",()=>{

const texto=buscador.value.toLowerCase();

const resultado=cursos.filter(curso=>{

return(

curso.nombre.toLowerCase().includes(texto)

||

curso.tipo.toLowerCase().includes(texto)

||

curso.modalidad.toLowerCase().includes(texto)

);

});

mostrarCursos(resultado);

});


/* FILTROS */

botonesFiltro.forEach(boton=>{

boton.addEventListener("click",()=>{

document.querySelector(".activo").classList.remove("activo");

boton.classList.add("activo");

const tipo=boton.dataset.filtro;

if(tipo==="Todos"){

mostrarCursos(cursos);

return;

}

const resultado=cursos.filter(curso=>curso.tipo===tipo);

mostrarCursos(resultado);

});

});


/* MODAL */

let cursoSeleccionado=null;

function abrirModal(id){

cursoSeleccionado=id;

modal.classList.add("activo");

}

cerrar.addEventListener("click",()=>{

modal.classList.remove("activo");

});

cancelar.addEventListener("click",()=>{

modal.classList.remove("activo");

});


window.addEventListener("click",(e)=>{

if(e.target===modal){

modal.classList.remove("activo");

}

});


/*==================================================
=          CONTINUAR A SINU
==================================================*/

continuar.addEventListener("click",()=>{

// Cambia esta ruta por la de SINU

window.location.href="https://sga-cloud.casewaresa.com/usm/sgacampus/services/cursos/grupo";

});


/*==================================================
=       EFECTO APARICION HERO
==================================================*/

window.addEventListener("load",()=>{

document.querySelector(".hero-contenido").classList.add("fade");

});