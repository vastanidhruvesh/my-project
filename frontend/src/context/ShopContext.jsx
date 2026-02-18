import axios from 'axios';
import { createContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
export const ShopContextPrivider = createContext();
const ShopContext = (props) => {
  const currency = "$";
  const delivery_fee = 10;
  const backendUrl = import.meta.env.VITE_BACKEND_URL 
  const [token, setToken] = useState('')
  const [search, setSearch] = useState("")
  const [showsearch, setShowsearch] = useState(false);
  const [cartItems, setCartItems] = useState({});
  const [products, setProducts] = useState([])
  const navigate = useNavigate();

  const addCart = async (itemsId, size) => {
    if (!size) {
      toast.error("please select size");
      return;
    }
    let cartData = structuredClone(cartItems);
    if (cartData[itemsId]) {
      if (cartData[itemsId][size]) {
        cartData[itemsId][size] += 1;
      } else {
        cartData[itemsId][size] = 1;
      }
    } else {
      cartData[itemsId] = {};
      cartData[itemsId][size] = 1;
    }
    setCartItems(cartData);

    if (token) {
      try {
        await axios.post(backendUrl + '/api/cart/add', { itemsId, size }, { headers: { token } })
      } catch (error) {
        console.log(error);
        toast.error(error.message)

      }

    }
  };

  const getCount = () => {
    let totalCount = 0;
    for (const items in cartItems) {
      for (const item in cartItems[items]) {
        try {
          if (cartItems[items][item] > 0) {
            totalCount += cartItems[items][item];
          }
        } catch (err) { }
      }
    }
    return totalCount;
  };

  const updateQuentity = async (itemsId, size, quantity) => {
    let cartData = structuredClone(cartItems);
    cartData[itemsId][size] = quantity;
    setCartItems(cartData);

    if (token) {
      try {
        await axios.post(backendUrl + '/api/cart/update', { itemsId, size, quantity }, { headers: { token } })
      } catch (error) {
        console.log(error);
        toast.error(error.message)
      }
    }
  };

  const getUserCart = async (token) => {
    try {
      const response = await axios.post(backendUrl + '/api/cart/get',{}, { headers: { token } })

      if (response.data.success) {
        setCartItems(response.data.cartData)
      }
    } catch (error) {
      console.log(error);
      toast.error(error.message)

    }
  }
  const getCartAmount = () => {
    let totalAmount = 0;  
    for (const items in cartItems) {
      const productCopy = products.find((v) => v._id == items);
      for (const item in cartItems[items]) {
        try {
          if (cartItems[items][item] > 0) {
            totalAmount += productCopy.price * cartItems[items][item];
          }
        } catch (error) {
          console.log(error);

        }
      }
    }
    return totalAmount;
  };

  const addProductData = async () => {
    try {
      const response = await axios.get(backendUrl + '/api/product/list')
      if (response.data.success) {
        setProducts(response.data.products)
      }
      else {
        toast.error(response.data.message)
      }


    } catch (error) {
      console.log(error);
      toast.error(error.message)
    }

  }
  useEffect(() => {
    addProductData()
  }, [])

  useEffect(() => {
    if (!token && localStorage.getItem('token')) {
      setToken(localStorage.getItem('token'))
      getUserCart(localStorage.getItem('token'))
    }
  }, [])
  const value = {
    products,
    currency,
    delivery_fee, 
    search,
    setSearch,
    showsearch,
    setShowsearch,
    cartItems,
    setCartItems,
    addCart,
    getCount,
    updateQuentity,
    getCartAmount,
    navigate,
    backendUrl,
    token, setToken
  };
  return (
    <ShopContextPrivider.Provider value={value}>
      {props.children}
    </ShopContextPrivider.Provider>
  );
};

export default ShopContext;
