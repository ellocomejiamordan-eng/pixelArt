import React, { useState, useRef } from "react";
import "../estilos/nuevosPixeles.css"

function Pixel (){

    //Colores para los renders
    const [activo, setActivo] = useState(false)
    const [activoPixel, setActivoPixel] = useState(false)
    const [rojo, setRojo] = useState(false)
    const [blanco, setBlanco] = useState(false)
    const [morado, SetMorado] = useState(false)
    const [azul, setAzul] = useState(false)
    const [amarillo, setAmarillo] = useState(false)
    const [negro, setNegro] = useState(false)
    const [verde, setVerde] = useState(false)

    //
    const pruebaRojo = useRef(false)
    const pruebaBlanco =  useRef(false)
    const pruebaAzul = useRef(false)
    const pruebaMorado = useRef(false)
    const pruebaAmarillo = useRef(false)
    const pruebaNegro = useRef(false)
    const pruebaVerde = useRef(false)

    //cada [0] es un pixel
    // 1 = blanco
    // 2 = rojo
    // 3 = morado
    // 4 = azul
    // 5 = amarillo
    // 6 = negro
    // 7 = verde

    // const [pixeles, setPixeles] = [
    //     [1], [1], [1], [1], [1],
    //     [1], [1], [1], [1], [1],
    //     [1], [1], [1], [1], [1],
    //     [1], [1], [1], [1], [1],
    //     [1], [1], [1], [1], [1],
    // ]

    //cuadricula 5x5
    const [pixeles, setPixeles] = useState([
        [1, 1, 1, 1, 1],
        [1, 1, 1, 1, 1],
        [1, 1, 1, 1, 1],
        [1, 1, 1, 1, 1],
        [1, 1, 1, 1, 1],
    ])
    
//ejemplo de lo que esta pasando 

//let animales = ["leon", "perro", "gato", "iguana", "camaleon"]

//const filtadrorAnimales = animales.map((elementos, indice) => console.log(`El animal ${elementos} esta en la posicion ${indice}`))
//console.log(filtadrorAnimales)
    
    const cargaPixeles = ()=> {
        return pixeles.map((filas, indiceFilas) => (
            <div className="pixel" key={indiceFilas}>
                {filas.map((columna, indiceColumna) => (
                    <button 
                    className={manejoPixelClases(indiceFilas, indiceColumna)} 
                    onClick={()=> manejoPixelFuncion(indiceFilas, indiceColumna)} key={indiceColumna}> 
                        
                    </button>
                ))}
            </div>
        ))
    }

//renderizado, para cuando haces click en un pixel
    const manejoPixelFuncion = (fila, columna)=> {
        const pixelesRenovados = pixeles.map(f => [...f])

        if (pruebaRojo.current) {
            pixelesRenovados[fila][columna] = 2
            setPixeles(pixelesRenovados)
            setRojo(!rojo)
            return "rojo"
        } else if (pruebaMorado.current) {
            pixelesRenovados[fila][columna] = 3
            setPixeles(pixelesRenovados)
            SetMorado(!morado)
            return "morado"
        } else if (pruebaAzul.current) {
            pixelesRenovados[fila][columna] = 4
            setPixeles(pixelesRenovados)
            setAzul(!azul)
            return "azul"
        } else if (pruebaAmarillo.current) {
            pixelesRenovados[fila][columna] = 5
            setPixeles(pixelesRenovados)
            setAmarillo(!amarillo)
            return "amarillo"
        } else if (pruebaNegro.current) {
            pixelesRenovados[fila][columna] = 6
            setPixeles(pixelesRenovados)
            setNegro(!negro)
            return "negro"
        } else if (pruebaVerde.current) {
            pixelesRenovados[fila][columna] = 7
            setPixeles(pixelesRenovados)
            setVerde(!verde)
            return "verde"
        } else if (pruebaBlanco.current){
            pixelesRenovados[fila][columna] = 8
            setPixeles(pixelesRenovados)
            setBlanco(!blanco)
            return "blanco"
        } else {
            return "falso"
        }
    }

//Asignación de clases dependiendo del valor del pixel
    const manejoPixelClases = (fila, columna)=> {
        const valorPixel = pixeles[fila][columna]

        if (valorPixel === 2) {
            return "pixRojo";
        } else if (valorPixel === 3) {
            return "pixMorado";
        } else if (valorPixel === 4) {
            return "pixAzul";
        } else if (valorPixel === 5) {
            return "pixAmarillo"
        } else if (valorPixel === 6) {
            return "pixNegro"
        } else if (valorPixel === 7) {
            return "pixVerde"
        } else if (valorPixel === 8){
            return "pixBlanco"
        } else {
            return "fake"
        }
    }

//validaciónnes por colores
    const colorRojo = ()=> {
        if (pruebaAmarillo.current || pruebaNegro.current || pruebaAzul.current || pruebaMorado.current || pruebaVerde.current || pruebaBlanco.current) {
            pruebaVerde.current = false;
            pruebaAmarillo.current = false;
            pruebaNegro.current = false;
            pruebaMorado.current = false;
            pruebaAzul.current = false; 

            pruebaRojo.current = true
        }

        console.log("estoy rojo internamente")
        pruebaRojo.current = true
    }

    const colorAzul = ()=> {
        if (pruebaRojo.current || pruebaNegro.current || pruebaAmarillo.current || pruebaMorado.current || pruebaVerde.current || pruebaBlanco.current) {
            pruebaVerde.current = false;
            pruebaRojo.current = false;
            pruebaNegro.current = false;
            pruebaMorado.current = false;
            pruebaAmarillo.current = false; 

            pruebaAzul.current = true
        }

        pruebaAzul.current = true
        console.log(pruebaAzul.current)
    }

    const colorMorado = ()=> {
        if (pruebaRojo.current || pruebaNegro.current || pruebaAzul.current || pruebaAmarillo.current || pruebaVerde.current || pruebaBlanco.current) {
            pruebaVerde.current = false;
            pruebaRojo.current = false;
            pruebaNegro.current = false;
            pruebaAmarillo.current = false;
            pruebaAzul.current = false; 

            pruebaMorado.current = true
        }

        pruebaMorado.current = true
        console.log(pruebaMorado.current)
    }

    const colorAmarillo = ()=> {
        if (pruebaRojo.current || pruebaNegro.current || pruebaAzul.current || pruebaMorado.current || pruebaVerde.current || pruebaBlanco.current) {
            pruebaVerde.current = false;
            pruebaRojo.current = false;
            pruebaNegro.current = false;
            pruebaMorado.current = false;
            pruebaAzul.current = false; 

            pruebaAmarillo.current = true
        }
        pruebaAmarillo.current = true
    }

    const colorNegro = ()=> {
        if (pruebaRojo.current || pruebaAmarillo.current || pruebaAzul.current || pruebaMorado.current || pruebaVerde.current || pruebaBlanco.current) {
            pruebaVerde.current = false;
            pruebaRojo.current = false;
            pruebaAmarillo.current = false;
            pruebaMorado.current = false;
            pruebaAzul.current = false; 

            pruebaNegro.current = true
        }

        pruebaNegro.current = true
    }

    const colorVerde = ()=> {
        if (pruebaRojo.current || pruebaAmarillo.current || pruebaAzul.current || pruebaMorado.current || pruebaNegro.current || pruebaBlanco.current) {
            pruebaNegro.current = false;
            pruebaRojo.current = false;
            pruebaAmarillo.current = false;
            pruebaMorado.current = false;
            pruebaAzul.current = false; 

            pruebaVerde.current = true;
        }

        pruebaVerde.current = true
    }

    const colorBlanco = ()=> {
         if (pruebaRojo.current || pruebaAmarillo.current || pruebaAzul.current || pruebaMorado.current || pruebaNegro.current || pruebaVerde.current) {
            pruebaNegro.current = false;
            pruebaRojo.current = false;
            pruebaAmarillo.current = false;
            pruebaMorado.current = false;
            pruebaAzul.current = false;
            pruebaVerde.current = false; 

            pruebaBlanco.current = true;
        }

        pruebaBlanco.current = true
    }

    return (
        <div className="contenedor-principal-pix">
            <div className="cajaPix">
                <div className="manejador-cajaPix">          
                    {cargaPixeles()}
                </div>
            </div>

            <div className={"manejo-colour"}>
                <div className="manejo-colores-alingment">
                    <div>
                        <button className="red" onClick={colorRojo}>

                        </button>
                    </div>

                    <div>
                        <button className="blue" onClick={colorAzul}>

                        </button>
                    </div>

                    <div>
                        <button className="purple" onClick={colorMorado}>

                        </button>
                    </div>
                    
                    <div>
                        <button className="yellow" onClick={colorAmarillo}>

                        </button>
                    </div>

                    <div>
                        <button className="black" onClick={colorNegro}>

                        </button>
                    </div>

                    <div>
                        <button className="green" onClick={colorVerde}>

                        </button>
                    </div>

                    <div>
                        <button className="white" onClick={colorBlanco}>

                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Pixel;