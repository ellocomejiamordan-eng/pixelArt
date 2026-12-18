import './App.css';
import Cuadricula from './componentes/cuadricula';
import Pixel from './componentes/pixel';
import { useState } from 'react';
import {BrowserRouter, Route, Routes,  Link} from "react-router"

function App() {

  const [mostrar, setMostrar] = useState(false)

  const manejoMostrar = ()=> {
    setMostrar(!mostrar)
  }

  return (
    <div className="App">
      <BrowserRouter>

        <header className="cabecera">
          <h1>PixelArt</h1>

          <nav className='barra-navegacion'>
            <button onClick={manejoMostrar} className='menu'>|||</button>
          </nav>
        </header>
          <nav>
            <ul className={mostrar ? "mostrar" : "padre-lista-menu"}>
                <Link to="pixeles5x5">
                  <li>
                    5 x 5
                  </li>
                </Link>

                <Link to="pixeles16x16">
                  <li>
                    16 x 16
                  </li>
                </Link>
            </ul>
          </nav>
        <Routes>

          <Route path='pixeles16x16' element={<Cuadricula />}/>
          <Route path='pixeles5x5' element={<Pixel/>}/>
          <Route path='/' element= {
            <div className="contenedor-principal">
              <Pixel/>
            </div>
          }
          />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;