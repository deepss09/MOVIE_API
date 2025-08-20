import { Routes, Route } from 'react-router-dom';
import './css/App.css'
import MovieCard from "./components/MovieCard"
import Home from "./pages/Home"
import Favorites from './pages/Favorites';
import { MovieProvider } from './context/MovieContext';
import NavBar from './components/NavBar';
function App() {
  const movieNumber = 1;
 
  return (
    <MovieProvider>
      
        <NavBar/>
        <main className="main-content">
          <Routes>
            <Route path = "/" element = {<Home/>}/>
            <Route path = "/favorites" element = {<Favorites/>}/>
          </Routes>
        </main>
        {/* {movieNumber == 1 ? (
        <MovieCard movie = {{title: "Mandala murders", release_date : "2024"}}/>
        ) : (
         <MovieCard movie = {{title: "Mandala murders", release_date : "2020"}}/>
        )} */}
        {/* <Home/> */}
  
    </MovieProvider>
  );
}

export default App
