import { Link } from "react-router";

const ProductCard = ({ id, name, price, image }) => {
  return (
    <Link
      to={`${id}`}
      className="bg-gray-200 flex flex-col gap-2 md:gap-4 py-3 md:py-6 px-4 rounded-md hover:-translate-y-2 duration-500"
    >
      <img
        className="w-full h-24 md:h-80 object-cover"
        src={image}
        alt="name"
      />
      <h3 className="text-[12px] md:text-md font-semibold md:font-bold">
        {name}
      </h3>
      <p className="text-[10px] md:text-md font-semibold md:font-bold">
        ${price}
      </p>
      <button className="capitalize text-sm md:text-md py-2 md:py-3 rounded-md bg-black text-white">
        Add To Cart
      </button>
    </Link>
  );
};

export default ProductCard;
