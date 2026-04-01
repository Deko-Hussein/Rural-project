function Footer() {
  return (
    <footer className="bg-lime-600 text-white mt-16">
      <div className="max-w-7xl mx-auto px-6 py-10 grid md:grid-cols-3 gap-8">
        <div>
          <h3 className="text-2xl font-bold">Rural Project</h3>
          <p className="mt-3 text-sm text-lime-100">
            Connecting local farmers, rural products, and customers through a
            clean digital platform.
          </p>
        </div>

        <div>
          <h4 className="font-semibold text-lg">Quick Links</h4>
          <ul className="mt-3 space-y-2 text-sm text-lime-100">
            <li>Home</li>
            <li>Services</li>
            <li>About</li>
            <li>Order</li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold text-lg">Contact</h4>
          <p className="mt-3 text-sm text-lime-100">
            Email: ruralproject@example.com
          </p>
          <p className="text-sm text-lime-100">Phone: +252 xxx xxx xxx</p>
        </div>
      </div>

      <div className="border-t border-lime-500 text-center py-4 text-sm text-lime-100">
        © 2026 Rural Project. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;