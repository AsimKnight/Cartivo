import { Currency, Star } from "lucide-react";
import React, { useEffect, useState } from "react";

const MenSection = () => {
  const [menProducts, setMenProducts] = useState([]);

  useEffect(() => {
    async function fetchData() {
      const res = await fetch(
        "https://dummyjson.com/products/category/mens-shirts",
      );
      const data = await res.json();
      setMenProducts(data.products);
    }
    fetchData();
  }, []);
  return (
    <div className="mt-5 ">
      <div>
        <h1 className="px-2 font-semibold text-xl ">Men Clothing</h1>
      </div>
      <div className="">
        {menProducts.map((el) => {
          return (
            <div className="h-125 w-[90%] mx-auto shadow-md rounded-2xl border border-amber-400 mb-2">
              <div className="h-[70%] ">
                <img
                  className=" h-full w-full object-contain"
                  src={el.images[0]}
                  alt=""
                />
              </div>
              <div className="ml-2 h-[40%]">
                <h3 className="text-md font-semibold mt-2">{el.title}</h3>
                <div className="">
                  {el.description.slice(0, 30)}...
                  <span className="font-semibold text-blue-500"> see more</span>
                </div>
                <div className="flex">
                  <span> {el.brand} </span>
                  <span className="ml-2 text-green-700">
                    {" "}
                    ({el.warrantyInformation})
                  </span>
                </div>
                <div className="underline">{el.shippingInformation}</div>
                <div className="flex items-center gap-1 mt-1">
                  <span>{el.rating.toFixed(1)}</span>
                  {/* <Star height={14} width={14} fill="green" color="green" /> */}
                  <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  (Ratings)
                  <span className="ml-4 font-semibold text-gray-800">
                    Price{" "}
                    <span className="font-bold border px-2 py-1 bg-black text-white rounded-md">
                      {Math.floor(el.price * 96).toLocaleString({
                        currency: "india",
                      })}
                    </span>
                    <span className="font-normal ml-2 line-through">
                      {Math.floor(
                        el.price * 96 + el.price * 96 * 0.35,
                      ).toLocaleString({
                        currency: "india",
                      })}
                    </span>
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default MenSection;
