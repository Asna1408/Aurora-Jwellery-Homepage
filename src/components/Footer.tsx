import { SiInstagram, SiFacebook } from "@icons-pack/react-simple-icons";

const Footer = () => {
  return (
    <footer className="bg-white border-t border-[#e8dfcf]">
      <div className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid lg:grid-cols-4 gap-12">
          <div>
            <h2 className="text-4xl">AURORA</h2>

            <p className="mt-4 text-gray-600">
              Fine jewelry crafted with timeless elegance.
            </p>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Shop</h3>

            <div className="space-y-3">
              <p>Rings</p>
              <p>Necklaces</p>
              <p>Bracelets</p>
              <p>Earrings</p>
            </div>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Company</h3>

            <div className="space-y-3">
              <p>About</p>
              <p>Contact</p>
            </div>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Follow Us</h3>

            <div className="flex gap-4">
              <SiInstagram size={20} />
              <SiFacebook size={20} />
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t">
          <p className="text-gray-500">
            © 2026 Aurora Jewelry. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
