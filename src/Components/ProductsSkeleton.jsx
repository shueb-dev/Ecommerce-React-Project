import React from "react";

function ProductsSkeleton() {
  return (
    <div className="max-w-5xl m-auto mt-20">
      <div className="h-6 w-70 mb-6 bg-linear-to-r from-gray-200 to-gray-300 animate-pulse "></div>
      <div className="h-6 w-90 mb-6 bg-linear-to-r from-gray-200 to-gray-300 animate-pulse "></div>
      <div className="md:flex justify-between gap-4">
        <div className="w-1/5">
          <div className="h-4 w-50 mt-4 bg-linear-to-r from-gray-200 to-gray-300 animate-pulse"></div>
          <div className="h-4 w-40 mt-4 bg-linear-to-r from-gray-200 to-gray-300 animate-pulse"></div>
          <div className="h-4 w-40 mt-4 bg-linear-to-r from-gray-200 to-gray-300 animate-pulse"></div>
          <div className="h-4 w-40 mt-4 bg-linear-to-r from-gray-200 to-gray-300 animate-pulse"></div>
          <div className="h-4 w-40 mt-4 bg-linear-to-r from-gray-200 to-gray-300 animate-pulse"></div>
          <div className="h-4 w-40 mt-4 bg-linear-to-r from-gray-200 to-gray-300 animate-pulse"></div>
          <div className="h-4 w-40 mt-4 bg-linear-to-r from-gray-200 to-gray-300 animate-pulse"></div>
          <div className="h-4 w-40 mt-4 bg-linear-to-r from-gray-200 to-gray-300 animate-pulse"></div>
          <div className="h-4 w-40 mt-4 bg-linear-to-r from-gray-200 to-gray-300 animate-pulse"></div>
        </div>
        <div className="w-4/5 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {Array(20)
            .fill()
            .map((_, index) => (
              <div className="rounded-lg overflow-hidden p-4 " key={index}>
                {/* {'image placeholder'} */}
                <div className="w-full h-48 mt-2 bg-linear-to-r from-gray-200 to-gray-300 animate-pulse"></div>
                {/* {title placeholder} */}
                <div className="w-3/4 h-6 mt-2 bg-linear-to-r from-gray-200 to-gray-300 animate-pulse"></div>
                {/* {description placeholder} */}
                <div className="w-1/2 h-5 mt-2 bg-linear-to-r from-gray-200 to-gray-300 animate-pulse"></div>
              </div>
            ))}
        </div>
      </div>
    </div>
  );
}

export default ProductsSkeleton;
