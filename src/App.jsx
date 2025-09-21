import React, { useState } from 'react'
import './App.css'

function App() {

  const[watch, setWatch] = useState("watchlist-none")
  const [count, setCount] = useState(0)
  const [movies, setMovies] = useState([
    {
      name: "The Shawshank Redemption",
      pic: "https://encrypted-tbn3.gstatic.com/images?q=tbn:ANd9GcSf1DK32xKMQzqSl8wnY1BLVu_gdwsRYzVSNM6A03r6c-fEwrif8raKzkFRuerw1KHdDICvOw",
      status: "Add to watchlist"
    },
    {
      name:"The Godfather",
      pic:"https://encrypted-tbn2.gstatic.com/images?q=tbn:ANd9GcQAY2xsJVIZxm3K0gNtOMr9CSCvLdr5kdo3V3pv2HMuUkTBhFzRe5-b8NDRmO1mt5S5Xp_YyQ",
      status:"Add to watchlist"
    },
    {
      name:"The Dark Knight",
      pic:"https://encrypted-tbn3.gstatic.com/images?q=tbn:ANd9GcTfE_qrYMBZ_JB8om-34WGaZARhpX26yWRttqIDvn4_7l--UzX8mxKcPrc59IcvTpEA_G8gPA",
      status:"Add to watchlist"
    }
    ,
    {
      name:"12 Angry Men",
      pic:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQAJZnplMwjCtHf_SAhxWLTDEoVWunMNp53CemNoORRZQtxI-3tYSUYk1hLb_jBwgvxFXMQ",
      status:"Add to watchlist"
    },
    {
      name:"Pulp Fiction",
      pic:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSCqzGSUVlP74iyuFujryxWBYV6yqGirkn7BFHIJXEMzS4gNI-Z2wEKZsW6dLYA9B77BgyPdg",
      status:"Add to watchlist"
    },
    {
      name:"Forrest Gump",
      pic:"https://encrypted-tbn2.gstatic.com/images?q=tbn:ANd9GcTNI2SBzYW95C8Wo7zYV3bzVzem58xPnUzsZGLsnLg17mSMgR574acQZpgNK7a5XeF3THjqgQ",
      status:"Add to watchlist"
    }
    ,
    {
      name:"The Matrix",
      pic:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQCWXVvfvZR3oe7PCMM0exwV0dObOTKvLfSM-bjvKpQ1VegKXuCtq6aBrxqbIgUNxMbfavy",
      status:"Add to watchlist"
    },
    {
      name:"Goodfellas",
      pic:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSaYiQLHhizpAwRO30igRfufqLUJrELVXn8YrRwDtWLOxQQaAvM5IDvYrPGijDD5fa8LA0r",
      status:"Add to watchlist"
    }
  ])

  const[watchlist, setWatchlist] = useState([])


  function updateWatchlist(index, status, name) {
    if (status == "Add to watchlist") {
      setCount(count + 1)
      let updated = movies
      updated[index].status = "Remove from watchlist"
      setMovies(updated)

      setWatchlist([...watchlist, movies[index]])
    }
    else{
      setCount(count - 1)
      let updated = movies
      updated[index].status = "Add to watchlist"
      setMovies(updated)
      let newArr = watchlist.filter((item,index)=>item.name!=name)
      setWatchlist(newArr)  
    }

  }


  function showWatchlist(){
    setWatch("watchlist-block")
  }

  function removeWatchlist(){
    setWatch("watchlist-none")
  }

  return (
    <>
      <header>
        <button onClick={showWatchlist}>Watchlist : {count}</button>

      </header>
      <br /><br /><br />
      <hr />
      <br /><br />

      <div id="movies">
        {movies.map((item, index) =>
          <div key={index} className='movie'>
            <img src={item.pic}/>
            <h3>{item.name}</h3>
            <button onClick={() => updateWatchlist(index, item.status, item.name)}>{item.status}</button>
          </div>

        )}
      </div>


      <div id={watch}>
          <img src="remove.png" alt="" onClick={removeWatchlist}/>

          {watchlist.map((item, index)=> 
            <div key={index} className='watchlist-container'>
              <img src={item.pic} alt="" width="50" height="50"/>
              <p>{item.name}</p>
            </div>
          )}
      </div>
    </>
  )
}

export default App