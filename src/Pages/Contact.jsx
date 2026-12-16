import React from "react";

function Contact() {
  return (
    <div className="max-w-4xl m-auto mt-10 flex">
      <div className="flex flex-col w-2/3">
        <h1 className="text-primary-text font-display text-4xl font-bold mb-4">
          Contact Us
        </h1>
        <p>
          Questions about an order or a product? We reply within one business
          day.
        </p>
        <form className="">
          <div className="flex flex-col mt-4 space-y-2">
            <label
              className="text-md font-semibold text-primary-text"
              htmlFor="name"
            >
              Full Name
            </label>
            <input
              className="border border-gray-300 rounded-md text-primary-text p-4 text-sm w-full"
              type="text"
              placeholder="your name"
            />
          </div>
          <div className="flex flex-col mt-4 space-y-2">
            <label
              className="text-md font-semibold text-primary-text"
              htmlFor="name"
            >
              Email
            </label>
            <input
              className="border border-gray-300 rounded-md p-4 text-primary-text  text-sm w-full"
              type="email"
              placeholder="your name"
            />
          </div>
          <div className="flex flex-col mt-4 space-y-2">
            <label
              className="text-md font-semibold text-primary-text"
              htmlFor="name"
            >
              Subject
            </label>
            <input
              className="border border-gray-300 rounded-md p-4 text-black  text-sm w-full"
              type="text"
              placeholder="your name"
            />
          </div>
          <div className="flex flex-col mt-4 space-y-2">
            <label
              className="text-md font-semibold text-primary-text"
              htmlFor="name"
            >
              Message
            </label>
            <textarea className="border border-gray-300 text-sm rounded-md p-4 h-30">
              Your message
            </textarea>
          </div>

          <button className="bg-primary-accent border border-primary-accent rounded-md font-display text-sm font-semibold text-primary-text px-4 mt-4  py-3 transition-colors  hover:bg-primary-background duration-200 ease-in-out cursor-pointer">
            Send Message
          </button>
        </form>
      </div>

      <div className="mt-10 ml-10">
        <h2 className="text-primary-text font-bold font-display text-2xl mb-4">
          Support
        </h2>
        <p className="text-secondary-text font-semibold">
          support@NovaStore.com
        </p>
        <p className="text-secondary-text font-semibold">555 664 349 455</p>
        <p className="text-secondary-text font-semibold">12 street Mogadishu</p>
        <div className="mt-4 space-y-4">
          <h2 className="text-primary-text font-semibold">FQA</h2>
          <input
            className="border border-gray-300 rounded-md p-4 text-black  text-sm w-full"
            type="text"
            placeholder="How long does delivery take? 2–5 business days."
          />
          <input
            className="border border-gray-300 rounded-md p-4 text-black  text-sm w-full"
            type="text"
            placeholder="Can I return an item? Yes, within 30 days."
          />
          <input
            className="border border-gray-300 rounded-md p-4 text-black  text-sm w-full"
            type="text"
            placeholder="Do you offer international shipping? Yes, we ship worldwide."
          />
        </div>
      </div>
    </div>
  );
}

export default Contact;
