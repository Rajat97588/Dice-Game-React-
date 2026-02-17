import React from 'react'
import HomeScreen from './components/HomeScreen/HomeScreen'
import {useState } from 'react'
import MainScreen from "./components/HomeScreen/MainScreen/MainScreen";




const App = () => {


  const [isGameStarted, setisGameStarted] = useState(false)


  const toggleGamePlay = () => {
    setisGameStarted((prev) => !prev);
  };


  return (
    <div>
      {isGameStarted ? <MainScreen/> : <HomeScreen toggle={toggleGamePlay}/>}
      
    </div>
  )
}

export default App
