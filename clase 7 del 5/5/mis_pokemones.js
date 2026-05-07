const nombrePokemon = "Pikachu";
const tipo = "Elèctrico";
let nivel = 25;

function describirPokemon(nombrePokemon, tipo, nivel){
    return `${nombrePokemon} es de tipo ${tipo} y es nivel ${nivel}`
}

console.log (describirPokemon(nombrePokemon, tipo, nivel));

const esPokemonFuerte = (nivel) => {
    if (nivel > 30){
    return true;
    }
}

console.log (esPokemonFuerte(nivel));

const pokemon = {
    nombre : "Charizard",
    tipo : "Fuego",
    ataques : ["LanzaLlamas", "Vuelo"],
    ataquePrincipal(){
        console.log("El ataque principal es uno muy bueno")
    } 
}

const pokemon1 = {
    nombre : "Greninja",
    tipo : "Agua",
    ataques : ["Shurikens", "Abuelito"],
}

const pokemon2 = {
    nombre : "Pandoro",
    tipo : "Normal",
    ataques : ["PandoroAtaque", "Abuelita"],
}


const muchosPokemons = [pokemon,pokemon1,pokemon2]
muchosPokemons.filter(p => p.tipo = "Fuego")
muchosPokemons.map(p => p.toUpperCase())
