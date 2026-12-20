import { useState, useEffect } from "react"
import type { PokemonDetails } from "./types/pokemon"
import { getPokemonList, getPokemonDetails } from "./services/pokeapi"
import PokemonCard from "./components/PokemonCard"
import "./App.css"

function App() {

   const [pokemonDetails, setPokemonDetails] = useState<PokemonDetails[]>([])

   useEffect(() => {
      async function fetchPokemon() {
         const data = await getPokemonList()
         const pokemonResults = data.results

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
         <h1 className="page-title">Pokédex</h1>
         <p className="page-description">Explore and discover Pokémon from the Kanto region</p>

         <div className="pokemon-grid">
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
