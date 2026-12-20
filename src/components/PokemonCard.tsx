import "./PokemonCard.css"
interface PokemonCardProps {
   name: string
   id: number
   image: string | null
}

function PokemonCard({ name, id, image }: PokemonCardProps) {
   return (
      <div className="pokemon-card">
         <p>#{id}</p>
         <h2>{name}</h2>
         <img src={image ?? ""} alt={name} />
      </div>
   )
}

export default PokemonCard
