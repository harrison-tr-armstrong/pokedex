
import "./PokemonDetail.css"
import type { PokemonDetails } from "../types/pokemon"

interface PokemonDetailProps {
    pokemon: PokemonDetails
    onBack: () => void
}


function PokemonDetail({ pokemon, onBack }: PokemonDetailProps) {
    const artwork = pokemon.sprites.other["official-artwork"].front_default

    return (
        <div className="pokemon-detail">
            <button onClick={onBack}>Back to Pokédex</button>

            <h1>
                {pokemon.name.charAt(0).toUpperCase() + pokemon.name.slice(1)}
            </h1>

            <p>#{String(pokemon.id).padStart(3, "0")}</p>

            <div className="detail-layout">
                <div className="detail-artwork">
                    <img
                        src={artwork ?? "/placeholder.svg"}
                        alt={pokemon.name}
                    />
                </div>

                <div className="detail-information">
                    <h2>Types</h2>

                    <div className="pokemon-types">
                        {pokemon.types.map((item) => (
                            <span
                                key={item.type.name}
                                className={`type-badge type-${item.type.name}`}
                            >
                                {item.type.name}
                            </span>
                        ))}
                    </div>

                    <h2>Measurements</h2>
                    <p>Height: {pokemon.height / 10} m</p>
                    <p>Weight: {pokemon.weight / 10} kg</p>

                    <h2>Abilities</h2>
                    <ul>
                        {pokemon.abilities.map((item) => (
                            <li key={item.ability.name}>
                                {item.ability.name}
                                {item.is_hidden && " (Hidden)"}
                            </li>
                        ))}
                    </ul>

                    <h2>Base Stats</h2>

                    <div className="stats-container">
                        {pokemon.stats.map((item) => (
                            <div className="stat-row" key={item.stat.name}>
                                <span className="stat-name">
                                    {item.stat.name.replace("-", " ")}
                                </span>

                                <div className="stat-bar-background">
                                    <div
                                        className="stat-bar-fill"
                                        style={{
                                            width: `${Math.min(item.base_stat / 255 * 100, 100)}%`
                                        }}
                                    />
                                </div>

                                <span className="stat-value">
                                    {item.base_stat}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    )
}


export default PokemonDetail

