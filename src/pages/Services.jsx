import React, { useEffect, useState } from "react";
import ServiceCard from "../components/ServiceCard";
import Loading from "./Loading";

const Services = () => {
  const [services, setServices] = useState([]);
  useEffect(() => {
    fetch("./services.json")
      .then((res) => res.json())

      .then((data) => {
        setServices(data);
      })
      .catch((error) => console.error("error loading service", error));
  }, []);

  return (
    <div className="container mx-auto gap-20 py-16">
      <h2 className="text-3xl font-bold text-center mb-8 text-gray-800">
        Popular Winter Care Services
      </h2>
      {services.length === 0 ? (
        <Loading />
      ) : (
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <ServiceCard key={service.serviceId} service={service} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Services;
