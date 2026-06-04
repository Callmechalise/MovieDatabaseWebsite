import './Card.css'

export default function Card({ movie, addToFav,crossheart,removeFromFav}) {

  const onlike = () => {
    addToFav(movie);
  };
  const removal=()=>
  {
    removeFromFav(movie.id)
  }

    return (
        <div className="movie-card">
            <div className="image">
                <img src=
                {
                    movie.poster_path
                    ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
                    : "/placeholder.png"
                    } 
                alt={movie.title}/>
            </div>
            <div className="overlay">
                {crossheart?<button className="heart-btn" onClick={onlike}>❤︎</button>:<button className="heart-btn" onClick={removal}>X</button>}
            </div>
            <div className="movie-info">
                <h3>{movie.title}</h3>
                <p>{movie.release_date}</p>
                <p>{movie.overview?movie.overview.slice(0,100)+"...":""}</p>
            </div>
        </div>
    );
}