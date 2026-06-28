import { FiTag } from "react-icons/fi";

const Hero = () => {
  return (
    <section className="max-w-7xl mx-auto px-6 py-16">
      <div className="grid lg:grid-cols-2 gap-16 items-center">

        {/* Left Content */}
        <div>

          <h1 className="text-6xl font-bold leading-tight text-gray-900">
            Give Your Books a{" "}
            <span className="text-green-600">
              Second Story.
            </span>
          </h1>

          <p className="mt-8 text-xl text-gray-600 leading-9 max-w-xl">
            Join the circular economy. Buy used textbooks,
            novels, and rare finds at a fraction of the cost,
            or sell your own collection in minutes.
          </p>

          <div className="flex items-center gap-5 mt-10">

            <button className="flex items-center gap-2 rounded-full bg-green-600 px-8 py-4 text-white font-medium hover:bg-green-700 transition">
              <FiTag />
              Sell Your Books
            </button>

            <button className="rounded-full bg-blue-50 px-8 py-4 text-gray-700 font-medium hover:bg-blue-100 transition">
              Explore Collection
            </button>

          </div>

        </div>

        {/* Right Image */}
        <div>

          <img
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ-NrX7aIBH5cGWOAg0vTXsxglbHYu8M5l4zSZ00eF6Yw&s=10"
            alt="Books"
            className="w-full h-[520px] object-cover rounded-3xl shadow-lg"
          />

        </div>

      </div>
    </section>
  );
};

export default Hero;