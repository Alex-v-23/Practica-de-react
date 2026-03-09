import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

//Importamos el componente que creamos en Boton.jsx
import Boton from './components/Boton';
function App() {

  return <> 
  <h1>Hola esta es mi primera pagina de React</h1>

  <p>Vamos a crear un primer componente</p>
  <Boton texto={"Haz clic Aquì"} onClick={() => alert("!hola mundo!")}/>
  <Boton texto={"Segundo Boton"} onClick={() => alert("!hola Promo 26!")}/>
  </>;
  
}

export default App
