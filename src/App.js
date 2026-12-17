import './App.css';
import Pixel from './componentes/pixel';
import {BrowserRouter, Route, Routes} from "react-router"

function App() {
  return (
    <div className="App">
      <BrowserRouter>

        <header className="cabecera">
          <h1>PixelArt</h1>
        </header>
        <Routes>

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