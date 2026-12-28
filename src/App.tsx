import {Router, Routes, Route} from 'react-router'
import './App.css'

import { Dash } from './pages/dashboard'

import { Depo } from './pages/deposit'

import { With } from './pages/withdraw'
function App() {
  

  return (
    <Router>
      <Routes>
        <Route path='' element= <Dash/> />
      </Routes>
    </Router>
  )
}

export default App
