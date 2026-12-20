import { useState, useEffect } from "react"
import type { PokemonDetails } from "./types/pokemon"
import { getPokemonList, getPokemonDetails, searchPokemon } from "./services/pokeapi"
import PokemonCard from "./components/PokemonCard"
import "./App.css"
import PokemonDetail from "./components/PokemonDetail"

function App() {

   const [pokemonDetails, setPokemonDetails] = useState<PokemonDetails[]>([])
   const [loading, setLoading] = useState(true)
   const [error, setError] = useState<string | null>(null)
   const [currentPage, setCurrentPage] = useState(1)
   const [totalPokemon, setTotalPokemon] = useState(0)
   const totalPages = Math.ceil(totalPokemon / 20)
   const [searchTerm, setSearchTerm] = useState("")
   const [searchQuery, setSearchQuery] = useState("")
   const [selectedPokemon, setSelectedPokemon] = useState<PokemonDetails | null>(null)

   useEffect(() => {
   async function fetchPokemon() {
      setLoading(true)
      setError(null)

      try {
         if (searchQuery.trim()) {
            const result = await searchPokemon(searchQuery.trim())
            setPokemonDetails([result])
         } else {
            const offset = (currentPage - 1) * 20

            const data = await getPokemonList(20, offset)
            const pokemonResults = data.results

            setTotalPokemon(data.count)

            const details = await Promise.all(
               pokemonResults.map((pokemon) => getPokemonDetails(pokemon.url))
            )

            setPokemonDetails(details)
         }
      } catch (err) {
         console.error("Error fetching Pokémon:", err)
         setError("Failed to load Pokémon. Please try again.")
      } finally {
         setLoading(false)
      }
   }

   fetchPokemon()
}, [currentPage, searchQuery])

if (selectedPokemon) {
    return (
        <PokemonDetail
            pokemon={selectedPokemon}
            onBack={() => setSelectedPokemon(null)}
        />
    )
}

return (
   <>
      <h1 className="page-title">Pokédex</h1>

      <p className="page-description">
         Explore and discover Pokémon from the Kanto region
      </p>

      <form onSubmit={(event) => {
         event.preventDefault()
         setCurrentPage(1)
         setSearchQuery(searchTerm)
      }}>
         <input
            type="text"
            placeholder="Search Pokémon..."
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
         />

         <button type="submit">Search</button>

         <button
            type="button"
            onClick={() => {
               setSearchTerm("")
               setSearchQuery("")
               setCurrentPage(1)
            }}
         >
            Clear
         </button>
      </form>

      {loading ? (
         <p>Loading Pokémon...</p>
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
                     onClick={() => setSelectedPokemon(pokemon)}
                  />
               ))}
            </div>

            {!searchQuery && (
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
            )}
         </>
      )}
   </>
)
}
export default App
