import { Route, Routes } from 'react-router-dom'
import './App.css'
import one from './assets/one.png'
import Home from './pages/Home'
import DetailProduct from './pages/DetailProduct'

function App() {

  return (
    <>
      <div>
        <div className="he1">
          <header className='container'>
            <h1>CLICON</h1>
            <input className='inp' placeholder='Search for anything...' type="text" />
            <img src={one} alt="" />
          </header>
        </div>

        <div className="he2">
          <ul className='container'>
            <li><a href="">Home</a></li>
            <li><a href="">Shop</a></li>
            <li><a href="">Shop Grid</a></li>
            <li><a href="">Electronics Devices</a></li>
          </ul>
        </div>

        <div className="one container">
          <input className='inp' placeholder='Search for anything...' type="text" />
          <div className="two">
            <h2>Sort by:</h2>
            <select>
              <option value="">Most Popular</option>
            </select>
          </div>
        </div>

        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='detail/:id' element={<DetailProduct />} />
        </Routes>




      </div>
    </>
  )
}

export default App
