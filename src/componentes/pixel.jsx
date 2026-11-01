import React, { useState, useRef } from "react";
import "../estilos/pixel.css"
import clsx from "clsx";

function Pixel (){

    const [pixel, setPixel] = useState(true)
    const [activo, setActivo] = useState(false)
    const [rojo, setRojo] = useState(false)
    const [morado, SetMorado] = useState(false)
    const [azul, setAzul] = useState(false)

    const pruebaRojo = useRef(false)
    const pruebaAzul = useRef(false)
    const pruebaMorado = useRef(false)

    //cada [0] es un pixel
    // 1 = blanco
    // 2 = rojo
    // 3 = morado
    // 4 = azul

    // const [pixeles, setPixeles] = [
    //     [1], [1], [1], [1], [1],
    //     [1], [1], [1], [1], [1],
    //     [1], [1], [1], [1], [1],
    //     [1], [1], [1], [1], [1],
    //     [1], [1], [1], [1], [1],
    // ]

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
                        {columna}
                    </button>
                ))}
            </div>
        ))
    }

    const manejadorActivo = ()=> {
        setActivo(!activo)
    }

//renderizado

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
        } else {
            return "falso"
        }
    }

//manejo del color del pixel
    // const evaluador = (fila, columna)=> {
    //     pixeles[fila][columna] 
    // }

    const manejoPixelClases = (fila, columna)=> {
        const valorPixel = pixeles[fila][columna]

        if (valorPixel === 2) {
            return "PixelRojo";
        } else if (valorPixel === 3) {
            return "PixelMorado";
        } else if (valorPixel === 4) {
            return "PixelAzul";
        } else {
            return "falso"
        }
    }

//validación por colores

    const colorRojo = ()=> {
        console.log("estoy rojo internamente")
        pruebaRojo.current = true
    }

    const colorAzul = ()=> {
        if (pruebaMorado.current) {
            pruebaMorado.current = false
            pruebaAzul.current = true
        }

        if (pruebaRojo.current) {
            pruebaRojo.current = false
            pruebaAzul.current = true
        }

        pruebaAzul.current = true
        console.log(pruebaAzul.current)
    }

    const colorMorado = ()=> {
        if (pruebaRojo.current) {
            pruebaRojo.current = false
            pruebaMorado.current = true
        }

        pruebaMorado.current = true
        console.log(pruebaMorado.current)
    }

    return (
        <div className="contenedor-principal">
            <div className="cajaPixel">
                {activo ? cargaPixeles() : null}
            </div>

            <div className="manejo-colores">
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
                    <button className="prueba" onClick={manejadorActivo}>
                        Iniciar
                    </button>
                </div>
            </div>
        </div>
    )
}

export default Pixel;