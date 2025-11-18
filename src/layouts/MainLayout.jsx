import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import image from "../assets/img.jpg"

export default function MainLayout({ children }) {
  const loc = useLocation();

  return (
    <div className="min-h-screen p-6">

      {/* 🌟 TOP CENTER LOGO */}
      <div className="flex flex-col items-center mb-6">
        <img 
          src={image} 
          alt="College Logo" 
          className="h-20 rounded-full bg-transparent  "
        />

        <h1 className="text-5xl font-black tracking-wide 
               bg-linear-to-r from-[#fff8dc] to-[#ffd452] 
               bg-clip-text text-transparent 
               drop-shadow-[0_3px_14px_rgba(255,212,82,0.35)]">
  MDDM Inter College
</h1>

      </div>

      {/* HEADER */}
      <header className="flex items-center justify-between">
        
        {/* Left empty */}
        <div></div>

        {/* NAVIGATION */}
        <nav className="flex gap-4">
          <Link 
            to="/student-login"
            className={`px-4 py-2 rounded-md text-sm font-medium transition ${
              loc.pathname.startsWith('/student')
                ? 'bg-white/10 backdrop-blur-md'
                : 'hover:bg-white/5'
            }`}
          >
            Student
          </Link>

          <Link 
            to="/teacher-login"
            className={`px-4 py-2 rounded-md text-sm font-medium transition ${
              loc.pathname.startsWith('/teacher')
                ? 'bg-white/10 backdrop-blur-md'
                : 'hover:bg-white/5'
            }`}
          >
            Teacher
          </Link>
        </nav>
      </header>

      {/* MAIN */}
      <main>{children}</main>

      {/* FOOTER */}
      <footer className="mt-12 text-center text-xs text-white/50">
        © {new Date().getFullYear()} MDDM • Built with ❤️
      </footer>
    </div>
  );
}
