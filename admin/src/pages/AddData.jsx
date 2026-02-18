import axios from 'axios'
import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { toast } from 'react-toastify'
import { backend_url } from '../App'
import { assets } from '../assets/assets'
const AddData = ({ token }) => {
    const { id } = useParams()
    const isEdit = Boolean(id);
    const [image1, setImage1] = useState(false)
    const [image2, setImage2] = useState(false)
    const [image3, setImage3] = useState(false)
    const [image4, setImage4] = useState(false)
    const [name, setName] = useState('')
    const [description, setDescription] = useState('')
    const [price, setPrice] = useState('')
    const [category, setCategory] = useState('Men')
    const [subCategory, setSubCategory] = useState('Topwear')
    const [bestseller, setBestseller] = useState(false)
    const [size, setSize] = useState([])
    const [previewImages, setPreviewImages] = useState([]);
    useEffect(() => {
        if (isEdit) {
            fetchProduct();
        }
    }, [id]);

    const fetchProduct = async () => {
        try {
            const res = await axios.post(
                backend_url + `/api/product/single`, { id },
                { headers: { token } }
            );

            if (res.data.success) {
                const p = res.data.product;

                setName(p.name);
                setDescription(p.description);
                setPrice(p.price);
                setCategory(p.category);
                setSubCategory(p.subCategory);
                setBestseller(p.bestseller);
                setSize(p.size);
                setPreviewImages(p.image);

            }
        } catch (error) {
            console.log(error);
        }
    };
    const onSubmitHandler = async (e) => {
        e.preventDefault();

        try {
            const formData = new FormData();

            formData.append("name", name);
            formData.append("description", description);
            formData.append("category", category);
            formData.append("price", price);
            formData.append("subCategory", subCategory);
            formData.append("bestseller", bestseller);
            formData.append("size", JSON.stringify(size));

            if (image1) formData.append("image1", image1);
            if (image2) formData.append("image2", image2);
            if (image3) formData.append("image3", image3);
            if (image4) formData.append("image4", image4);

            if (isEdit) {
                formData.append("id", id);
            }

            const url = isEdit
                ? backend_url + "/api/product/update"
                : backend_url + "/api/product/add";

            const response = await axios.post(url, formData, {
                headers: { token }
            });

            if (response.data.success) {
                toast.success(response.data.message);

                if (!isEdit) {
                    setName('');
                    setDescription('');
                    setPrice('');
                    setSize([]);
                    setImage1(false);
                    setImage2(false);
                    setImage3(false);
                    setImage4(false);
                }
            } else {
                toast.error(response.data.message);
            }

        } catch (error) {
            console.log(error);
            toast.error(error.message);
        }
    };

    return (
        <form className='flex flex-col items-start gap-4 w-full' onSubmit={onSubmitHandler}>
            <div>
                <p className='mb-2 text-2xl font-medium text-gray-500'>Upload Images</p>

                <div className='flex gap-4'>
                    {[0, 1, 2, 3].map((index) => (
                        <label key={index} htmlFor={`image${index + 1}`}>
                            <img
                                className='w-20 h-20 object-cover cursor-pointer'
                                src={
                                    [image1, image2, image3, image4][index]
                                        ? URL.createObjectURL([image1, image2, image3, image4][index])
                                        : previewImages[index]
                                            ? previewImages[index]
                                            : assets.upload_area
                                }
                                alt=""
                            />

                            <input
                                type="file"
                                id={`image${index + 1}`}
                                className="hidden"
                                onChange={(e) => {
                                    const file = e.target.files[0];

                                    if (index === 0) setImage1(file);
                                    if (index === 1) setImage2(file);
                                    if (index === 2) setImage3(file);
                                    if (index === 3) setImage4(file);

                                    if (file) {
                                        setPreviewImages((prev) => {
                                            const copy = [...prev];
                                            copy[index] = URL.createObjectURL(file);
                                            return copy;
                                        });
                                    }
                                }}
                            />
                        </label>
                    ))}
                </div>
            </div>

            <div className='w-full'>
                <p className='mb-2'>Product Name</p>
                <input onChange={(e) => setName(e.target.value)} value={name} className='w-full px-3 py-2 max-w-125' type="text" placeholder='Type Hear' required />
            </div>
            <div className='w-full'>
                <p className='mb-2'>Product Description</p>
                <textarea onChange={(e) => setDescription(e.target.value)} value={description} className='w-full px-3 py-2 max-w-125' type="text" placeholder='Write content hear....' required />
            </div>
            <div className='flex flex-col sm:flex-row gap-2 w-full sm:gap-8 '>
                <div>
                    <p className='mb-2'>Product Category</p>
                    <select onChange={(e) => setCategory(e.target.value)} value={category} className='w-full px-3 py-2'>
                        <option value="Men">Men</option>
                        <option value="Women">Women</option>
                        <option value="Kids">Kids</option>
                    </select>
                </div>
                <div>
                    <p className='mb-2'>Sub Category</p>
                    <select onChange={(e) => setSubCategory(e.target.value)} value={subCategory} className='w-full px-3 py-2'>
                        <option value="Topwear">Topwear</option>
                        <option value="BottomWear">BottomWear</option>
                        <option value="Winterwear">Winterwear</option>
                    </select>
                </div>
                <div>
                    <p className='mb-2'>Product Price</p>
                    <input onChange={(e) => setPrice(e.target.value)} value={price} className='w-full sm:w-30 px-3 py-2' type="Number" placeholder='1 to 25' />
                </div>
            </div>
            <div>
                <p className='mb-2'>
                    Product Size
                </p>
                <div className='flex gap-3'>
                    <div className={`${size.includes("S") ? 'border-2 border-black' : ''}`} onClick={() => setSize((prev) => prev.includes('S') ? prev.filter((items) => items !== 'S') : [...prev, "S"])}>
                        <p className='bg-slate-200 cursor-pointer px-3 py-1'>S</p>
                    </div>

                    <div className={`${size.includes("M") ? 'border-2 border-black' : ''}`} onClick={() => setSize((prev) => prev.includes('M') ? prev.filter((items) => items !== 'M') : [...prev, "M"])}>
                        <p className='bg-slate-200 cursor-pointer px-3 py-1'>M</p>
                    </div>

                    <div className={`${size.includes("L") ? 'border-2 border-black' : ''}`} onClick={() => setSize((prev) => prev.includes('L') ? prev.filter((items) => items !== 'L') : [...prev, "L"])}>
                        <p className='bg-slate-200 cursor-pointer px-3 py-1'>L</p>
                    </div>

                    <div className={`${size.includes("XL") ? 'border-2 border-black' : ''}`} onClick={() => setSize((prev) => prev.includes('XL') ? prev.filter((items) => items !== 'XL') : [...prev, "XL"])}>
                        <p className='bg-slate-200 cursor-pointer px-3 py-1'>XL</p>
                    </div>

                    <div className={`${size.includes("XXL") ? 'border-2 border-black' : ''}`} onClick={() => setSize((prev) => prev.includes('XXL') ? prev.filter((items) => items !== 'XXL') : [...prev, "XXL"])}>
                        <p className='bg-slate-200 cursor-pointer px-3 py-1'>XXL</p>
                    </div>
                </div>
            </div>
            <div className='flex gap-2 mt-2' >
                <input onChange={(e) => setBestseller(prev => !prev)} value={bestseller} type="checkbox" id="bestseller" />
                <label className='cursor-pointer' htmlFor="bestseller">Add to Best Seller</label>

            </div>
            <button className='w-28 py-3 mt-4 bg-black text-white cursor-pointer'>  {isEdit ? "Update" : "Add"}</button>
        </form>
    )
}

export default AddData