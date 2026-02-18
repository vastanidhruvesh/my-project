import axios from "axios";
import { useContext, useEffect, useState } from "react";
import { toast } from "react-toastify";
import { ShopContextPrivider } from "../context/ShopContext";

const Login = () => {
  const { token, setToken, backendUrl, navigate } = useContext(ShopContextPrivider)
  const [currentstate, setCurrentstate] = useState('Login');
  const [name, setName] = useState('')
  const [password, setPassword] = useState('')
  const [email, setEmail] = useState('')

  const submitHandler = async (e) => {
    e.preventDefault()
    try {
      if (currentstate === 'Sign Up') {
        const response = await axios.post(backendUrl + '/api/user/register', { name, email, password })
        if (response.data.success) {
          setToken(response.data.token)
          localStorage.setItem("token", response.data.token)
          setName('')
          setEmail('')
          setPassword('')
        }
        else {
          toast.error(response.data.message)

        }

      }
      else {
        const response = await axios.post(backendUrl + '/api/user/login', { email, password })
        if (response.data.success) {
          setToken(response.data.token)
          localStorage.setItem("token", response.data.token)
          setPassword('')
          setEmail('')
        }
        else {
          toast.error(response.data.message)
        }
      }
    } catch (error) {
      console.log(error);
      toast.error(error)

    }
  }
  useEffect(() => {
    if (token) {
      navigate('/')
    }
  }, [token])

  return (
    <form onSubmit={submitHandler} className="flex flex-col items-center w-[90%] sm:max-w-96 m-auto mt-14 gap-4 text-gray-500">
      <div className="inline-flex items-center gap-2 mb-2 mt-10">
        <p className="prata-regular text-2xl">{currentstate}</p>
        <hr className="h-[1.5px] w-8 bg-gray-200 " />
      </div>
      {currentstate == 'Sign Up' ? <input type="text" onChange={(e) => setName(e.target.value)} value={name} className="w-full px-3 py-2 border border-gray-500" placeholder="Name" name="" id="" required /> : ' '}
      <input type="email" onChange={(e) => setEmail(e.target.value)} value={email} className="w-full px-3 py-2 border border-gray-500" placeholder="Email" name="" id="" required />
      <input type="password" onChange={(e) => setPassword(e.target.value)} value={password} className="w-full px-3 py-2 border border-gray-500" placeholder="Password" name="" id="" required />
      <div className="w-full flex justify-between text-sm -mt-2">
        <p className="cursor-pointer">Forget Your Password?</p>
        {
          currentstate == 'Login' ? <p onClick={() => setCurrentstate("Sign Up")} className="cursor-pointer">Create Account</p> : <p onClick={() => setCurrentstate("Login")} className="cursor-pointer">Login Account</p>
        }


      </div>
      <button className="bg-black text-white font-light px-6 py-3 mt-4 cursor-pointer">{currentstate == 'Login' ? 'Sign In' : 'Sign Up'}</button>
    </form>
  );
};

export default Login;
