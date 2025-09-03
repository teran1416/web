document.addEventListener("DOMContentLoaded", async () => {
    const container = document.getElementById("characterDetail");
    const character = JSON.parse(localStorage.getItem("selectedCharacter"));

    // Crear la card
    const card = document.createElement("div");
    card.classList.add("character-card");

    // Imagen
    const imageElement = document.createElement("img");
    imageElement.src = character.image;

    // Nombre
    const nameElement = document.createElement("h2");
    nameElement.textContent = character.name;

    // Episodios
    const episodesTitle = document.createElement("h3");
    episodesTitle.textContent = "Capítulos:";

    const episodesList = document.createElement("ul");
    episodesList.style.fontSize = "18px";
    episodesList.style.textAlign = "left";
    episodesList.style.maxHeight = "160px";
    episodesList.style.overflowY = "auto";
    episodesList.style.margin = "10px auto";

    // Obtener nombres de episodios
    const episodePromises = character.episode.map(url => fetch(url).then(r => r.json()));
    const episodes = await Promise.all(episodePromises);

    episodes.forEach(ep => {
        const li = document.createElement("li");
        li.textContent = `${ep.episode} - ${ep.name}`;
        episodesList.appendChild(li);
    });

    // Agregar elementos a la card
    card.appendChild(imageElement);
    card.appendChild(nameElement);
    card.appendChild(episodesTitle);
    card.appendChild(episodesList);

    // Mostrar la card
    container.appendChild(card);
});