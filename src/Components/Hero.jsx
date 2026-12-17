import React from "react";

function Hero() {
  return (
    <div className="max-w-5xl m-auto mt-10 ">
      <div className="flex flex-col md:flex-row justify-between items-center gap-8 pt-6">
        <div className="w-full md:w-1/2 space-y-6">
          <h2 className="text-primary-text font-display font-black text-2xl">
            Everything You Love. All in One Place.
          </h2>
          <p className="text-secondary-text text-sm/6 letter-spacing-wide line">
            Discover a world of convenience and style with our curated selection
            of products. From the latest tech gadgets to fashion essentials, we
            have everything you need to elevate your lifestyle.
          </p>
          <div className="flex flex-wrap gap-3">
            <button className="bg-primary-accent border border-primary-accent rounded-md font-display text-sm font-semibold text-primary-text px-2  py-3 transition-colors  hover:bg-primary-background duration-200 ease-in-out cursor-pointer">
              Explore Collection
            </button>
            <button className="border border-primary-accent rounded-md font-display text-sm font-semibold text-primary-text shadow-md px-2  py-3 transition-colors hover:bg-primary-accent duration-200 ease-in-out ml-4 cursor-pointer">
              Discover More
            </button>
          </div>
        </div>
        <div className="w-full md:w-1/2">
          <img
            src="https://images.unsplash.com/photo-1768987439370-bd60d3d0b28b?w=600&auto=format&fit=crop&q=50&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
            className="w-full h-64 md:h-full obj2ct-cover rounded-lg shadow-2xl"
            alt="hero image"
          />
        </div>
      </div>

      {/* // shop by category section */}

      <div className="mt-20">
        <h2 className="text-primary-text font-display font-bold text-2xl">
          Shop By Category
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3  gap-8 mt-6 ">
          <div className="relative">
            <img
              src="https://images.pexels.com/photos/31145466/pexels-photo-31145466.jpeg"
              alt="Electronics"
              className="w-full h-52 object-cover rounded-lg shadow-md"
            />
            <span className="absolute inset-0 flex items-center justify-center text-primary-background font-display font-bold text-xl bg-black/30 rounded-lg">
              Electronics
            </span>
          </div>
          <div className="relative">
            <img
              src="https://images.pexels.com/photos/29906028/pexels-photo-29906028.jpeg"
              alt="Fashion"
              className="w-full h-52 object-cover rounded-lg shadow-md"
            />
            <span className="absolute inset-0 flex items-center justify-center text-primary-background font-display font-bold text-xl bg-black/30 rounded-lg">
              Fashion
            </span>
          </div>
          <div className="relative">
            <img
              src="https://images.pexels.com/photos/31642726/pexels-photo-31642726.jpeg"
              alt="watches"
              className="w-full h-52 object-cover rounded-lg shadow-md"
            />
            <span className="absolute inset-0 flex items-center justify-center text-primary-background font-display font-bold text-xl bg-black/30 rounded-lg">
              Watches
            </span>
          </div>
          <div className="relative">
            <img
              src="https://images.pexels.com/photos/20368192/pexels-photo-20368192.jpeg"
              alt="Accessories"
              className="w-full h-52 object-cover rounded-lg shadow-md"
            />
            <span className="absolute inset-0 flex items-center justify-center text-primary-background font-display font-bold text-xl bg-black/30 rounded-lg">
              Accessories
            </span>
          </div>
          <div className="relative">
            <img
              src="https://images.pexels.com/photos/6782349/pexels-photo-6782349.jpeg"
              alt="Home & Living"
              className="w-full h-52 object-cover rounded-lg shadow-md"
            />
            <span className="absolute inset-0 flex items-center justify-center text-primary-background font-display font-bold text-xl bg-black/30 rounded-lg">
              Home & Living
            </span>
          </div>
          <div className="relative">
            <img
              src="https://images.pexels.com/photos/12352170/pexels-photo-12352170.jpeg"
              alt="Beauty"
              className="w-full h-52 object-cover rounded-lg shadow-md"
            />
            <span className="absolute inset-0 flex items-center justify-center text-primary-background font-display font-bold text-xl bg-black/30 rounded-lg">
              Beauty
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Hero;
