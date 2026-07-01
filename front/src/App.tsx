import { BrowserRouter, Routes, Route } from 'react-router-dom'

import Home from './components/Home'
import AboutMe from './components/AboutMe'
import NavBar from './components/NavBar'
import Footer from './components/Footer'
import Hobbies from './components/Hobbies'
import Threads from './components/Threads'
import Portfolio from './components/Portfolio'
import "./index.css"

import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import ScrollToTop from './components/ScrollToTop'


function App() {
  const [isNavHover, setNavHover] = useState(false);
  const { t } = useTranslation();

  return (
    <>
      <BrowserRouter>
      <ScrollToTop />
        <div className={`page flex flex-col pb-25 min-h-screen flex-1 ${isNavHover ? "lg:!ml-75" : "lg:!ml-40"} transition-all duration-300 ease-in-out`}>
          <NavBar setNavHover={setNavHover}/>
          <div className="flex-grow w-full px-5 left-0 mx-auto pt-17 lg:flex-col lg:pt-5">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/portfolio" element={<Portfolio />} />
              <Route path="/aboutme" element={<AboutMe />} />
              <Route path="/hobbies" element={<Hobbies />} />
              <Route path="/threads" element={<Threads />} />
            </Routes>
          </div>
          <Footer/>
        </div>
      </BrowserRouter>
    </>
  )
}

export default App
