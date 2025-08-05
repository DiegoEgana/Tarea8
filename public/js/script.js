
const listaPokemon = document.getElementById("listaPokemon");

let URL = "https://pokeapi.co/api/v2/pokemon";


const getData = (async () => {

        const getDataRaw = await fetch("https://pokeapi.co/api/v2/pokemon/")
        const data = await getDataRaw.json()
        const pokemones = data.results
    
        
    pokemones.forEach(pokemon => {
        const pokeNombre = pokemon.name
        const pokeURL = pokemon.url

        fetch(pokeURL)
            .then((response) => response.json())
            .then((data) => {
                mostrarPokemon(data);
            });

    
    });
})()

function mostrarPokemon(poke) {
    

    listaPokemon.innerHTML += `<div class="pokemon-todos" id="listaPokemon">
            <div class="pokemon">
                <p class="pokemon-id-back"></p>
                <div class="pokemon-imagen">
                    <img src="${poke.sprites.other["official-artwork"].front_default}" alt="${poke.name}">
                </div>
                <div class="pokemon-info">
                    <div class="nombre-contenedor">
                        <p class="pokemon.id">${poke.id}</p>
                        <h2 class="pokemon-nombre">${poke.name}</h2>
                    </div>
                </div>
            </div>
        </div>
`
}
