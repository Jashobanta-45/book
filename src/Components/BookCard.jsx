import { FaHeart, FaStar } from "react-icons/fa";

const BookCard = () => {
  return (
    <div className="group cursor-pointer rounded-2xl overflow-hidden transition-all duration-300 hover:-translate-y-2 hover:shadow-xl bg-white">

      {/* Image */}
      <div className="relative bg-gray-100 overflow-hidden">

        <img
          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ-NrX7aIBH5cGWOAg0vTXsxglbHYu8M5l4zSZ00eF6Yw&s=10"
          alt={"titel"}
          className="w-full h-72 object-cover transition duration-500 group-hover:scale-105"
        />

        {/* Badge */}
        <span className="absolute top-3 left-3 rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700">
         very Good
        </span>

        {/* Wishlist */}
        <button className="absolute top-3 right-3 h-9 w-9 rounded-full bg-white shadow flex items-center justify-center hover:bg-red-50">
          <FaHeart className="text-gray-400 hover:text-red-500" />
        </button>

      </div>

      {/* Details */}
      <div className="p-4">

        <h2 className="text-lg font-semibold text-gray-800 line-clamp-1">
          Chemestry 
        </h2>

        <p className="text-sm text-gray-500 mt-1">
          jashobanta Behera
        </p>

        {/* Rating */}
        <div className="flex items-center gap-1 mt-2">
          <FaStar className="text-yellow-400 text-sm" />
          <span className="text-sm text-gray-600">
            55
          </span>
        </div>

        {/* Price */}
        <div className="flex items-center justify-between mt-4">

          <div>
            <p className="text-2xl font-bold text-green-600">
              ₹100
            </p>

            <p className="text-sm line-through text-gray-400">
              ₹200
            </p>
          </div>

          <button className="rounded-lg bg-green-600 px-4 py-2 text-white hover:bg-green-700">
            Buy
          </button>

        </div>

      </div>
    </div>
  );
};

export default BookCard;