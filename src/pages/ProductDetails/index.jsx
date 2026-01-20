import { useEffect, useState } from "react";
import { useParams } from "react-router";
import Navbar from "../../components/Navbar";
import { CiDeliveryTruck, CiShop } from "react-icons/ci";
import { BsPatchCheck } from "react-icons/bs";

const ProductDetails = () => {
  const { productId } = useParams();
  const [product, setProduct] = useState({});
  const [loading, setLoading] = useState(true);
  const info = [
    { icon: <CiDeliveryTruck />, title: "Free Delivery", desc: "1-2 day" },
    { icon: <CiShop />, title: "In Stock", desc: "Today" },
    { icon: <BsPatchCheck />, title: "Guaranteed", desc: "1 year" },
  ];
  //   Fetching product details
  useEffect(() => {
    fetch(`https://dummyjson.com/products/${productId}`)
      .then((res) => res.json())
      .then((product) => setProduct(product));
    setLoading(false);
  }, [productId]);
  return (
    <>
      {loading ? (
        <h1 className="text-white">Loading....</h1>
      ) : (
        <section className="py-7">
          <div className="container mx-auto px-3 md:px-0 flex flex-col md:flex-row gap-10">
            <div className="flex-1 h-72 md:h-128.75 rounded-md overflow-hidden bg-gray-100 flex justify-center items-center">
              <img
                src={product.images && product.images[0]}
                alt=""
                className="max-w-full max-h-full object-fit"
              />
            </div>
            <div className="flex-1 flex flex-col gap-4 md:gap-7">
              <h1 className="font-bold text-xl md:text-4xl">{product.title}</h1>
              <p className="font-semibold text-lg md:text-3xl">
                ${product.price}
              </p>
              <p className="text-gray-500">{product.description}</p>
              <div className="flex flex-col md:flex-row gap-5 md:items-center">
                <button className="capitalize py-2 md:py-3 rounded-md border grow">
                  Add To Wishlist
                </button>
                <button className="capitalize py-2 md:py-3 rounded-md bg-black text-white grow">
                  Add To Cart
                </button>
              </div>
              <div className="flex justify-between md:items-center">
                {info.map(({ icon, title, desc }, idx) => (
                  <div
                    key={idx}
                    className="flex flex-col md:flex-row items-center text-center md:text-start gap-5"
                  >
                    <div className="h-14 w-14 flex justify-center items-center rounded-md text-[#797979] text-xl bg-[#f6f6f6]">
                      {icon}
                    </div>
                    <div>
                      <p className="text-[#717171] font-semibold mb-2 text-sm">
                        {title}
                      </p>
                      <span>{desc}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}
    </>
  );
};

export default ProductDetails;
