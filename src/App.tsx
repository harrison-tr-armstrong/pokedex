import { useState, useEffect } from "react"
import type { PokemonDetails } from "./types/pokemon"
import { getPokemonList, getPokemonDetails } from "./services/pokeapi"
import PokemonCard from "./components/PokemonCard"
import "./App.css"

function App() {

   const [pokemonDetails, setPokemonDetails] = useState<PokemonDetails[]>([])
   const [loading, setLoading] = useState(true)
   const [error, setError] = useState<string | null>(null)
   const [currentPage, setCurrentPage] = useState(1)
   const [totalPokemon, setTotalPokemon] = useState(0)
   const totalPages = Math.ceil(totalPokemon / 20)

   useEffect(() => {
   async function fetchPokemon() {
      setLoading(true)
      setError(null)

      try {
         const offset = (currentPage - 1) * 20

         const data = await getPokemonList(20, offset)
         const pokemonResults = data.results

         setTotalPokemon(data.count)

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
}, [currentPage])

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
         <>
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

            <div className="pagination">
               <button
                  onClick={() => setCurrentPage(currentPage - 1)}
                  disabled={currentPage === 1}
               >
                  Previous
               </button>

               <span>
                  Page {currentPage} of {totalPages}
               </span>

               <button
                  onClick={() => setCurrentPage(currentPage + 1)}
                  disabled={currentPage === totalPages}
               >
                  Next
               </button>
            </div>
         </>
      )}
   </>
)
}
export default App
