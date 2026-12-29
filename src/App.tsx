import {Routes, Route, BrowserRouter, Link} from 'react-router'
import './App.css'

import { Home } from './pages/home'

import { Dash } from './pages/dashboard'

import { Depo } from './pages/deposit'

import { With } from './pages/withdraw'

import { Foot } from './components/footer'

function App() {
  

  return (
      <BrowserRouter>
        <nav id='nav_bar'>
          <Link to='/'>Home</Link>
          <Link to='/dash'>Dashboard</Link>
          <Link to='/depo'>Deposit</Link>
          <Link to='/with'>Withdrawal</Link>
        </nav>
        <Routes>
          <Route path='/' element={<Home/>}/>
          <Route path='/dash' element= {<Dash/> }/>
          <Route path='/depo' element= {<Depo/> }/>
          <Route path='/with' element= {<With/> }/>
        </Routes>

        <Foot />
      </BrowserRouter>
    
  
      
    
  )
}

export default App
