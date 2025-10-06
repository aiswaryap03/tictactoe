
import { Route, Routes } from 'react-router-dom'
import './App.css'
import Tictacpage from './components/tictacpage'


function App() {


  return (
    <>
      <Routes>
       <Route path='' element={<Tictacpage/>}/>
      </Routes>
    </>
  )
}

export default App
