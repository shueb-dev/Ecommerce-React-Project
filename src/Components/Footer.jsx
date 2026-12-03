import React from "react";

function Footer() {
  return (
    <div className="bg-secondary-background w-full p-10 mt-20">
      <div className="grid grid-cols-4 gap-8 w-full">
        {/* logo section  */}

        <div className="flex-col">
          <h2 className="text-primary-text font-bold font-heading mb-2">
            NOVA
          </h2>
          <p className="text-secondary-text text-sm/6">
            Thoughtfully selected technology, fashion and everyday essentials.
          </p>
        </div>

        {/* shop links  */}
        <div className="flex-col">
          <h2 className="text-primary-text font-xl font-bold mb-2">Shop</h2>
          <ul className="text-secondary-text text-sm space-y-2">
            <li>Electronics</li>
            <li>Fashions</li>
            <li>Watches</li>
          </ul>
        </div>

        {/* support links  */}

        <div className="flex-col">
          <h2 className="text-primary-text font-xl font-bold mb-2">Support</h2>
          <ul className="text-secondary-text text-sm space-y-2">
            <li>Contact</li>
            <li>Returns</li>
            <li>FAQ</li>
          </ul>
        </div>

        {/* about links  */}

        <div className="flex-col">
          <h2 className="text-primary-text font-bold mb-2">About</h2>
          <ul className="text-secondary-text text-sm space-y-2">
            <li>Our Story</li>
            <li>Privacy Policy</li>
            <li>Terms</li>
            <li>&copy; 2026 NOVA STORE</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default Footer;
