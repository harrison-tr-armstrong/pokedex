import { useState, useEffect } from "react"
import type { PokemonDetails } from "./types/pokemon"
import { getPokemonList, getPokemonDetails } from "./services/pokeapi"
import PokemonCard from "./components/PokemonCard"
import "./App.css"

function App() {

   const [pokemonDetails, setPokemonDetails] = useState<PokemonDetails[]>([])
   const [loading, setLoading] = useState(true)
   const [error, setError] = useState<string | null>(null)

   useEffect(() => {
      async function fetchPokemon() {
         try {
            const data = await getPokemonList()
            const pokemonResults = data.results

            const details = await Promise.all(
               pokemonResults.map((pokemon) => getPokemonDetails(pokemon.url))
            )

            setPokemonDetails(details)
         } catch (err) {
            setError("Failed to load Pokémon. Please try again.")
         } finally {
            setLoading(false)
         }
      }

      fetchPokemon()
   }, [])

  return (
      <>
         <h1 className="page-title">Pokédex</h1>
         <p className="page-description">
            Explore and discover Pokémon from the Kanto region
         </p>

         {loading ? (
            <p>Loading Pokemon...</p>
         ) : error ? (
            <p className="error-message">{error}</p>
         ) : (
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
         )}
      </>
  )
}
export default App
