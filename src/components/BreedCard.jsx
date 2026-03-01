import { Link } from "react-router-dom"

export default function BreedCard({breed}){

    if (!breed) return null;

    const imageUrl = breed.image?.url;

    console.log(breed.image?.url);

    return(
        <article className = "card">
          <img src = {imageUrl} alt = {breed.name} />
            <h3>{breed.name}</h3>
            <p>Life Span:{breed.life_span}</p>
            <p>Origin:{breed.origin}</p>

            <Link to = {`/breed/${breed.id}`} className = "btn">View Details </Link>

        </article>
    )
}