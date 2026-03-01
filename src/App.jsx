
import {Routes, Route, Link} from "react-router-dom"
import Home from './pages/Home'
import Breeds from './pages/Breeds'
import BreedDetails from './pages/BreedDetails'
//import Navbar from "./components/Navbar";



 function App() {
 
  return (
    <div className= "container">
      <header className = "navbar">
        <Link to= '/'className= "brand" >Dog Breed Info</Link>
      
      </header>

      
      <Routes>
        
        <Route path= "/" element={<Breeds/>}/>
        <Route path= "/breed/:id" element={<BreedDetails/>}/>
      </Routes>

    </div>
  )
}

export default App
