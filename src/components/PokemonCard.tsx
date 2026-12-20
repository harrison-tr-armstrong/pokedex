import "./PokemonCard.css"
interface PokemonCardProps {
   name: string
   id: number
   image: string | null
}

function PokemonCard({ name, id, image }: PokemonCardProps) {
   return (
      <div className="pokemon-card">
         <p className="pokemon-id">#{String(id).padStart(3, "0")}</p>
         <h2 className="pokemon-name">
            {name.charAt(0).toUpperCase() + name.slice(1)}
         </h2>
         <img
            src={image ?? "/placeholder.svg"}
            alt={name}
         />
      </div>
   )
}

export default PokemonCard
