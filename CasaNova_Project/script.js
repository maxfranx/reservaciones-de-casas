const casas = [
  { nombre: "Casa Moderna", precio: 120, img: "https://images.unsplash.com/photo-1568605114967-8130f3a36994" },
  { nombre: "Casa de Playa", precio: 300, img: "https://media.admagazine.com/photos/67d0728f675d8673b6549ad0/master/w_1600,c_limit/0.4%2003-RVO-CASA-17-JPG-ALTA.jpg" },
  { nombre: "Cabaña en el Bosque", precio: 90, img: "https://suenniosdelbosque.com/wp-content/uploads/2019/09/cenicienta.jpg" },
  { nombre: "Casa de Lujo", precio: 450, img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c" }
];

let seleccionada = null;

function renderCasas(lista) {
  const contenedor = document.getElementById("cards");
  contenedor.innerHTML = "";

  lista.forEach(casa => {
    contenedor.innerHTML += `
      <div class="card">
        <img src="${casa.img}">
        <div class="card-content">
          <h3>${casa.nombre}</h3>
          <p class="price">$${casa.precio} USD / noche</p>
          <button onclick="seleccionar('${casa.nombre}')">Seleccionar</button>
        </div>
      </div>
    `;
  });
}

function seleccionar(nombre) {
  seleccionada = nombre;
  alert("Seleccionaste: " + nombre);
}

function confirmar() {
  if (!seleccionada) {
    alert("Selecciona una casa primero");
    return;
  }
  alert("Reserva confirmada en: " + seleccionada);
}

document.getElementById("search").addEventListener("input", filtrar);
document.getElementById("priceRange").addEventListener("input", filtrar);

function filtrar() {
  const texto = document.getElementById("search").value.toLowerCase();
  const precio = document.getElementById("priceRange").value;

  document.getElementById("priceValue").innerText = precio;

  const filtradas = casas.filter(c =>
    c.nombre.toLowerCase().includes(texto) &&
    c.precio <= precio
  );

  renderCasas(filtradas);
}

renderCasas(casas);
