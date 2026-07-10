/* BASE DE DATOS TEMPORAL */

const cursos = [

{
    id:1,
    tipo:"Diplomado",
    categoria:"Ciencias de la Salud",
    nombre:"Seguridad del Paciente y Cultura de Calidad",

    descripcionCorta:"Programa enfocado en fortalecer la cultura de seguridad del paciente y la gestión clínica.",

    descripcionGeneral:"Este diplomado desarrolla competencias para identificar riesgos, fortalecer la cultura institucional y mejorar la calidad asistencial mediante herramientas modernas de gestión.",

    dirigido:[
        "Médicos",
        "Enfermeros",
        "Bacteriólogos",
        "Profesionales de la salud"
    ],

    objetivos:[
        "Fortalecer competencias clínicas.",
        "Aplicar metodologías internacionales.",
        "Promover la seguridad del paciente."
    ],

    metodologia:"Clases virtuales en vivo, talleres prácticos, análisis de casos y actividades autónomas.",

    modulos:[
        {
            modulo:"Módulo I",
            nombre:"Fundamentos de Seguridad",
            horas:"20 Horas"
        },
        {
            modulo:"Módulo II",
            nombre:"Gestión del Riesgo",
            horas:"30 Horas"
        },
        {
            modulo:"Módulo III",
            nombre:"Cultura Organizacional",
            horas:"20 Horas"
        }
    ],

    docentes:[
        {
            nombre:"Juan Pérez",
            cargo:"Especialista en Calidad",
            foto:"img/docentes/docente1.jpg"
        },
        {
            nombre:"Laura Gómez",
            cargo:"Magíster en Salud Pública",
            foto:"img/docentes/docente2.jpg"
        }
    ],

    faq:[
        {
            pregunta:"¿Cómo ingreso a clases?",
            respuesta:"Se enviará un enlace al correo registrado."
        },
        {
            pregunta:"¿Existe certificado?",
            respuesta:"Sí. Al aprobar el programa."
        }
    ],

    precio:"Particulares: $2.800.000 \n Estudiantes y Egresados: $2.100.000",

    fecha:"15 Febrero 2026",

    horas:"120 Horas",

    sede:"Virtual",

    modalidad:"Virtual",

    url:"https://www.google.com"

}

];


/* OBTENER ID DE LA URL */

const parametros = new URLSearchParams(window.location.search);

const idCurso = parseInt(parametros.get("id"));

const curso = cursos.find(c => c.id === idCurso);


/* SI NO EXISTE EL CURSO */

if(!curso){

    document.body.innerHTML="<h1 style='text-align:center;margin-top:100px;'>Curso no encontrado.</h1>";

    throw new Error("Curso no encontrado");

}


/* HERO */

document.getElementById("categoria").textContent =
curso.tipo + " · " + curso.categoria;

document.getElementById("nombreCurso").textContent =
curso.nombre;

document.getElementById("descripcionCorta").textContent =
curso.descripcionCorta;


/* DESCRIPCIÓN */

document.getElementById("descripcionGeneral").textContent =
curso.descripcionGeneral;


/* DIRIGIDO */

const dirigido = document.getElementById("dirigido");

dirigido.innerHTML="";

curso.dirigido.forEach(item=>{

    dirigido.innerHTML += `<li>${item}</li>`;

});


/* OBJETIVOS */

const objetivos = document.getElementById("objetivos");

objetivos.innerHTML="";

curso.objetivos.forEach(item=>{

    objetivos.innerHTML += `<li>${item}</li>`;

});


/* METODOLOGÍA */

document.getElementById("metodologia").textContent =
curso.metodologia;


/* MÓDULOS */

const tabla = document.getElementById("tablaModulos");

tabla.innerHTML="";

curso.modulos.forEach(modulo=>{

    tabla.innerHTML += `

    <tr>

        <td>${modulo.modulo}</td>

        <td>${modulo.nombre}</td>

        <td>${modulo.horas}</td>

    </tr>

    `;

});


/* DOCENTES */

const docentes = document.getElementById("docentes");

docentes.innerHTML="";

curso.docentes.forEach(docente=>{

    docentes.innerHTML += `

    <div class="docente">

        <img src="${docente.foto}" alt="${docente.nombre}">

        <h4>${docente.nombre}</h4>

        <span>${docente.cargo}</span>

    </div>

    `;

});


/* FAQ */

const faqContenedor = document.querySelector(".card:last-child");

faqContenedor.innerHTML="<h3>Preguntas Frecuentes</h3>";

curso.faq.forEach(faq=>{

    faqContenedor.innerHTML += `

    <div class="faq">

        <button class="faq-btn">

            ${faq.pregunta}

            <i class="fa-solid fa-plus"></i>

        </button>

        <div class="faq-body">

            ${faq.respuesta}

        </div>

    </div>

    `;

});


/* SIDEBAR */

document.getElementById("fecha").textContent =
curso.fecha;

document.getElementById("horas").textContent =
curso.horas;

document.getElementById("sede").textContent =
curso.sede;

document.getElementById("modalidad").textContent =
curso.modalidad;

document.getElementById("precioLateral").textContent =
curso.precio;

document.getElementById("tipo").textContent =
curso.tipo;


/* BOTÓN IR */

document.getElementById("btnIr").addEventListener("click", () => {

    window.location.href = curso.url;

});


/* FAQ ACORDEÓN */

document.addEventListener("click",(e)=>{

    if(e.target.closest(".faq-btn")){

        const faq = e.target.closest(".faq");

        faq.classList.toggle("activo");

    }

});