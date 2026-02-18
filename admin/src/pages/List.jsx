import axios from 'axios';
import { useEffect, useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { backend_url, currency } from '../App';
import { assets } from '../assets/assets';

const List = ({ token }) => {
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8;
  const lastIndex = currentPage * itemsPerPage;
  const firstIndex = lastIndex - itemsPerPage;


  const navigate = useNavigate()
  const [list, setList] = useState([]);
  const [search, setSearch] = useState("");

  const fatchList = async () => {
    try {
      const response = await axios.get(
        backend_url + '/api/product/list',
        { headers: { token } }
      );

      if (response.data.success) {
        setList(response.data.products);
      } else {
        toast.error(response.data.message);
      }
    } catch (error) {
      console.log(error);
      toast.error(error.message);
    }
  };

  useEffect(() => {
    fatchList();
  }, []);

  const removeProducts = async (id) => {
    try {
      const response = await axios.post(
        backend_url + '/api/product/remove',
        { id },
        { headers: { token } }
      );

      if (response.data.success) {
        toast.success(response.data.message);
        await fatchList();
      } else {
        toast.error(response.data.message);
      }
    } catch (error) {
      console.log(error);
      toast.error(error.message);
    }
  };

  const filteredList = list.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase()) ||
    item.category.toLowerCase().includes(search.toLowerCase())
  );
  const currentItems = filteredList.slice(firstIndex, lastIndex);
  const totalPages = Math.ceil(filteredList.length / itemsPerPage);


  return (
    <>
      <div className='flex items-center w-full mb-5'>
        <div className='w-1/2'>
          <p className="mb-2">All Product List</p>
          <input
            type="text"
            placeholder="Search by name or category..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="mb-3 flex flex-1 p-2 border rounded w-full md:w-1/3"
          />
        </div>
        <div className='w-1/2'>
          <NavLink className='flex items-center gap-3 border   px-3 py-2 w-1/3 rounded bg-[#ffebf5] border-[#c586A5]' to='/admin/add'>
            <img className='w-5 h-5 ' src={assets.add_icon} alt="" />
            <p className=''>Add Items</p>
          </NavLink>
        </div>

      </div>

      <div className="flex flex-col gap-2">
        <div className="hidden md:grid grid-cols-[1fr_3fr_1fr_1fr_1fr_1fr] items-center py-1 px-2 bg-gray-100 text-sm">
          <b>Image</b>
          <b>Name</b>
          <b>Category</b>
          <b>Price</b>
          <b className="text-center">Action</b>
          <b className='text-center'>Update</b>
        </div>

        {currentItems.map((v) => (
          <div
            key={v._id}
            className="grid grid-cols-[1fr_3fr_1fr] md:grid-cols-[1fr_3fr_1fr_1fr_1fr_1fr] items-center gap-2 bg-gray-100 text-sm"
          >
            <img src={v.image[0]} className="w-12" alt="" />
            <p>{v.name}</p>
            <p>{v.category}</p>
            <p>{currency}{v.price}</p>
            <p
              onClick={() => removeProducts(v._id)}
              className="text-center cursor-pointer text-red-600"
            >
              X
            </p>
            <button className='text-white bg-amber-400 py-2 px-5 rounded cursor-pointer active:scale-110' onClick={() => navigate(`/admin/add/${v._id}`)}>Update</button>
          </div>
        ))}
      </div>
      <div className="flex justify-center items-center gap-4 mt-8">
        <button
          disabled={currentPage === 1}
          onClick={() => setCurrentPage(prev => prev - 1)}
          className="px-4 py-2 border disabled:opacity-50 bg-amber-300"
        >
          Prev
        </button>

        <span className="text-sm">
          Page {currentPage} of {totalPages}
        </span>

        <button
          disabled={currentPage === totalPages}
          onClick={() => setCurrentPage(prev => prev + 1)}
          className="px-4 py-2 border disabled:opacity-50 bg-amber-300"
        >
          Next
        </button>
      </div>
    </>
  );
};

export default List;
