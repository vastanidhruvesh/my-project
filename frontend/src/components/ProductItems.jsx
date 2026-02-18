import { useContext } from 'react'
import { Link } from 'react-router-dom'
import { ShopContextPrivider } from '../context/ShopContext'

const ProductItems = ({ id, image, name, price }) => {
  const { currency } = useContext(ShopContextPrivider)

  return (
    <Link
      to={`/product/${id}`}
      className="group block rounded-lg overflow-hidden border hover:shadow-lg transition bg-white"
    >
     
      <div className="w-full h-64 bg-gray-100 overflow-hidden">
        <img
          src={image[0]}
          alt={name}
          className="w-full h-full object-cover group-hover:scale-110 transition duration-300"
        />
      </div>

      
      <div className="p-3 text-center">
        <p className="text-sm text-gray-700 truncate">{name}</p>
        <p className="mt-1 text-sm font-semibold text-gray-900">
          {currency} {price}
        </p>
      </div>
    </Link>
  )
}

export default ProductItems
