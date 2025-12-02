// Clave que usaremos en localStorage para guardar los datos
const STORAGE_KEY = 'fichasDeEstudio';

// Referencia al contenedor de la lista de fichas en el HTML
const fichasList = document.getElementById('fichas-lista');

// Array para almacenar todas las fichas
let fichas = []; 

// --- 1. FUNCIÓN PARA CARGAR DATOS AL INICIAR LA PÁGINA ---
function cargarFichas() {
    // 1. Intentar obtener la cadena de texto de localStorage
    const storedFichas = localStorage.getItem(STORAGE_KEY);
    
    // 2. Si hay datos guardados, parsearlos y asignarlos al array 'fichas'.
    if (storedFichas) {
        fichas = JSON.parse(storedFichas);
    } 
    
    // 3. Renderizar las fichas cargadas en la interfaz
    renderizarFichas();
}

// --- 2. FUNCIÓN PARA GUARDAR DATOS EN localStorage ---
function guardarFichas() {
    // Convertir el array de JavaScript a una cadena JSON y guardarla
    localStorage.setItem(STORAGE_KEY, JSON.stringify(fichas));
}

// --- 3. FUNCIÓN PARA DIBUJAR TODAS LAS FICHAS EN EL HTML ---
function renderizarFichas() {
    // Limpiar el contenedor actual antes de dibujar de nuevo
    fichasList.innerHTML = ''; 

    // Recorrer el array 'fichas' y crear el HTML para cada una
    fichas.forEach((ficha, index) => {
        const nuevaFicha = document.createElement('div');
        nuevaFicha.classList.add('ficha');
        
        nuevaFicha.innerHTML = `
            <h3>${ficha.nombre}</h3>
            <p><strong>Categoría:</strong> ${ficha.categoria}</p>
            <pre>${ficha.descripcion}</pre>
            <button class="boton-eliminar" data-index="${index}">Eliminar</button>
        `;
        
        fichasList.appendChild(nuevaFicha);
    });
    
    // Asignar el evento de eliminación después de que todas las fichas se han dibujado
    asignarEventosEliminar();
}

// --- 4. FUNCIÓN QUE SE EJECUTA AL PRESIONAR EL BOTÓN 'GUARDAR FICHA' ---
function agregarFicha() {
    // Obtener valores del formulario
    const nombre = document.getElementById('nombre-herramienta').value.trim();
    const categoria = document.getElementById('categoria').value.trim();
    const descripcion = document.getElementById('descripcion').value.trim();

    // Validación simple
    if (nombre === '' || descripcion === '') {
        alert('Por favor, ingresa el nombre de la herramienta y la descripción.');
        return;
    }

    // Crear un nuevo objeto ficha
    const nuevaFicha = {
        nombre: nombre,
        categoria: categoria,
        descripcion: descripcion
    };

    // 1. Añadir el objeto al array
    fichas.push(nuevaFicha);

    // 2. Guardar el array actualizado en localStorage
    guardarFichas();
    
    // 3. Volver a dibujar toda la lista (incluyendo la nueva ficha)
    renderizarFichas();

    // 4. Limpiar el formulario
    document.getElementById('nombre-herramienta').value = '';
    document.getElementById('categoria').value = '';
    document.getElementById('descripcion').value = '';
}

// --- 5. FUNCIÓN PARA ELIMINAR UNA FICHA (EXTRA: Te la he añadido) ---
function eliminarFicha(index) {
    // 1. Remover la ficha del array 'fichas' usando su índice
    fichas.splice(index, 1);
    
    // 2. Guardar el array actualizado
    guardarFichas();
    
    // 3. Volver a dibujar la lista sin la ficha eliminada
    renderizarFichas();
}

// --- 6. FUNCIÓN PARA ASIGNAR EVENTOS DE ELIMINACIÓN ---
function asignarEventosEliminar() {
    // Obtener todos los botones con la clase 'boton-eliminar'
    document.querySelectorAll('.boton-eliminar').forEach(button => {
        // Asegurarse de que el evento no se añada más de una vez
        button.onclick = null; 
        
        button.onclick = (event) => {
            // El 'data-index' guarda la posición de la ficha en el array
            const index = event.target.getAttribute('data-index');
            eliminarFicha(parseInt(index));
        };
    });
}


// --- INICIALIZACIÓN ---
// Cargar las fichas guardadas tan pronto como el script se ejecuta
cargarFichas();