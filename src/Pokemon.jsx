import { useEffect, useState } from 'react';
import './index.css'
import { PokemonCards } from './PokemonCards';

export const Pokemon = () => {
    const[pokemon, setPokemon] = useState([]);
    const[loading, setLoading] = useState(true);
    const[error, setError] = useState(null);
    const [search, setsearch] = useState("")

    const API = "https://pokeapi.co/api/v2/pokemon?limit=50";

    async function fetchPokemon(){
        try {
            const res = await fetch(API);
            const data = await res.json();
            const detailedData = data.results.map(async(currPokemon) => {
                const res = await fetch(currPokemon.url);
                const data = await res.json();
                return data;
            })
            
            const detailedresp = await Promise.all(detailedData);
            console.log(detailedresp)
            setPokemon(detailedresp);
            setLoading(false)
        } catch (error) {
            console.log(error)
            setError(error);
            setLoading(false);
        }
    }
    // search functionality
    const searchData = pokemon.filter((currPokemon) => currPokemon.name.toLowerCase().includes(search.toLowerCase()));

    useEffect(() => {
      fetchPokemon()
    }, [])
    
    if(loading){
        return <div>
            <h1>Loading...</h1>
        </div>
    }

    if(error){
        return <div>
            <h1>{error.message}</h1>
        </div>
    }

    return(
        <>
            <section className='container'>
                <header>
                    <h1>Lets catch Pokemon</h1>
                </header>
                <div className='pokemon-search'>
                    <input type="text"
                    placeholder='Search Pokemon'
                    value={search}
                    onChange={(e) => setsearch(e.target.value)} />
                </div>
                <div>
                    <ul className='cards'>
                        {
                            searchData.map((currPokemon) => {
                                return <PokemonCards key={currPokemon.id} PokemonData = {currPokemon}/>;
                            })
                        }
                    </ul>
                </div>
            </section>
        </>
    );
};