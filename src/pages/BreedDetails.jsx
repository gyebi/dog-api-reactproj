import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

export default function BreedDetails() {
  const { id } = useParams();
  const [breed, setBreed] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    (async () => {
      try {
        setLoading(true);
        setError(null);

        const res = await fetch("https://api.thedogapi.com/v1/breeds", {
          headers: {
            "x-api-key": import.meta.env.VITE_DOG_API_KEY,
          },
        });

        if (!res.ok) throw new Error("Failed to Fetch Dog Breed Details");
        const json = await res.json();
        const found = json.find((b) => b.id === id);

        setBreed(found);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    })();
  }, [id]);

  console.log("URL id:", id);
  console.log("URL id type:", typeof id);

  if (loading) return <p> Loading dog breeds ...</p>;
  if (error) return <p>Error: {error} </p>;
  if (!breed) return <p>Breed not found </p>;

  return (
    <main className="details">
      <div className="details-image">
        <img src={breed.image?.url} alt={breed.name} width="400" height = "400"/>
      </div>
      <div>
        <h2>{breed.name}</h2>
        <p>
          <strong>Bred For: </strong>
          {breed.bred_for || "Not Known"}
        </p>
        <p>
          <strong>Life Expentancy: </strong>
          {breed.life_span || "Not Known"}
        </p>
        <p>
          <strong>Origin: </strong>
          {breed.origin}
        </p>
        <p>
          <strong>Temperament: </strong>
          {breed.temperament}
        </p>
      </div>

      <Link to="/" className="btn">
        Back to Breeds
      </Link>
    </main>
  );
}
