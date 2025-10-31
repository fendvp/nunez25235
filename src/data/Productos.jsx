import { useEffect, useState } from "react"

export const Productos = () => {
  const [productos, setProductos] = useState([])
  useEffect(()=>{
    fetch("https://dummyjson.com/products")
      .then((res) => res.json())
      .then((data)=>{
        setProductos(data.products)
      })
      .catch((error) => console.log("Error al cargar productos", error));
  }, [])

  return (
  <>
    {/* <div>Productos</div>
    {productos.map((producto)=>(
        <div key={producto.id}>
            <h3>{producto.title}</h3>
        </div>
    ))} */}
  </>
)}
