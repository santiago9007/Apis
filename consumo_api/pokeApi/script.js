async function buscarPokemon() {
    const nombre = document.getElementById('pokemonInput').value.toLowerCase();

    const url = `https://pokeapi.co/api/v2/pokemon/${nombre}`;

    try{
        const respuesta = await fetch(url);
        if(!respuesta.ok) throw new Error("Pokémon no encontrado");

        const data = await respuesta.json();

        document.getElementById('pokemonCard').innerHTML = 
        `<h2>${data.name.toUpperCase()}</h2>
        <img src="${data.sprites.front_default}" alt="${data.name}">
        <p><strong>Tipo:</strong>${data.types.map(t => t.type.name).join(", ")}</p>
        <p><strong>ID:</strong>${data.id}</p>`
    } catch(error){
        document.getElementById('pokemonCard').innerHTML = 
        `<p>${error.message}</p>` 
    }
}