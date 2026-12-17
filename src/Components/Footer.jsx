import React from "react";

function Footer() {
  return (
    <div className="">
      <div className="w-full bg-secondary-background text-center mt-16 p-16 space-y-8">
        <h2 className="text-primary-text font-heading font-black text-4xl">
          Stay in the Loop.
        </h2>
        <p className="text-secondary-text text-md/relaxed">
          Get updates on new arrivals, exclusive offers and the latest
          collections.
        </p>
        <input
          className="bg-primary-background p-2 w-80 rounded-lg border border-secondary-text text-md shadow-md transition-colors hover:border-primary-accent"
          type="text"
          placeholder="Email Address"
        />
        <button className="bg-primary-accent text-primary-background hover:bg-primary-text py-2 px-4 rounded-md ml-4 font-semibold">
          Subscribe
        </button>
      </div>
      {/* footer section  */}

      <div className="bg-secondary-background w-full p-4 md:p-10 ">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4 md:gap-8 w-full">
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
            <h2 className="text-primary-text font-xl font-bold mb-2">
              Support
            </h2>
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
    </div>
  );
}

export default Footer;
