import SectionTitle from "../common/SectionTitle";

const services = [
  {
    id: 1,
    title: "Farm Products",
    text: "Fresh fruits and vegetables collected from trusted farmers.",
  },
  {
    id: 2,
    title: "Rural Market Access",
    text: "Helping rural communities sell products to wider customers.",
  },
  {
    id: 3,
    title: "Fast Delivery",
    text: "Reliable and quick delivery for ordered products.",
  },
];

function ServicesPreview() {
  return (
    <section className="max-w-7xl mx-auto px-6 py-16">
      <SectionTitle
        title="Our Services"
        subtitle="We provide simple digital access to rural products and services."
      />

      <div className="grid md:grid-cols-3 gap-6">
        {services.map((service) => (
          <div
            key={service.id}
            className="bg-white dark:bg-gray-900 rounded-2xl p-6 shadow-lg border border-lime-100 dark:border-gray-800"
          >
            <h3 className="text-xl font-bold text-lime-600">{service.title}</h3>
            <p className="mt-3 text-gray-600 dark:text-gray-300">
              {service.text}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default ServicesPreview;