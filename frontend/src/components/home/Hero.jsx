import { Link } from "react-router-dom";

function Hero() {
  return (
    <section className="bg-gradient-to-r from-lime-100 to-green-50 dark:from-gray-900 dark:to-gray-950">
      <div className="max-w-7xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-10 items-center">
        <div>
          <p className="text-lime-600 font-semibold mb-3">
            Fresh products from rural communities
          </p>
          <h1 className="text-4xl md:text-6xl font-bold leading-tight">
            Empowering Farmers, Delivering Freshness
          </h1>
          <p className="mt-6 text-gray-600 dark:text-gray-300 text-lg">
            Rural Project helps connect customers with trusted rural farmers,
            fresh food, and agricultural services in one place.
          </p>

          <div className="mt-8 flex gap-4">
            <Link
              to="/service"
              className="bg-lime-600 hover:bg-lime-700 text-white px-6 py-3 rounded-xl"
            >
              Explore Services
            </Link>
            <Link
              to="/order"
              className="border border-lime-600 text-lime-600 px-6 py-3 rounded-xl"
            >
              Make Order
            </Link>
          </div>
        </div>

        <div>
          <img
            src="https://images.pexels.com/photos/2252584/pexels-photo-2252584.jpeg?auto=compress&cs=tinysrgb&w=900"
            alt="Rural farming"
            className="rounded-3xl shadow-2xl w-full h-[420px] object-cover"
          />
        </div>
      </div>
    </section>
  );
}

export default Hero;