// PASO 3.1: Seleccionar los elementos que vamos a usar
const inputTarea = document.getElementById('input-tarea');
const btnAgregar = document.getElementById('btn-agregar');
const listaTareas = document.getElementById('lista-tareas');
const numeroTareas = document.getElementById('numero-tareas');

console.log('Elementos seleccionados:', {
    inputTarea,
    btnAgregar,
    listaTareas,
    numeroTareas
});



// PASO 4.1: Crear la función para agregar tareas
function agregarTarea() {
    // Obtener el texto del input
    const textoTarea = inputTarea.value;
    
    // Verificar que no esté vacío
    if (textoTarea === '') {
        alert('Por favor escribe una tarea');
        return;
    }
    
    // Crear el elemento <li>
    const nuevaTarea = document.createElement('li');
    nuevaTarea.className = 'tarea-item';
    nuevaTarea.textContent = textoTarea;
    
    // Crear el botón de eliminar
    const btnEliminar = document.createElement('button');
    btnEliminar.className = 'btn-eliminar';
    btnEliminar.textContent = 'Eliminar';
    
    // Agregar el botón al <li>
    nuevaTarea.appendChild(btnEliminar);
    
    // Agregar el <li> a la lista
    listaTareas.appendChild(nuevaTarea);
    
    // Limpiar el input
    inputTarea.value = '';
    
    // Actualizar el contador
    actualizarContador();
}




// PASO 5.1: Agregar evento click al botón
btnAgregar.addEventListener('click', agregarTarea);

// PASO 5.2: Agregar evento para presionar Enter
inputTarea.addEventListener('keypress', function(evento) {
    if (evento.key === 'Enter') {
        agregarTarea();
    }
});


// PASO 6.1: Agregar función de eliminar usando delegación de eventos
listaTareas.addEventListener('click', function(evento) {
    // Verificar si el click fue en un botón eliminar
    if (evento.target.classList.contains('btn-eliminar')) {
        // Obtener el elemento padre (el <li>)
        const tareaItem = evento.target.parentElement;
        
        // Eliminar el elemento
        tareaItem.remove();
        
        // Actualizar el contador
        actualizarContador();
    }
});



// PASO 7.1: Función para actualizar el contador
function actualizarContador() {
    // Contar cuántos <li> hay en la lista
    const totalTareas = listaTareas.children.length;
    
    // Actualizar el texto del contador
    numeroTareas.textContent = totalTareas;
}



// PASO 8.1: Agregar animación al agregar tarea
function agregarTarea() {
    const textoTarea = inputTarea.value;
    
    if (textoTarea === '') {
        alert('Por favor escribe una tarea');
        return;
    }
    
    const nuevaTarea = document.createElement('li');
    nuevaTarea.className = 'tarea-item';
    nuevaTarea.textContent = textoTarea;
    
    // Agregar estilo inicial para animación
    nuevaTarea.style.opacity = '0';
    nuevaTarea.style.transform = 'translateX(-20px)';
    
    const btnEliminar = document.createElement('button');
    btnEliminar.className = 'btn-eliminar';
    btnEliminar.textContent = 'Eliminar';

    
    nuevaTarea.appendChild(btnEliminar);
    listaTareas.appendChild(nuevaTarea);


    // Animar la entrada
    setTimeout(function() {
        nuevaTarea.style.transition = 'all 0.3s';
        nuevaTarea.style.opacity = '1';
        nuevaTarea.style.transform = 'translateX(0)';
    }, 10);
    
    inputTarea.value = '';
    actualizarContador();




// 1. Marcar como completada: Agregar un checkbox para marcar tareas completadas
const Completada = document.createElement('input');
Completada.type = 'checkbox';
Completada.className = 'checkbox-completada';
nuevaTarea.insertBefore(Completada, nuevaTarea.firstChild);

//  2. Editar tareas: Botón para editar el texto de una tarea
    
const btnEditar = document.createElement('button');
btnEditar.className = 'btn-editar';
btnEditar.textContent = 'Editar';
nuevaTarea.appendChild(btnEditar);

    
btnEditar.addEventListener('click', () => {
    const tarea = nuevaTarea.firstChild.nextSibling;
    
    if (btnEditar.textContent === 'Editar') {
        const input = Object.assign(document.createElement('input'), {
        type: 'text',value: tarea.textContent});
      
        nuevaTarea.replaceChild(input, tarea);
        btnEditar.textContent = 'Guardar';
      
  } else {
        nuevaTarea.replaceChild(document.createTextNode(tarea.value), tarea);
        btnEditar.textContent = 'Editar';
  }

  actualizarContador();
});
    
    
   
    
    
    
    

// 3. Filtros: Mostrar solo completadas o solo pendientes
    

const btnPendiente = document.getElementById('btn-pendiente');
const btnCompletada = document.getElementById('btn-completada');


btnPendiente.addEventListener('click', () => {
    const tareas = listaTareas.children;
    for (let tarea of tareas) {
        const checkbox = tarea.querySelector('.checkbox-completada');
        if (checkbox.checked) {
            tarea.style.display = 'none';
        } else {
            tarea.style.display = 'flex';
        }
    }
});

// Mostrar solo tareas completadas
btnCompletada.addEventListener('click', () => {
    const tareas = listaTareas.children;
    for (let tarea of tareas) {
        const checkbox = tarea.querySelector('.checkbox-completada');
        if (checkbox.checked) {
            tarea.style.display = 'flex';
        } else {
            tarea.style.display = 'none';
        }
    }
    });
    





// 4. LocalStorage: Guardar las tareas en el navegador
    



// 5. Ordenar: Poder reorganizar las tareas arrastrándolas

    
    

}





    















