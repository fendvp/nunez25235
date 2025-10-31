import { useState } from "react"

export const Carrito = () => {
    const agregarProducto = (event) =>{
        const product = event.target
        console.log(product)
    }
    const carrito = [];
    // const [first, setfirst] = useState(second)

return (
<>
  <h1>Carrito</h1>
  <button onClick={agregarProducto}>+</button>
</>
)
}

// Buscar api de productos.