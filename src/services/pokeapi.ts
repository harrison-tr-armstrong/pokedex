import type { PokemonListResponse, PokemonDetails } from "../types/pokemon"

export async function getPokemonList(
   limit: number = 20,
   offset: number = 0
): Promise<PokemonListResponse> {
   const response = await fetch(
      `https://pokeapi.co/api/v2/pokemon?limit=${limit}&offset=${offset}`
   )

   if (!response.ok) {
      throw new Error("Failed to fetch Pokémon")
   }

   const data = await response.json() as PokemonListResponse

   return data
}

export async function getPokemonDetails(url: string): Promise<PokemonDetails> {
   const response = await fetch(url)

   if (!response.ok) {
      throw new Error("Failed to fetch Pokémon details")
   }

   const data = await response.json() as PokemonDetails

   return data
}

export async function searchPokemon(name: string): Promise<PokemonDetails> {
   const response = await fetch(
      `https://pokeapi.co/api/v2/pokemon/${name.toLowerCase()}`
   )

   if (!response.ok) {
      throw new Error("Pokémon not found")
   }

   const data = await response.json() as PokemonDetails

   return data
}
