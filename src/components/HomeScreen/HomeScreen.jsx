import React from 'react'
import Button from './others/Button'

const HomeScreen = ({toggle}) => {
  return (
    <div className="flex items-center justify-between min-h-screen px-10">




      <div className="w-1/2 flex justify-center">
  <img
    src="img1.jpg"
    alt=""
    className="w-[400px] object-contain"
    style={{
      animation: "drop 5s ease-out forwards"
    }}
  />
</div>




      {/* RIGHT CONTENT */}
      <div className="w-1/2 flex flex-col items-start gap-4">

        <h1
  className="text-5xl font-extrabold bg-gradient-to-r from-pink-500 via-purple-600 to-indigo-600 bg-clip-text text-transparent"
  style={{ animation: "spinIn 1s ease-out forwards" }}
>
  Bonjour !!!
</h1>

<h2
  className="text-xl font-semibold bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 bg-clip-text text-transparent"
  style={{
    animation: "fadeIn 1.5s ease forwards",
    animationDelay: "0.7s",
    opacity: 0
  }}
>
  Get Ready to play
</h2>


        <Button  onClick = {toggle}/>

      </div>

    </div>
  )
}

export default HomeScreen
