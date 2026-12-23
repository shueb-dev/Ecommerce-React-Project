import React from "react";
import { Link } from "react-router-dom";

function About() {
  return (
    <div className="max-w-5xl m-auto mt-20">
      <h1 className="text-3xl text-primary-accent font-bold font-display mb-10">
        Shopping Made Simple. Living Made Better.
      </h1>
      <img
        src="https://images.unsplash.com/photo-1768987439370-bd60d3d0b28b?w=600&auto=format&fit=crop&q=50&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
        className=" object-cover max-w-full w-full h-110 rounded-lg shadow-2xl"
        alt="about image"
      />

      <div className="mt-14 space-y-4">
        <h2 className="text-primary-text font-bold font-heading text-2xl">
          Our Story
        </h2>
        <p className="text-secondary-text font-display text-md/relaxed letter-spacing-wide text-wrap">
          At NovaStore, we believe that shopping should be an enjoyable
          experience. That's why we've created a platform that makes it easy to
          find and purchase the products you love.
        </p>

        <div className="flex justify-between items-baseline-last gap-6 mt-10">
          <div className="bg-secondary-background p-6 rounded-lg shadow-sm space-y-2">
            <h3 className="text-primary-text font-bold font-display">
              Mission
            </h3>
            <p className="text-secondary-text text-sm/relaxed text-md">
              Our mission is to provide our customers with a seamless shopping
              experience that saves them time and money. We strive to offer a
              wide selection of high-quality products at competitive prices,
              while also providing exceptional customer service.
            </p>
          </div>
          <div className="bg-secondary-background p-6 rounded-lg shadow-sm space-y-2">
            <h3 className="text-primary-text font-bold font-display">Vision</h3>
            <p className="text-secondary-text text-sm/relaxed text-md">
              Our Vision is to be the go-to destination for online shopping,
              where customers can find everything they need in one convenient
              place. We aim to create a community of satisfied customers who
              trust us to deliver quality products and exceptional service.
            </p>
          </div>
        </div>

        <div className="mt-16">
          <h1 className="text-primary-text font-display text-2xl mb-6 font-bold">
            Our Values
          </h1>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-secondary-background p-6 rounded-lg shadow-sm space-y-2">
              <h3 className="text-primary-text font-bold font-display">
                Quality
              </h3>
              <p className="text-secondary-text text-sm/relaxed text-md">
                Every product is vetted.
              </p>
            </div>
            <div className="bg-secondary-background p-6 rounded-lg shadow-sm space-y-2">
              <h3 className="text-primary-text font-bold font-display">
                Simplicity
              </h3>
              <p className="text-secondary-text text-sm/relaxed text-md">
                Less clutter, more clarity.
              </p>
            </div>
            <div className="bg-secondary-background p-6 rounded-lg shadow-sm space-y-2">
              <h3 className="text-primary-text font-bold font-display">
                Customer satisfaction
              </h3>
              <p className="text-secondary-text text-sm/relaxed text-md">
                Support that actually helps.
              </p>
            </div>
            <div className="bg-secondary-background p-6 rounded-lg shadow-sm space-y-2">
              <h3 className="text-primary-text font-bold font-display">
                Innovation
              </h3>
              <p className="text-secondary-text text-sm/relaxed text-md text-md">
                Always finding what is next.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-14">
          <h2 className="text-primary-text font-display text-2xl mb-4 font-bold">
            Explore What We Offer
          </h2>
          <Link
            to="/Shop"
            className="bg-primary-accent border border-primary-accent rounded-md font-display text-lg font-semibold text-primary-text px-6   py-3 transition-colors  hover:bg-primary-background duration-200 ease-in-out cursor-pointer"
          >
            Shop Now
          </Link>
        </div>
      </div>
    </div>
  );
}

export default About;
