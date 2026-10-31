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
    let pixeles = [
        [1], [1], [1], [1], [1],
        [1], [1], [1], [1], [1],
        [1], [1], [1], [1], [1],
        [1], [1], [1], [1], [1],
        [1], [1], [1], [1], [1],
    ]
    //ejemplo de lo que esta pasando 

    //let animales = ["leon", "perro", "gato", "iguana", "camaleon"]

    //const filtadrorAnimales = animales.map((elementos, indice) => console.log(`El animal ${elementos} esta en la posicion ${indice}`))
    //console.log(filtadrorAnimales)

    const cargaPixeles = ()=> {
        return pixeles.map((filas, indiceFilas) => (
            <div className="pixel" key={indiceFilas}>
                {filas.map((columna, indiceColumna) => (
                    <button className={manejoPixelClases()} onClick={manejoPixelFuncion} key={indiceColumna}> 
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

    const manejoPixelFuncion = ()=> {
        if (pruebaRojo.current) {
            setRojo(!rojo)
            return "rojo"
        } else if (pruebaMorado.current) {
            SetMorado(!morado)
            return "morado"
        } else if (pruebaAzul.current) {
            setAzul(!azul)
            return "azul"
        } else {
            return "falso"
        }
    }

//manejo del color del pixel

    const manejoPixelClases = ()=> {
        if (pruebaRojo.current) {
            return "PixelRojo"
        } else if (pruebaMorado.current){
            return "PixelMorado"
        } else if (pruebaAzul.current) {
            return "PixelAzul"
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