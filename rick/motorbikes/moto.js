const jsonUrl = "motorbikes.json";

// Extraemos los datos del archivo JSON
fetch(jsonUrl)
  .then((response) => {
    if (!response.ok) {
      throw new Error("Network response was not ok");
    }
    return response.json();
  })
  .then((data) => {
    // Llamamos a la función para crear las tarjetas de motos
    createMotorbikeCards(data);
  })
  .catch((error) => {
    console.error("Hubo un problema con la operación fetch:", error);
  });

// Función para crear las tarjetas de motos
function createMotorbikeCards(motorbikes) {
  // Creamos un contenedor para las tarjetas
  const container = document.createElement("div");
  container.id = "motorbikesContainer";
  container.style.display = "flex";
  container.style.flexWrap = "wrap";
  container.style.justifyContent = "center";
  document.body.appendChild(container);

  motorbikes.forEach((moto) => {
    const card = document.createElement("div");
    card.classList.add("character-card"); // Puedes crear una clase específica si lo prefieres

    const imageElement = document.createElement("img");
    imageElement.src = moto.imagen;
    imageElement.alt = moto.nombre;

    const nameElement = document.createElement("h2");
    nameElement.textContent = moto.nombre;

    const cilindrajeElement = document.createElement("p");
    cilindrajeElement.textContent = `Cilindraje: ${moto.cilindraje}`;

    const velocidadElement = document.createElement("p");
    velocidadElement.textContent = `Velocidad Máxima: ${moto.velocidad_maxima}`;

    const potenciaElement = document.createElement("p");
    potenciaElement.textContent = `Potencia: ${moto.potencia}`;

    card.appendChild(imageElement);
    card.appendChild(nameElement);
    card.appendChild(cilindrajeElement);
    card.appendChild(velocidadElement);
    card.appendChild(potenciaElement);

    container.appendChild(card);
  });
}