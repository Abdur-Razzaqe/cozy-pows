import React, { useEffect, useState } from "react";
import toast, { Toaster } from "react-hot-toast";
import { FaStar } from "react-icons/fa";
import { useParams } from "react-router";
import Loading from "./Loading";

const ServiceDetails = () => {
  const { id } = useParams();
  const [service, setService] = useState(null);

  useEffect(() => {
    fetch("/services.json")
      .then((res) => res.json())
      .then((data) => {
        const found = data.find((item) => item.serviceId === parseInt(id));
        setService(found);
      });
  }, [id]);

  const handleBookService = (e) => {
    e.preventDefault();
    const form = e.target;
    form.reset();
    toast.success("Service booked successfully!");
  };
  if (!service) {
    return <Loading />;
  }
  return (
    <div className="max-w-4xl mx-auto px-6 py-12">
      <div className="grid md:grid-cols-2 rounded-xl shadow-md gap-8">
        <img
          src={service.image}
          alt={service.serviceName}
          className="w-full h-80 object-cover rounded-2xl "
        />
        <div className="p-3 space-y-2">
          <h2 className="text-3xl font-bold mb-2">{service.serviceName}</h2>
          <p className="text-gray-700 font-medium">
            Provider: {service.providerName}
          </p>
          <p className="text-gray-700">Email: {service.providerEmail}</p>
          <p className="text-gray-600 mb-2">
            {" "}
            Description: {service.description}
          </p>

          <div className="flex justify-between items-center mb-6">
            <span className="text-blue-600 font-semibold text-xl">
              Price: ${service.price}
            </span>
            <span className="text-yellow-500 font-medium flex items-center gap-2">
              <FaStar /> {service.rating}
            </span>
          </div>
        </div>
        <p className="text-gray-500 text-sm mb-2">
          Category: <span className="font-medium">{service.category}</span>
        </p>
        <p className="text-gray-500 text-sm">
          Slots Available:{" "}
          <span className="font-medium">{service.slotsAvailable}</span>
        </p>
      </div>

      <div className="mt-10 bg-blue-50 rounded-2xl p-8 shadow-md">
        <h3 className="text-2xl font-semibold mb-4 text-gray-800 text-center underline ">
          Book This Service
        </h3>
        <form
          onSubmit={handleBookService}
          className="space-y-4 max-w-md mx-auto"
        >
          <div>
            <label className="block font-medium mb-1">Name</label>
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              required
              className="w-full border rounded-xl p-3"
            />
          </div>

          <div>
            <label className="block font-medium mb-1">Email</label>
            <input
              type="email"
              name=""
              placeholder="Your Email"
              required
              className="w-full border rounded-xl p-3"
            />
          </div>
          <button
            type="submit"
            className=" btn btn-primary  text-white  hover:bg-base-300 w-full transition-all "
          >
            Book Now
          </button>
        </form>
      </div>
    </div>
  );
};

export default ServiceDetails;
