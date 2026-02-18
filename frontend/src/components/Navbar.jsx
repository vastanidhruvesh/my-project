import { useContext, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { assets } from '../assets/assets'
import { ShopContextPrivider } from '../context/ShopContext'
const Navbar = () => {
    const [visible, setVisible] = useState(false)
    const { setShowsearch, getCount, navigate, setToken, token, setCartItems } = useContext(ShopContextPrivider)
    const logout = () => {
        navigate('/login')
        localStorage.removeItem("token")
        setToken('')
        setCartItems({})
    }
    return (
        <div className='flex justify-between items-center py-5 font-medium'>
            <Link to='/'>
                <img src={assets.logo} className='w-36' alt="" /></Link>
            <ul className='hidden sm:flex gap-5 text-sm text-gray-700'>
                <NavLink to='/' className='flex flex-col items-center gap-1'>
                    <p className='uppercase'>Home</p>
                    <hr className='w-2/4 border-none h-[1.5px] bg-gray-700 hidden' />
                </NavLink>
                <NavLink to='/collection' className='flex flex-col items-center gap-1'>
                    <p className='uppercase'>collection</p>
                    <hr className='w-2/4 border-none h-[1.5px] bg-gray-700 hidden' />
                </NavLink>
                <NavLink to='/about' className='flex flex-col items-center gap-1'>
                    <p className='uppercase'>about</p>
                    <hr className='w-2/4 border-none h-[1.5px] bg-gray-700 hidden' />
                </NavLink>
                <NavLink to='/contect' className='flex flex-col items-center gap-1'>
                    <p className='uppercase'>contect</p>
                    <hr className='w-2/4 border-none h-[1.5px] bg-gray-700 hidden' />
                </NavLink>
            </ul>
            <div className='flex item-center gap-6'>
                <img src={assets.search_icon} onClick={() => setShowsearch(true)} className='cursor-pointer w-5' alt="" />
                <div className='group relative'>

                    <img onClick={() => token ? null : navigate('/login')} src={assets.profile_icon} className='w-5 cursor-pointer min-w-5' alt="" />

                    {
                        token && <div className='group-hover:block hidden absolute right-0 pt-4 dropdown-menu'>
                            <div className='flex flex-col gap-2 w-36 py-3 px-5 bg-slate-100 text-gray-500'>
                                <p className='cuursor-pointer hover:text-black cursor-pointer'>My Profile</p>
                                <p onClick={()=>navigate('/order')} className='cuursor-pointer hover:text-black cursor-pointer'>Order</p>
                                <p onClick={logout} className='cuursor-pointer hover:text-black cursor-pointer'>Logout</p>

                            </div>

                        </div>  
                    }


                </div>
                <Link to='/cart' className='relative' >
                    <img src={assets.cart_icon} className='w-5 min-w-5' alt="" />
                    <p className='absolute -right-1.25 -bottom-1.25  w-4 bg-black text-center text-white rounded-full aspect-square leading-4 text-[8px]'>{getCount()}</p>

                </Link>
                <img onClick={() => setVisible(true)} src={assets.menu_icon} className='sm:hidden w-5 cursor-pointer ' alt="" />

            </div>
            <div className={`absolute top-0 right-0 bottom-0 overflow-hidden bg-white transition-all ${visible ? 'w-full' : 'w-0'}`}>
                <div className='flex flex-col text-gray-600'>
                    <div className='flex items-center gap-3 cursor-pointer' onClick={() => setVisible(false)}>
                        <img src={assets.dropdown_icon} className='h-4 rotate-180' alt="" />
                        <p>Back</p>

                    </div>
                    <NavLink onClick={() => setVisible(false)} className='uppercase py-2 pl-3 border' to='/'>Home</NavLink>
                    <NavLink onClick={() => setVisible(false)} className='uppercase py-2 pl-3 border' to='/collection'>Collection</NavLink>
                    <NavLink onClick={() => setVisible(false)} className='uppercase py-2 pl-3 border' to='/about'>about</NavLink>
                    <NavLink onClick={() => setVisible(false)} className='uppercase py-2 pl-3 border' to='/contect'>contect</NavLink>

                </div>

            </div>

        </div>
    )
}

export default Navbar