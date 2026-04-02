function MovieCard({movie}) {

  return (

    <div style={{
      width:"200px",
      background:"#111",
      padding:"10px",
      margin:"20px",
      borderRadius:"10px",
      color:"white"
    }}>

      <img 
        src={movie.poster}
        width="180"
        style={{borderRadius:"10px"}}
      />

      <h3>{movie.title}</h3>

      <p>{movie.year}</p>

    </div>

  )

}

export default MovieCard