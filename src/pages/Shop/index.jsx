import { useEffect, useState } from "react";
// Components
import ProductCard from "../../components/ProductCard";
import Navbar from "../../components/Navbar";
import Filter from "../../components/Filter";

const Shop = () => {
  const [products, setProducts] = useState([]);
  const filters = [
    "smartphones",
    "laptops",
    "skincare",
    "sunglasses",
    "motorcycle",
    "lighting",
    "furniture",
    "men shirts",
    "women bags",
  ];

  useEffect(() => {
    fetch("https://dummyjson.com/products")
      .then((res) => res.json())
      .then(({ products }) => {
        setProducts(products);
      })
      .catch((err) => console.log(err));
  }, []);

  return (
    <>
      <div className="bg-white py-4">
        <div className="container mx-auto px-3 md:px-0 flex flex-col md:flex-row gap-10">
          <Filter filters={filters} />
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 min-h-screen items-start grow">
            {products.map(({ id, title, price, images }) => (
              <ProductCard
                key={id}
                id={id}
                name={title}
                price={price}
                image={images[0]}
              />
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default Shop;
