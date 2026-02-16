

const container = document.getElementById('container');

// Título
const nuevoParrafo = document.createElement('h1');
nuevoParrafo.textContent = "Estudiantes";
container.appendChild(nuevoParrafo);

const lista = [
    { id: 1, fullname: "Marcelo Cedeno", url: "https://i.pinimg.com/736x/3c/67/40/3c67403ba81cf92f78de8159a999441a.jpg" },
    { id: 2, fullname: "Kevin Benalcazar", url: "https://i.pinimg.com/736x/6a/29/3c/6a293cccc6f710ea63c0fbe0640a94cd.jpg" } // Corregí el ID a 2
];
const nuevalista = document.createElement('ul');


lista.forEach((item) => {
    const caja = document.createElement('div');
    const imagen = document.createElement('img');
    imagen.src = item.url;
    const nombres = document.createElement('p');
    nombres.textContent =item.fullname;
    caja.appendChild(imagen)
    caja.appendChild(nombres)
container.appendChild(caja);

});


container.appendChild(nuevalista);

