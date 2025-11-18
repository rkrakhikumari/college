import React from 'react'

export default function NeonButton({ children, onClick, className='' }) {
  return (
    <button
      onClick={onClick}
      className={`
        px-4 py-2 rounded-lg font-semibold shadow-lg 
        transition-transform active:scale-95
        text-white 
        bg-gradient-to-r from-[#6a5aad] via-[#c7a451] to-[#ffd452]
        hover:opacity-90
        ${className}
      `}
    >
      {children}
    </button>
  )
}
