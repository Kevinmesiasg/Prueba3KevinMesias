import { HashRouter as Router, Routes, Route } from "react-router-dom";

import NavBar from './components/Navbar';
import Hero from './components/Hero';
import Servicios from './components/Servicios';
import Soluciones from './components/Soluciones';
import CalculadoraIntegral from "./components/CalculadoraIntegral";
import Planes from './components/Planes';
import Testimonios from './components/Testimonios';
import FAQ from './components/FAQ';
import Contacto from './components/Contacto';
import Footer from './components/Footer';
import ServiceList from "./components/ServiceList";


function App() {
  return (
    <Router>
      <NavBar />

      <Routes>

        {/* HOME */}
        <Route 
          path="/" 
          element={
            <>
              <Hero />
              <Servicios />
              <Soluciones />
              <CalculadoraIntegral />
              <Planes />
              <Testimonios />
              <FAQ />
              <Contacto />
            </>
          } 
        />

        {/* SOLO SERVICE LIST */}
        <Route path="/ServiceList" element={<ServiceList />} />
        

      </Routes>

      <Footer />
    </Router>
  );
}

export default App;



