import React from "react";

function Hero() {
  return (
    <div className="max-w-5xl m-auto mt-10 ">
      <div className="flex p-auto flex-col md:flex-col-2 justify-between items-center gap-6 pt-6">
        <div className="w-1/2 space-y-6">
          <h2 className="text-primary-text font-display font-black text-2xl">
            Everything You Love. All in One Place.
          </h2>
          <p className="text-secondary-text text-sm/6 letter-spacing-wide line">
            Discover a world of convenience and style with our curated selection
            of products. From the latest tech gadgets to fashion essentials, we
            have everything you need to elevate your lifestyle.
          </p>
          <button className="bg-primary-accent border border-primary-accent rounded-md font-display text-sm font-semibold text-primary-text px-2  py-3 transition-colors  hover:bg-primary-background duration-200 ease-in-out cursor-pointer">
            Explore Collection
          </button>
          <button className="border border-primary-accent rounded-md font-display text-sm font-semibold text-primary-text shadow-md px-2  py-3 transition-colors hover:bg-primary-accent duration-200 ease-in-out ml-4 cursor-pointer">
            Discover More
          </button>
        </div>
        <div className="w-1/2">
          <img
            src="https://images.unsplash.com/photo-1768987439370-bd60d3d0b28b?w=600&auto=format&fit=crop&q=50&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
            className="max-w-lg rounded-lg shadow-2xl"
            alt="hero image"
          />
        </div>
      </div>

      {/* // shop by category section */}

      <div className="mt-20">
        <h2 className="text-primary-text font-display font-bold text-2xl">
          Shop By Category
        </h2>
        <div className="grid md:grid-cols-3  gap-8 mt-6 ">
          <div className="relative">
            <img
              src="https://images.pexels.com/photos/31145466/pexels-photo-31145466.jpeg"
              alt="Electronics"
              className="w-80 h-50 object-cover rounded-lg shadow-md"
            />
            <span className="absolute bottom-20 left-25 text-primary-background text-center  font-display font-bold">
              Electronics
            </span>
          </div>
          <div className="relative">
            <img
              src="https://images.pexels.com/photos/29906028/pexels-photo-29906028.jpeg"
              alt="Fashion"
              className="w-80 h-50 object-cover rounded-lg shadow-md"
            />
            <span className="absolute bottom-20 left-25 text-primary-background text-center  font-display font-bold">
              Fashion
            </span>
          </div>
          <div className="relative">
            <img
              src="https://images.pexels.com/photos/31642726/pexels-photo-31642726.jpeg"
              alt="watches"
              className="w-80 h-50 object-cover rounded-lg shadow-md"
            />
            <span className="absolute bottom-20 left-25 text-primary-background text-center  font-display font-bold">
              Watches
            </span>
          </div>
          <div className="relative">
            <img
              src="https://images.pexels.com/photos/20368192/pexels-photo-20368192.jpeg"
              alt="Accessories"
              className="w-80 h-50 object-cover rounded-lg shadow-md"
            />
            <span className="absolute bottom-20 left-25 text-primary-background text-center  font-display font-bold">
              Accessories
            </span>
          </div>
          <div className="relative">
            <img
              src="https://images.pexels.com/photos/6782349/pexels-photo-6782349.jpeg"
              alt="Home & Living"
              className="w-80 h-50 object-cover rounded-lg shadow-md"
            />
            <span className="absolute bottom-20 left-25 text-primary-background text-center  font-display font-bold">
              Home & Living
            </span>
          </div>
          <div className="relative">
            <img
              src="https://images.pexels.com/photos/12352170/pexels-photo-12352170.jpeg"
              alt="Beauty"
              className="w-80 h-50 object-cover rounded-lg shadow-md"
            />
            <span className="absolute bottom-20 left-25 text-primary-background text-center  font-display font-bold">
              Beauty
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Hero;
