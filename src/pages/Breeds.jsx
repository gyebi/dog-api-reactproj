import { useEffect, useMemo, useState } from "react";
import BreedCard from "../components/BreedCard";

export default function Breeds(){

const [data, setData] = useState([]);
const [loading, setLoading] = useState(true);
const [error, setError] = useState(null);
const [query, setQuery] = useState('');
const [page, setPage] = useState(1);

const recordsPerPage = 20;

useEffect(() =>{
    (async() =>{
        try{
            setLoading(true)
            setError(null)

            const res = await fetch("https://api.thedogapi.com/v1/breeds", {
                 headers: {
    "x-api-key": import.meta.env.VITE_DOG_API_KEY
  }
            })
                            
            if(!res.ok) throw Error('Network Error')
                const json = await res.json();

            setData(json);
           

        }catch(err){
            setError(err.message);

        }finally {
            setLoading(false)
        }
    }) ()
},[]);

console.log(data);


const filtered = useMemo (() =>{
    const q = query.trim().toLowerCase();
    if(!q) return data

    return data.filter(b => b.name.toLowerCase().includes(q))

},[data, query]);

const startIndex = (page - 1) * recordsPerPage;
const paginated = filtered.slice(startIndex, startIndex + recordsPerPage);

//const totalPages = Math.ceil(filtered.length / recordsPerPage);
 

if(loading) return <p> Loading dog breeds...</p>
if(error) return <p>Error : {error}</p>;

return(
    <main>
        <div className = "toolbar">
            <input value = {query} 
            onChange = {e => {setQuery(e.target.value);
                 setPage(1);}}
            placeholder = "search by breed..." aria-label ="search characters"
            />
            <span className = "count">{filtered.length} shown </span>

        </div>

        {paginated.length === 0 ? (
            <p> No results . Try different search </p>
        ):(
            <section className = "grid">
                {paginated.map(b => (
                    <BreedCard key ={b.id} breed = {b}/> 
                    ))}
            </section>
        )}


        <div className = "pager">
            <button 
            disabled={page ===1}
            onClick = {() => setPage(p => Math.max(1, p-1))}>
                Previous</button>
            <span>Page {page} </span>
            <button onClick = {() => setPage(p => (p+1))}>
                Next</button>
        </div>
    </main>
)
}