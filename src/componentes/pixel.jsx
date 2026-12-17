import React, { useState, useRef } from "react";
import "../estilos/pixel.css"
import Cuadricula from "./cuadricula";

function Pixel (){

    //Colores para los renders
    const [activo, setActivo] = useState(false)
    const [activoPixel, setActivoPixel] = useState(false)
    const [rojo, setRojo] = useState(false)
    const [morado, SetMorado] = useState(false)
    const [azul, setAzul] = useState(false)
    const [amarillo, setAmarillo] = useState(false)
    const [negro, setNegro] = useState(false)
    const [verde, setVerde] = useState(false)

    //
    const pruebaRojo = useRef(false)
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

    //cuadricula 16x16
    const [cuadricula, setCuadricula] = useState([
        [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
        [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
        [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
        [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
        [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
        [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
        [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
        [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
        [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
        [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
        [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
        [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
        [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
        [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
        [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
        [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
    ])
    
    const cargaCuadricula = ()=> {
        return cuadricula.map((pixelCuadricula, indicePixelCuadricula) => (
            <div className="pixel" key={indicePixelCuadricula}>
                {pixelCuadricula.map((valorColumnaCuadricula, indiceColumnaCuadricula)=> (
                    <button 
                    className={manejoPixelClases(indicePixelCuadricula, indiceColumnaCuadricula)} 
                    onClick={()=> manejoPixelFuncion(indicePixelCuadricula, indiceColumnaCuadricula)} key={valorColumnaCuadricula}> 
                        {valorColumnaCuadricula}
                    </button>
                ))}
            </div>
        ))
    }
    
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
                        {columna}
                    </button>
                ))}
            </div>
        ))
    }

 //mostrar la cuadricula en pantalla
    const manejadorActivo = ()=> {
        setActivo(!activo)
        setActivoPixel(false)
    }

    const manejadorActivoPixel = ()=> {
        setActivoPixel(!activoPixel)
        setActivo(false)
    }

//renderizado, para cuando haces click en un pixel
    const manejoPixelFuncion = (fila, columna)=> {
        const pixelesRenovados = pixeles.map(f => [...f])

        if (pruebaRojo.current) {
            pixelesRenovados[fila][columna] = 2
            setPixeles(pixelesRenovados)
            setRojo(!rojo)
            return "PixelRojo"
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
        } else {
            return "falso"
        }
    }

//Asignación de clases dependiendo del valor del pixel
    const manejoPixelClases = (fila, columna)=> {
        const valorPixel = pixeles[fila][columna]

        if (valorPixel === 2) {
            return "PixelRojo";
        } else if (valorPixel === 3) {
            return "PixelMorado";
        } else if (valorPixel === 4) {
            return "PixelAzul";
        } else if (valorPixel === 5) {
            return "PixelAmarillo"
        } else if (valorPixel === 6) {
            return "PixelNegro"
        } else if (valorPixel === 7) {
            return "PixelVerde"
        } else {
            return "falso"
        }
    }

//validaciónnes por colores
    const colorRojo = ()=> {
        if (pruebaAmarillo.current || pruebaNegro.current || pruebaAzul.current || pruebaMorado.current || pruebaVerde.current) {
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
        if (pruebaRojo.current || pruebaNegro.current || pruebaAmarillo.current || pruebaMorado.current || pruebaVerde.current) {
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
        if (pruebaRojo.current || pruebaNegro.current || pruebaAzul.current || pruebaAmarillo.current || pruebaVerde.current) {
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
        if (pruebaRojo.current || pruebaNegro.current || pruebaAzul.current || pruebaMorado.current || pruebaVerde.current) {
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
        if (pruebaRojo.current || pruebaAmarillo.current || pruebaAzul.current || pruebaMorado.current || pruebaVerde.current) {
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
        if (pruebaRojo.current || pruebaAmarillo.current || pruebaAzul.current || pruebaMorado.current || pruebaNegro.current) {
            pruebaNegro.current = false;
            pruebaRojo.current = false;
            pruebaAmarillo.current = false;
            pruebaMorado.current = false;
            pruebaAzul.current = false; 

            pruebaVerde.current = true
        }

        pruebaVerde.current = true
    }

    return (
        <div className="contenedor-principal-pixeles">
            <div className="cajaPixel">
                <div className="manejador-cajaPixel">
                    
                    {activo ? <Cuadricula /> : null}
                    {activoPixel ? cargaPixeles() : null}
                </div>
            </div>

            <div className={activo ? "disable" : "manejo-colores"}>
                <div className="manejo-colores-alineamiento">
                    <div>
                        <button className="rojo" onClick={colorRojo}>

                        </button>
                    </div>

                    <div>
                        <button className="azul" onClick={colorAzul}>

                        </button>
                    </div>

                    <div>
                        <button className="morado" onClick={colorMorado}>

                        </button>
                    </div>
                    
                    <div>
                        <button className="amarillo" onClick={colorAmarillo}>

                        </button>
                    </div>

                    <div>
                        <button className="negro" onClick={colorNegro}>

                        </button>
                    </div>

                    <div>
                        <button className="verde" onClick={colorVerde}>

                        </button>
                    </div>
                </div>
                <div>
                    <div className="caja-desbordamiento">
                        <button className="inicio-cuadricula" onClick={manejadorActivoPixel}>
                            5x5
                        </button>
                        <button className="inicio-cuadricula" onClick={manejadorActivo}>
                            16x16
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Pixel;