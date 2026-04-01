function About() {
  return (
    <section className="max-w-6xl mx-auto px-6 py-16">
      <h1 className="text-4xl font-bold text-lime-600 mb-6">About Us</h1>
      <p className="text-lg text-gray-600 dark:text-gray-300 leading-8">
        Rural Project is a digital platform created to support rural communities,
        farmers, and customers. Our goal is to make fresh farm products easier
        to access while giving rural producers better visibility and market reach.
      </p>

      <div className="grid md:grid-cols-2 gap-8 mt-10">
        <div className="bg-white dark:bg-gray-900 rounded-2xl p-6 shadow-lg">
          <h2 className="text-2xl font-semibold mb-3">Our Mission</h2>
          <p className="text-gray-600 dark:text-gray-300">
            To connect local farmers and consumers through a trusted and modern
            digital solution.
          </p>
        </div>

        <div className="bg-white dark:bg-gray-900 rounded-2xl p-6 shadow-lg">
          <h2 className="text-2xl font-semibold mb-3">Our Vision</h2>
          <p className="text-gray-600 dark:text-gray-300">
            To improve rural business opportunities and make healthy products
            available for everyone.
          </p>
        </div>
      </div>
    </section>
  );
}

export default About;