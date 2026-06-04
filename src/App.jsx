import './App.css'
import Card from './components/Card'
import Home from './pages/Home';
import demoimg from './assets/demo.jpg'
import { Route,Routes } from 'react-router-dom';
import Favourites from './pages/Favourites';
import Navbar from './components/Navbar';
import { useState } from 'react';

function App() {
  const [favourites, setFavourites] = useState([]);

  const addToFav = (movie) => {
    setFavourites((prev) => {
      if (prev.find((m) => m.id === movie.id)) return prev; // avoid duplicates
      return [...prev, movie];
    });
  };

  const removeFromFav = (id) => {
    setFavourites((prev) => prev.filter((m) => m.id !== id));
  };
  
  return (
    <>  

        <main className='main-content'>
            <Navbar/>
            <Routes>
              <Route path='/' element={<Home addToFav={addToFav} favourites={favourites} removeFromFav={removeFromFav}/>}/>
              <Route path='/favourites' element={<Favourites favourites={favourites}
              removeFromFav={removeFromFav}/>}/>
            </Routes>
        </main> 
    </>
  )
}

export default App
