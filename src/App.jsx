import { useState } from 'react'
import { ListarProductos } from './componentes/ListarProductos'
import { Carrito } from './componentes/Carrito'
import { Productos } from './data/Productos'
import { HomeView } from './Componentes/HomeView'

function App() {

  return (
    <>
      <HomeView/>
      <Productos/>
      {/* <ListarProductos/>
      <Carrito/> */}
    </>
  )
}

export default App
