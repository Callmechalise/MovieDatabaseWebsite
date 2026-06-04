import React from 'react';
import Card from '../components/Card';
import './Favourites.css'
export default function Favourites({ favourites, removeFromFav }) {
  return (
    <div className='Favdiv'>
      {!favourites.length ? (
        <div className='textdiv'>
          <h1>Oops! No favourites Right Now</h1>
          <p>Add movies to your favourites which will appear here</p>
        </div>
      ) : (
        favourites.map(movie => (
          
          <div key={movie.id}>
            <Card movie={movie} crossheart={false} removeFromFav={removeFromFav} />
          </div>
        ))
      )}
    </div>
  );
}
