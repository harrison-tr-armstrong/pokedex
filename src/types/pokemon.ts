export interface PokemonListItem {
    name: string
    url: string
}

export interface PokemonListResponse {
    count: number
    next: string | null
    previous: string | null
    results: PokemonListItem[]
}

export interface PokemonDetails {
    id: number
    name: string
    height: number
    weight: number

    sprites: {
        front_default: string | null
        other: {
            "official-artwork": {
                front_default: string | null
            }
        }
    }

    types: {
        type: {
            name: string
        }
    }[]

    abilities: {
        ability: {
            name: string
        }
        is_hidden: boolean
    }[]

    stats: {
        base_stat: number
        stat: {
            name: string
        }
    }[]
}
