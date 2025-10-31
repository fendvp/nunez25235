import { useEffect, useState } from "react";

export const ProductoEjemplo = () => {
  const [product, setProduct] = useState(null); // Estado para guardar el producto
  const [loading, setLoading] = useState(true); // Estado para el "cargando"
  const [error, setError] = useState(null);     // Estado para manejar errores
 
  useEffect(() => {
    fetch("https://dummyjson.com/products/1")
      .then(res => {
        if (!res.ok) throw new Error("Error al obtener el producto");
        return res.json();
      })
      .then(data => {
        setProduct(data);
        setLoading(false);
        console.log(data)
      })
      .catch(err => {
        setError(err.message);
        setLoading(false);
      });
  }, []); // [] → se ejecuta solo una vez al montar el componente

  if (loading) return <p>Cargando...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <>
        <h4>{product.title}</h4>
        <img src={product.images} alt="" width="200px" />
    </>
)}


