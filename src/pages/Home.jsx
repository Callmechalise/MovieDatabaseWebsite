import React from 'react'
import Card from '../components/Card'
import {useState,useEffect} from 'react'
import './Home.css'
import {getPopulars,search} from '../services/api'
export default function Home({ addToFav ,removeFromFav}) {
    
    const [movies, setMovies] = useState([]);
    const[searchQuery,setSearchQuery]=useState("");
    

    useEffect(()=>{

        const loadMovies=async ()=>
        {   if (!searchQuery.trim())
            {
                const data = await getPopulars();
                setMovies(data);
                return;
            }
            const data = await search(searchQuery);
            setMovies(data);
        }
        loadMovies();
    },[searchQuery]);


    const handleSearch=(e)=>{
        e.preventDefault();
    }
    //key chainxa dynamic rendering lai
    return (
    <div className='home'>

        <form onSubmit={handleSearch} className="search-form">
            <input type='text' placeholder="Search Movies..." className="search-bar" onChange={(e) => setSearchQuery(e.target.value)}/>
            <button type='submit' className="search-button" value={searchQuery}>Search</button>
        </form>
        <div className="movies-grid">
            {/* {movies.map(movie=>{return(movie.title.toLowerCase().startsWith(searchQuery.toLowerCase()) && <Card movie={movie} key={movie.id}/>)})} */}
            {movies.map(movie=>{return(<Card movie={movie} key={movie.id} addToFav={addToFav} crossheart={true} removeFromFav={removeFromFav} />)})}
        </div>
    </div>
  )
}
