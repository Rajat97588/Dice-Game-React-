import React from "react"

const Button = ({onClick}) => {

  const playSound = () => {
    const audio = new Audio("/sound.mp3") // put sound in public folder
    audio.play().catch(()=>{})
  }

  return (
    <button
      onClick={() => {
        playSound()
        onClick && onClick()
      }}
      className="
        relative
        px-10 py-3
        text-lg font-bold tracking-wide
        text-white
        rounded-xl
        bg-gradient-to-r from-pink-500 via-purple-600 to-indigo-600
        shadow-lg
        transition-all duration-300
        hover:scale-110
        hover:shadow-[0_0_25px_rgba(168,85,247,0.9)]
        active:scale-95
        overflow-hidden
        group
      "
    >
      {/* shine effect */}
      <span className="absolute inset-0 bg-white opacity-10 translate-x-[-100%] group-hover:translate-x-[100%] transition duration-700"></span>

      START
    </button>
  )
}

export default Button
