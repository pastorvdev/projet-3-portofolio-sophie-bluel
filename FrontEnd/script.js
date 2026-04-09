
const gallery = document.querySelector(".gallery");

fetch("http://localhost:5678/api/works")
  .then(response => response.json())
  .then(data => {
      console.log(data); // Vérifie que tu reçois un tableau

      data.forEach(work => {
          const figure = document.createElement("figure");

          const img = document.createElement("img");
          img.src = work.imageUrl;
          img.alt = work.title;

          const figcaption = document.createElement("figcaption");
          figcaption.textContent = work.title;

          figure.appendChild(img);
          figure.appendChild(figcaption);

          gallery.appendChild(figure);
      });

  })
  .catch(err => console.error("Erreur fetch :", err));