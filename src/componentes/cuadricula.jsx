import { useState, useRef } from "react";
import "../estilos/pixel.css"
import React from "react";
import { Link } from "react-router";

function Cuadricula(){

    const [activo, setActivo] = useState(false)
    const [activoPixel, setActivoPixel] = useState(false)
    const [colorRojo, setColorRojo] = useState(false) 
    const [colorBlanco, setBlanco] = useState(false)
    const [colorMorado, setColorMorado] = useState(false)
    const [colorAmarillo, setAmarillo] = useState(false)
    const [colorNegro, setNegro] = useState(false)
    const [colorVerde, setVerde] = useState(false)
    const [colorAzul, setAzul] = useState(false)

    const rojo = useRef(false)
    const blanco = useRef(false)
    const morado = useRef(false)
    const azul = useRef(false)
    const amarillo = useRef(false)
    const negro = useRef(false)
    const verde = useRef(false)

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

    //mostrar la cuadricula en pantalla
    const manejadorActivo = ()=> {
        setActivo(!activo)
        setActivoPixel(false)
    }

    const manejadorActivoPixel = ()=> {
        setActivoPixel(!activoPixel)
        setActivo(false)
    }

//Se encarga de renderizar los elementos
    const mostrarCuadricula = ()=> {
       return cuadricula.map((elementoFila, indiceFila) => {
            return (
                <div className="quita-espacio" key={indiceFila}>
                    {elementoFila.map((elementoColumna, indiceColumna)=> {
                        return (
                            <button 
                             className= {manejoClase(indiceFila, indiceColumna)}
                             onClick={()=> manejoPixel(indiceFila, indiceColumna)} key={indiceColumna}>
                                
                            </button>
                        )
                    })}
                </div>
                )
        })
    }

    //Renderizado al hacer click en un pixel dependiendo del valor del useRef
    const manejoPixel = (fila, columna)=> {
        const valorPixel = cuadricula.map(elemento => [...elemento])

        if (rojo.current) {
            valorPixel[fila][columna] = 2
            console.log("Estoy rojito")
            setCuadricula(valorPixel)
            setColorRojo(!rojo)
        } else if (morado.current) {
            valorPixel[fila][columna] = 3
            setCuadricula(valorPixel)
            setColorMorado(!morado)
        } else if (azul.current) {
            valorPixel[fila][columna] = 4
            setCuadricula(valorPixel)
            setAzul(!azul)
        } else if (amarillo.current) {
            valorPixel[fila][columna] = 5
            setCuadricula(valorPixel)
            setAmarillo(!amarillo)
        } else if (negro.current) {
            valorPixel[fila][columna] = 6
            setCuadricula(valorPixel)
            setNegro(!negro)
        } else if (verde.current) {
            valorPixel[fila][columna] = 7
            setCuadricula(valorPixel)
            setVerde(!verde)
        } else if (blanco.current) {
            valorPixel[fila][columna] = 8
            setCuadricula(valorPixel)
            setBlanco(!blanco)
        }
    }

    //Manejo de las clases dependiendo del valor del useState
    const manejoClase = (fila, columna)=> {
        const valor = cuadricula[fila][columna]

        if (valor === 2) {
            return "PixelRojo";
        } else if (valor === 3) {
            return "PixelMorado";
        } else if (valor === 4) {
            return "PixelAzul";
        } else if (valor === 5) {
            return "PixelAmarillo"
        } else if (valor === 6) {
            return "PixelNegro"
        } else if (valor === 7) {
            return "PixelVerde"
        } else if (valor === 8){
            return "PixelBlanco"
        } else { 
            return "falso"
        }
            
    }

    //manejo de los colores mediante uso de Ref

    const manejoRojo = ()=> {
        if (verde.current || morado.current || azul.current || negro.current || amarillo.current ||  blanco.current) {
            verde.current = false
            morado.current = false
            azul.current = false 
            negro.current = false
            amarillo.current = false
            blanco.current = false

            rojo.current = true
        }

        return rojo.current = true
    }

    const manejoMorado = ()=> {
        if (verde.current || rojo.current || azul.current || negro.current || amarillo.current ||  blanco.current) {
            verde.current = false
            rojo.current = false
            azul.current = false 
            negro.current = false
            amarillo.current = false
            blanco.current = false

            morado.current = true
        }
        return morado.current = true
    }

    const manejoAzul = ()=> {
        if (verde.current || morado.current || rojo.current || negro.current || amarillo.current || blanco.current) {
            verde.current = false
            morado.current = false
            rojo.current = false 
            negro.current = false
            amarillo.current = false
            blanco.current = false

            azul.current = true
        }
        
        return azul.current = true
    }

    const manejoAmarillo = ()=> {
        if (verde.current || morado.current || azul.current || negro.current || rojo.current || blanco.current) {
            verde.current = false
            morado.current = false
            azul.current = false 
            negro.current = false
            rojo.current = false
            blanco.current = false

            amarillo.current = true
        }

        return amarillo.current = true
    }

    const manejoNegro = ()=> {
        if (verde.current || morado.current || azul.current || rojo.current || amarillo.current ||   blanco.current) {
            verde.current = false
            morado.current = false
            azul.current = false 
            rojo.current = false
            amarillo.current = false
            blanco.current = false

            negro.current = true
        }

        return negro.current = true
    }

    const manejoVerde = ()=> {
        if (rojo.current || morado.current || azul.current || negro.current || amarillo.current || blanco.current) {
            rojo.current = false
            morado.current = false
            azul.current = false 
            negro.current = false
            amarillo.current = false
            blanco.current = false

            verde.current = true
        }

        return verde.current = true 
    }

    const manejoBlanco = ()=> {
        if (rojo.current || morado.current || azul.current || negro.current || amarillo.current || verde.current) {
            rojo.current = false
            morado.current = false
            azul.current = false 
            negro.current = false
            amarillo.current = false
            verde.current = false

            blanco.current = true
        }

        return blanco.current = true 
    }

    return(
        <div className="reconocer">
            <div className="cajaPixel">
                <div className="manejador-cajaPixel">
                    {mostrarCuadricula()}           
                </div>
            </div>

            <div className="manejo-colores">
                <div className="manejo-colores-alineamiento">
                    <div>
                        <button className="rojo" onClick={manejoRojo}>

                        </button>
                    </div>

                    <div>
                        <button className="azul" onClick={manejoAzul}>

                        </button>
                    </div>

                    <div>
                        <button className="morado" onClick={manejoMorado}>

                        </button>
                    </div>
                    
                    <div>
                        <button className="amarillo" onClick={manejoAmarillo}>

                        </button>
                    </div>

                    <div>
                        <button className="negro" onClick={manejoNegro}>

                        </button>
                    </div>

                    <div>
                        <button className="verde" onClick={manejoVerde}>

                        </button>
                    </div>
                    <div>
                        <button className="blanco" onClick={manejoBlanco}>

                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Cuadricula;