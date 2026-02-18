import { useContext, useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { assets } from '../assets/assets'
import { ShopContextPrivider } from '../context/ShopContext'

const SearchBar = () => {
    const { search, setSearch, showsearch, setShowsearch } = useContext(ShopContextPrivider)
    const [visible, setvisible] = useState(false);
    const location = useLocation()
    useEffect(() => {
        if (location.pathname.includes('collection')) {
            setvisible(true)
        }
        else {
            setvisible(false)
        }

    }, [location])
    return showsearch && visible ? (
        <div className='border-t border-b bg-gray-100 text-center'>
            <div className='inline-flex items-center justify-center border border-gray-200 px-5 py-2 my-5 mx-3 rounded-full w-3/4 sm:w-1/2 '>
                <input type="text" value={search} onChange={(e) => setSearch(e.target.value)} className='flex-1 outline-none bg-inherit text-sm' placeholder='Search' name="" id="" />
                <img src={assets.search_icon} className='w-4' alt="" />

            </div>

            <img onClick={() => setShowsearch(false)} src={assets.cross_icon} className='inline w-3 cursor-pointer' alt="" />



        </div>
    )
        :
        null
}

export default SearchBar