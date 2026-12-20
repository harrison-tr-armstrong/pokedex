import { useState, useEffect } from "react";
import type { PokemonListItem, PokemonDetails } from "./types/pokemon"
import { getPokemonList, getPokemonDetails } from "./services/pokeapi"

function App() {

   const [pokemon, setPokemon] = useState<PokemonListItem[]>([])
   const [pokemonDetails, setPokemonDetails] = useState<PokemonDetails[]>([])

   useEffect(() => {
      async function fetchPokemon() {
         const data = await getPokemonList()
         const pokemonResults = data.results
         setPokemon(pokemonResults)

         const details = await Promise.all(
            pokemonResults.map((pokemon) => getPokemonDetails(pokemon.url))
         )
         setPokemonDetails(details)
      }
      fetchPokemon()
   }, [])

  return (
      //JSX goes here
      <>
         <h1>Pokédex</h1>
         <p>Explore and discover Pokémon from across the Pokémon world</p>

         <div>
            {pokemonDetails.map((pokemon) => (
               <div key={pokemon.id}>
                  <h2>{pokemon.name}</h2>
                  <img src={pokemon.sprites.front_default ?? ""} alt={pokemon.name} />
               </div>
            ))}
         </div>
      </>
  )
}

export default App
