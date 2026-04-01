const serviceList = [
  {
    id: 1,
    title: "Fresh Farm Produce",
    text: "Access fresh vegetables, fruits, and other farm products.",
  },
  {
    id: 2,
    title: "Farmer Support",
    text: "Helping local farmers present and sell their products online.",
  },
  {
    id: 3,
    title: "Rural Product Promotion",
    text: "Promoting goods from rural communities to larger markets.",
  },
  {
    id: 4,
    title: "Order Management",
    text: "Customers can place and manage product orders more easily.",
  },
];

function Service() {
  return (
    <section className="max-w-7xl mx-auto px-6 py-16">
      <h1 className="text-4xl font-bold text-lime-600 text-center mb-10">
        Our Services
      </h1>

      <div className="grid md:grid-cols-2 gap-8">
        {serviceList.map((service) => (
          <div
            key={service.id}
            className="bg-white dark:bg-gray-900 shadow-lg rounded-2xl p-6 border border-lime-100 dark:border-gray-800"
          >
            <h2 className="text-2xl font-semibold mb-3">{service.title}</h2>
            <p className="text-gray-600 dark:text-gray-300">{service.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Service;