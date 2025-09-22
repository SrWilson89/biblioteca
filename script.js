document.addEventListener('DOMContentLoaded', () => {
    const listaLibrosDiv = document.getElementById('lista-libros');
    const filtroInput = document.getElementById('filtro');
    let libros = [];

    // Función para mostrar los libros en la página
    function mostrarLibros(librosAMostrar) {
        listaLibrosDiv.innerHTML = '';
        librosAMostrar.forEach(libro => {
            const libroDiv = document.createElement('div');
            libroDiv.className = 'libro';
            
            const titulo = document.createElement('h2');
            titulo.textContent = libro.titulo;
            
            const enlace = document.createElement('a');
            enlace.href = 'libros-pdf/' + libro.archivo_pdf; // Asegúrate de que esta ruta sea correcta
            enlace.textContent = 'Descargar PDF';
            enlace.target = '_blank'; // Abre el PDF en una nueva pestaña
            
            libroDiv.appendChild(titulo);
            libroDiv.appendChild(enlace);
            listaLibrosDiv.appendChild(libroDiv);
        });
    }

    // Carga el archivo JSON
    fetch('data/libros.json')
        .then(response => response.json())
        .then(data => {
            libros = data;
            mostrarLibros(libros);
        })
        .catch(error => {
            console.error('Error al cargar los datos:', error);
            listaLibrosDiv.innerHTML = '<p>Lo siento, no se pudieron cargar los libros.</p>';
        });

    // Escucha los cambios en el campo de búsqueda
    filtroInput.addEventListener('keyup', () => {
        const textoFiltro = filtroInput.value.toLowerCase();
        const librosFiltrados = libros.filter(libro => {
            return libro.titulo.toLowerCase().includes(textoFiltro);
        });
        mostrarLibros(librosFiltrados);
    });
});