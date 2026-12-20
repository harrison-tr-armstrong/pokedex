import "./PokemonCard.css"

interface PokemonCardProps {
   name: string
   id: number
   image: string | null
}

interface PokemonCardProps {
    name: string
    id: number
    image: string | null
    onClick: () => void
}

function PokemonCard({ name, id, image, onClick }: PokemonCardProps) {
   return (
      <button className="pokemon-card" onClick={onClick} type="button">
         <p className="pokemon-id">#{String(id).padStart(3, "0")}</p>
         <h2 className="pokemon-name">
            {name.charAt(0).toUpperCase() + name.slice(1)}
         </h2>
         <img
            src={image ?? "/placeholder.svg"}
            alt={name}
         />
      </button>
   )
}

export default PokemonCard
