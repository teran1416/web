const jsonUrl = "portafolio.json";

// Extraemos los datos del archivo JSON
fetch(jsonUrl)
  .then((response) => {
    if (!response.ok) {
      throw new Error("Network response was not ok");
    }
    return response.json();
  })
  .then((data) => {
    // Llamamos a la función para crear la tarjeta
    createProfileCard(data);
  })
  .catch((error) => {
    console.error("Hubo un problema con la operación fetch:", error);
  });

// Función para crear la tarjeta de perfil
function createProfileCard(profile) {
  // Creamos el contenedor
  const container = document.createElement("div");
  container.classList.add("profile-card");

  // Contenedor para la información de texto
  const info = document.createElement("div");
  info.classList.add("profile-info");

  // Creamos los elementos
  const name = document.createElement("h2");
  name.textContent = profile.Nombre;

  const edad = document.createElement("p");
  edad.textContent = `Edad: ${profile.Edad}`;

  const carrera = document.createElement("p");
  carrera.textContent = `Carrera: ${profile.Carrera}`;

  const semestre = document.createElement("p");
  semestre.textContent = `Semestre: ${profile.Semestre}`;

  const universidad = document.createElement("p");
  universidad.textContent = `Universidad: ${profile.Universidad}`;

  const ciudad= document.createElement("p");
  ciudad.textContent = `Ciudad: ${profile.Ciudad}`;



  // Agregamos los elementos al contenedor de información
  info.appendChild(name);
  info.appendChild(edad);
  info.appendChild(ciudad);
  info.appendChild(carrera);
  info.appendChild(semestre);
  info.appendChild(universidad);


  // Agrega el ícono de GitHub
  const githubIcon = document.createElement("i");
  githubIcon.className = "bi bi-github";
  githubIcon.style.fontSize = "2.5rem"; // Tamaño del icono
  githubIcon.style.marginTop = "10px";
  githubIcon.style.cursor = "pointer";

  const githubLink = document.createElement("a");
  githubLink.href = "https://github.com/teran1416";
  githubLink.target = "_blank";
  githubLink.appendChild(githubIcon);
  info.appendChild(githubLink);

  const foto = document.createElement("img");
  foto.src = profile.Foto;
  foto.alt = "Foto de perfil";
  

  // Agregamos el contenedor de información y la foto al contenedor principal
  container.appendChild(info);
  container.appendChild(foto);

  // Agregamos el contenedor al body
  document.body.appendChild(container);
}