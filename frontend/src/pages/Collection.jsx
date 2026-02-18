import { useContext, useEffect, useState } from "react";
import { assets } from "../assets/assets";
import ProductItems from "../components/ProductItems";
import Title from "../components/Title";
import { ShopContextPrivider } from "../context/ShopContext";

const Collection = () => {
  const { products, showsearch, search } = useContext(ShopContextPrivider);
  const [showfilter, setShowFilter] = useState(false);
  const [showfilterdata, setShowfilterdata] = useState([]);
  const [category, setcategory] = useState([]);
  const [subcategory, setsuncategory] = useState([]);
  const [sorttype, setsorttype] = useState("relavent");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8;
  const lastIndex = currentPage * itemsPerPage;
  const firstIndex = lastIndex - itemsPerPage;
  const currentItems = showfilterdata.slice(firstIndex, lastIndex);
  const totalPages = Math.ceil(showfilterdata.length / itemsPerPage);

  const toggelCategory = (e) => {
    if (category.includes(e.target.value)) {
      setcategory((prev) => prev.filter((items) => items !== e.target.value));
    } else {
      setcategory((prev) => [...prev, e.target.value]);
    }
  };
  const toggelSubCategory = (e) => {
    if (subcategory.includes(e.target.value)) {
      setsuncategory((prev) =>
        prev.filter((items) => items !== e.target.value)
      );
    } else {
      setsuncategory((prev) => [...prev, e.target.value]);
    }
  };

  const applyfilter = () => {
    let productsCopy = [...products];
    if (showsearch && search) {
      productsCopy = productsCopy.filter((items) => items.name.toLowerCase().includes(search.toLowerCase()))
    }

    if (category.length > 0) {
      productsCopy = productsCopy.filter((items) =>
        category.includes(items.category)
      );
    }
    if (subcategory.length > 0) {
      productsCopy = productsCopy.filter((items) =>
        subcategory.includes(items.subCategory)
      );
    }
    setShowfilterdata(productsCopy);
  };

  const sortProduct = () => {
    let ftCopy = [...showfilterdata];

    switch (sorttype) {
      case "low-high":
        setShowfilterdata(ftCopy.sort((a, b) => a.price - b.price));
        break;
      case "high-law":
        setShowfilterdata(ftCopy.sort((a, b) => b.price - a.price));
        break;
      case "az":
        setShowfilterdata(ftCopy.sort((a, b) => a.name.localeCompare(b.name))
        );
        break;
      default:
        applyfilter();
        break;
    }
  };

  useEffect(() => {
    applyfilter();
  }, [category, subcategory, search, showsearch, products]);
  useEffect(() => {
    sortProduct();
  }, [sorttype]);
  return (
    <div>
      <div className="flex flex-col sm:flex-row gap-1 sm:gap-12 pt-10 border-t">
        <div className="min-w-60">
          <p
            onClick={() => setShowFilter(!showfilter)}
            className="my-2 text-xl cursor-pointer uppercase flex items-center gap-2"
          >
            filter
            <img
              className={`h-3 sm:hidden ${showfilter ? "rotate-90" : ""}`}
              src={assets.dropdown_icon}
              alt=""
            />
          </p>
          <div
            className={`border border-gray-500 pl-5 py-3 mt-6 ${showfilter ? " " : "hidden"
              } sm:block`}
          >
            <p className="uppercase text-sm font-medium">category</p>
            <div className="flex flex-col gap-2 text-sm font-light text-gray-700">
              <p className="flex gap-2">
                <input
                  className="w-3"
                  value={"Men"}
                  onChange={toggelCategory}
                  type="checkbox"
                  name=""
                  id=""
                  required
                />
                Men
              </p>
              <p className="flex gap-2">
                <input
                  className="w-3"
                  value={"Women"}
                  onChange={toggelCategory}
                  type="checkbox"
                  name=""
                  id=""
                  required
                />
                Women
              </p>
              <p className="flex gap-2">
                <input
                  className="w-3"
                  value={"Kids"}
                  onChange={toggelCategory}
                  type="checkbox"
                  name=""
                  id=""
                  required
                />
                Kids
              </p>
            </div>
          </div>

          <div
            className={`border border-gray-500 pl-5 py-3 mt-6 ${showfilter ? " " : "hidden"
              } sm:block`}
          >
            <p className="uppercase text-sm font-medium">type</p>
            <div className="flex flex-col gap-2 text-sm font-light text-gray-700">
              <p className="flex gap-2">
                <input
                  className="w-3"
                  value={"Topwear"}
                  onChange={toggelSubCategory}
                  type="checkbox"
                  name=""
                  id=""
                  required
                />
                Topwear
              </p>
              <p className="flex gap-2">
                <input
                  className="w-3"
                  value={"BottomWear"}
                  onChange={toggelSubCategory}
                  type="checkbox"
                  name=""
                  id=""
                  required
                />
                Bottomwear
              </p>
              <p className="flex gap-2">
                <input
                  className="w-3"
                  value={"Winterwear"}
                  onChange={toggelSubCategory}
                  type="checkbox"
                  name=""
                  id=""
                  required
                />
                Winterwear
              </p>
            </div>
          </div>
        </div>
        <div className="flex-1">
          <div className="flex justify-between text-base sm:text-2xl mb-4">
            <Title text1={"ALL"} text2={"COLLECTION"} />
            <select
              className="border-2 border-gray-400 text-sm px-2"
              onChange={(e) => setsorttype(e.target.value)}
            >
              <option value="relavent">Sort By : Relavent</option>
              <option value="low-high">Sort By : Low-High</option>
              <option value="high-law">Sort By : High-Low</option>
              <option value="az">Sort By : A - Z</option>
            </select>
          </div>
          <div className="grid grid-col-1 sm:grid-col-2 md:grid-cols-3 lg:grid-cols-4 gap-4 gap-y-6">
            {currentItems.map((v, i) => {
              return (
                <ProductItems
                  key={i}
                  id={v._id}
                  name={v.name}
                  price={v.price}
                  image={v.image}
                />
              );
            })}
          </div>
        </div>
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
    </div>

  );
};

export default Collection;
