import React from "react";
import { FaStar } from "react-icons/fa";
import { Link } from "react-router";

const ServiceCard = ({ service }) => {
  const { serviceId, serviceName, image, price, rating, category } = service;
  return (
    <div className="bg-white shadow-lg rounded-2xl overflow-hidden hover:shadow-2xl transition-shadow duration-300">
      <img src={image} alt={serviceName} className="w-full h-48 object-cover" />
      <div className="p-5">
        <h2 className="text-xl font-semibold text-gray-800 mb-2">
          {serviceName}
        </h2>
        <p className="text-blue-600 font-medium">{category}</p>
        <div className="flex justify-between items-center mt-3">
          <p className="text-gray-700 font-bold">$ {price}</p>
          <div className="flex items-center text-yellow-500">
            <FaStar className="mr-1" />
            {rating}
          </div>
        </div>
        <Link to={`/service/${serviceId}`}>
          <button className="mt-4 w-full bg-blue-600 text-white py-2 rounded-xl hover:bg-blue-700 transition-colors cursor-pointer">
            View Details
          </button>
        </Link>
      </div>
    </div>
  );
};

export default ServiceCard;
