import type { PokemonListResponse } from "../types/pokemon"

export async function getPokemonList(): Promise<PokemonListResponse> {
   const response = await fetch("https://pokeapi.co/api/v2/pokemon?limit=20&offset=0")
   if (!response.ok) {
      throw new Error("Failed to fetch Pokémon")
   }
   const data = await response.json() as PokemonListResponse

   return data
}
