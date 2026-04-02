import { useState } from "react"
import axios from "axios"
import "./App.css"

function App(){

const [movies,setMovies] = useState([])
const [search,setSearch] = useState("")

const searchMovies = () => {

axios
.get(`http://localhost:5000/movies/${search}`)
.then((res)=>{
setMovies(res.data.Search)
})

}

return(

<div>

<h1 className="title">Movie App</h1>

<div className="search-box">

<input
type="text"
placeholder="Search movie..."
onChange={(e)=>setSearch(e.target.value)}
/>

<button onClick={searchMovies}>
Search
</button>

</div>

<div className="movie-container">

{movies && movies.map((movie)=>(

<div className="movie-card" key={movie.imdbID}>

<img src={movie.Poster} />

<h3>{movie.Title}</h3>

<p>{movie.Year}</p>

</div>

))}

</div>

</div>

)

}

export default App
