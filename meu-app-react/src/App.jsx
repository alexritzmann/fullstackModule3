
import { Route, Routes } from 'react-router-dom'

import EnvioForm from './pages/Envios/EnviosForm/EnvioForm'
import EnvioList from './pages/Envios/EnviosList/EnvioList'

import './App.css'

function App() {
  
  return (
    <>
    <Routes>
      <Route path="/" element={<EnvioForm />} />
      <Route path="/envios" element={<EnvioList />} />
    </Routes>
     
    </>
  )
}

export default App
