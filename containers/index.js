
const container = document.getElementById('container');

// Título
const nuevoParrafo = document.createElement('h1');
nuevoParrafo.textContent = "Estudiantes";
container.appendChild(nuevoParrafo);

const students = ['luis', 'pedro', 'roberto', 'yosef', 'marcelo', 'yaqui', 'selene'];
const nuevaLista = document.createElement('ul');

// Bucle para crear cada elemento de la lista
students.forEach((name) => {
    const item = document.createElement('li');
    item.textContent = name;
    nuevaLista.appendChild(item); // Añade cada alumno a la lista
});

// IMPORTANTE: Añadir la lista completa al contenedor
container.appendChild(nuevaLista);