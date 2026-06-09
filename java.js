const input = document.getElementById('tareaInput');
const btnAgregar = document.getElementById('btnAgregar');
const btnActualizar = document.getElementById('btnActualizar');
const listaTareas = document.getElementById('listaTareas');
let tareasEditando = null;

btnAgregar.addEventListener('click', agregarTarea);
btnActualizar.addEventListener('click', actualizarTarea);

function agregarTarea() {
    const Texto = input.value.trim();
    if (Texto === ""){
        alert("Por favor escribe una tarea ");
        return;
    }

    const li = document.createElement('li');
    li.innerHTML = `
        <span class="texto">${Texto}</span>
        <div class="botones">
            <button class="editar">
                Editar
            </button>
            <button class="eliminar">
                Eliminar
            </button>
        </div>
    `;

    listaTareas.appendChild(li);
    input.value = "";

    const btnEditar = li.querySelector(".editar");
    const bntEliminar = li.querySelector(".eliminar");

    btnEditar.addEventListener("click", () => {
        input.value = li.querySelector(".texto").textContent;
        tareasEditando = li;
        btnAgregar.style.display = "none";
        btnActualizar.style.display = "Inline-block";
    });

    bntEliminar.addEventListener("click", () =>{
        li.remove();
    });
}

function actualizarTarea(){
    const nuevoTexto = input.value.trim();
    if(nuevoTexto === ""){
        alert("Escrie una tarea");
        return;
    }
    tareasEditando.querySelector(".texto").textContent = nuevoTexto
    input.value = "";
    tareasEditando = null;
    btnAgregar.style.display = "inline-block";
    btnActualizar.style.display = "none";
}

