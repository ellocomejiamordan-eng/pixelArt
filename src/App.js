import './App.css';
import Pixel from './componentes/pixel';

function App() {
  return (
    <div className="App">
      <header className="cabecera">
        <h1>PixelArt</h1>
      </header>

      <div className="contenedor-principal">
        <Pixel/>
      </div>
    </div>
  );
}

export default App;