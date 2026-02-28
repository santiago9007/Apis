const galeria = document.getElementById("galeria");

    fetch("https://jsonplaceholder.typicode.com/photos?_limit=10")
        .then(response => response.json())
        .then(data => {
            data.forEach(foto => {

                const card = document.createElement("div");
                card.classList.add("card");

                card.innerHTML = `
                    <img src="${foto.thumbnailUrl}" alt="${foto.title}">
                    <p class="titulo">${foto.title}</p>
                    <small>ID: ${foto.id}</small>
                `;

                galeria.appendChild(card);
            });
        })
        .catch(error => console.error("Error:", error));