import { Link } from "react-router-dom";

function NotFound() {
  return (
    <section className="min-h-[60vh] flex flex-col items-center justify-center px-6 text-center">
      <h1 className="text-6xl font-bold text-lime-600">404</h1>
      <p className="mt-4 text-lg text-gray-600 dark:text-gray-300">
        Page not found.
      </p>
      <Link
        to="/"
        className="mt-6 bg-lime-600 hover:bg-lime-700 text-white px-6 py-3 rounded-xl"
      >
        Back Home
      </Link>
    </section>
  );
}

export default NotFound;