import { useState, useEffect } from "react"
import type { PokemonListItem, PokemonDetails } from "./types/pokemon"
import { getPokemonList, getPokemonDetails } from "./services/pokeapi"
import PokemonCard from "./components/PokemonCard"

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
               <PokemonCard
                  key={pokemon.id}
                  name={pokemon.name}
                  id={pokemon.id}
                  image={pokemon.sprites.front_default}
               />
            ))}
         </div>
      </>
  )
}

export default App
