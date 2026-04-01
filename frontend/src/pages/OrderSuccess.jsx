import { Link } from "react-router-dom";
import { FaCircleCheck } from "react-icons/fa6";

function OrderSuccess() {
  return (
    <section className="min-h-[70vh] flex items-center justify-center px-6 py-16">
      <div className="max-w-xl w-full bg-white dark:bg-gray-900 rounded-3xl shadow-xl border border-lime-100 dark:border-gray-800 p-8 text-center">
        <div className="flex justify-center mb-6">
          <FaCircleCheck className="text-6xl text-lime-600" />
        </div>

        <h1 className="text-4xl font-bold text-lime-600 mb-4">
          Order Successful
        </h1>

        <p className="text-gray-600 dark:text-gray-300 text-lg leading-8">
          Your order has been submitted successfully. We received your request
          and will contact you soon.
        </p>

        <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            to="/"
            className="bg-lime-600 hover:bg-lime-700 text-white px-6 py-3 rounded-xl font-semibold"
          >
            Back to Home
          </Link>

          <Link
            to="/service"
            className="border border-lime-600 text-lime-600 px-6 py-3 rounded-xl font-semibold"
          >
            View Services
          </Link>
        </div>
      </div>
    </section>
  );
}

export default OrderSuccess;