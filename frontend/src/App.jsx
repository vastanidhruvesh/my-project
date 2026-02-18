import { Route, Routes } from 'react-router-dom'
import { ToastContainer } from 'react-toastify'
import Footer from './components/Footer'
import Navbar from './components/Navbar'
import SearchBar from './components/SearchBar'
import About from './pages/About'
import Cart from './pages/Cart'
import Collection from './pages/Collection'
import Contect from './pages/Contect'
import Home from './pages/Home'
import Login from './pages/Login'
import Order from './pages/Order'
import PlaceOrder from './pages/PlaceOrder'
import Product from './pages/Product'


const App = () => {
  return (
    <div className='px-4 sm:px-[5vh] md:px-[7vh] lg:px-[9vh]'>
              <ToastContainer />

      <Navbar />
      <SearchBar />
      <Routes>
        <Route path='/' element={<Home/>}  />
        <Route path='/about' element={<About/>}  />
        <Route path='/cart' element={<Cart/>}  />
        <Route path='/collection' element={<Collection/>}  />
        <Route path='/contect' element={<Contect/>}  />
        <Route path='/login' element={<Login/>}  />
        <Route path='/order' element={<Order/>}  />
        <Route path='/place-order' element={<PlaceOrder/>}  />
        <Route path='/product/:productId' element={<Product/>}  />
      </Routes>
      <Footer />
      

    </div>
  )
}

export default App