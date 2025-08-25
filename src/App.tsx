import './App.css';
import { useState, useEffect } from 'react';
import Header from './components/Header';
import Navbar from './components/Navbar';
import CovibGI from './components/Covib/CovibGI';
import CovibByC from './components/Covib/CovibByC';
import { Route, Routes } from 'react-router-dom';
import Home from './components/Home';

function App() {

  // Estado para controlar la visibilidad del navbar 
  const [isNavVisible, setIsNavVisible] = useState(true);
  // Estado para el modo oscuro
  const [isDarkMode, setIsDarkMode] = useState(true);
  // estado nuevo para saber si el nav ha sido activado manualmente
  const [isNavActivated, setIsNavActivated] = useState(false);

  // Función para verificar el tamaño de la pantalla
  const checkScreenSize = () => {
    if (window.innerWidth < 1280) {
      setIsNavVisible(false);
    } else {
      setIsNavVisible(true);
    }
  };

  // Función para alternar la visibilidad
  const toggleNav = () => {
    setIsNavVisible(!isNavVisible);
    setIsNavActivated(!isNavActivated);
  };
  // función para manejar el mouse enter
  const handleMouseEnter = () => {
    // Si el navbar no está anclado, se expande al pasar el mouse.
    if (!isNavActivated) {
      setIsNavVisible(true);
    }
  };
  //funcion para manejar el mouse leave
  const handleMouseLeave = () => {
    // Si el navbar no está anclado, se colapsa al quitar el mouse.
    if (!isNavActivated) {
      setIsNavVisible(false);
    }
  };

  // Hook para aplicar la clase al <html> cada vez que isDarkMode cambia
  useEffect(() => {

    checkScreenSize();
    window.addEventListener('resize', checkScreenSize);

    return () => {
      window.removeEventListener('resize', checkScreenSize);
    };
  }, []);

  // Función para alternar el estado
  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  };

  return (
    <>
      <div className="min-h-screen xl:flex top-0 bg-(--background)">
        <Navbar
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
          className={` ${isNavVisible ? 'w-[290px] translate-x-0 ' : 'w-[90px] -translate-x-full '}`} 
          statusNav={isNavVisible} />
        <div className={`flex-1 transition-all duration-300 ease-in-out  ${isNavVisible ? 'xl:ml-[290px]' : 'xl:ml-[90px]'}`}>
          <Header onToggleNav={toggleNav} onToggleDarkMode={toggleDarkMode} isDarkMode={isDarkMode} statusNav={isNavVisible} />
          <Routes>
            <Route path="*" element={<Home />} />
            <Route path="/covibgi" element={<CovibGI />} />
            <Route path="/covibbyc" element={<CovibByC />} />
          </Routes>
        </div>
      </div>

    </>
  )
}

export default App
