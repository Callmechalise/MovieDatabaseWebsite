const api_key = import.meta.env.VITE_TMDB_API_KEY;
const base_url="https://api.themoviedb.org/3";

export const getPopulars=async()=>
{
    const res=await fetch(`${base_url}/movie/popular?api_key=${api_key}`);
    const data=await res.json();
    return data.results;
}
export const search=async(item)=>
{
    const res=await fetch(`${base_url}/search/movie?api_key=${api_key}&query=${encodeURIComponent(item)}`);
    const data=await res.json();
    return data.results;
}