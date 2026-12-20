import { useState, useEffect } from "react";
import type { PokemonListItem } from "./types/pokemon"
import { getPokemonList } from "./services/pokeapi"

function App() {

   const [pokemon, setPokemon] = useState<PokemonListItem[]>([])

   useEffect(() => {
      async function fetchPokemon() {
         const data = await getPokemonList()
         const pokemonResults = data.results
         setPokemon(pokemonResults)
      }
      fetchPokemon()
   }, [])

  return (
      // JSX goes here
      <>
      <h1>Pokédex</h1>
      <p>Explore and discover Pokémon from across the Pokémon world</p>
      </>
  )
}

export default App
