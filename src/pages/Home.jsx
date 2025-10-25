import React, { useEffect, useState } from "react";
import Hero from "../components/Hero";
import WinterCareTips from "../components/WinterCareTips";
import ExpertVets from "../components/ExpertVets";
import Loading from "./Loading";
import ServiceCard from "../components/ServiceCard";
import { Link } from "react-router";

const Home = () => {
  const [services, setServices] = useState([]);

  useEffect(() => {
    fetch("/services.json")
      .then((res) => res.json())
      .then((data) => setServices(data))
      .catch((error) => console.error("Error loading services:", error));
  }, []);
  const limitedServices = services.slice(0, 6);
  return (
    <div className="w-11/12 mx-auto  md:p-4 py-5 ">
      <Hero></Hero>
      <section className="my-16">
        <h2 className="text-3xl font-bold text-center mb-8 text-gray-800">
          Popular Winter care Services
        </h2>
        {services.length === 0 ? (
          <Loading />
        ) : (
          <>
            <div className="container mx-auto grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {limitedServices.map((service) => (
                <ServiceCard key={service.serviceId} service={service} />
              ))}
            </div>
            <div className="text-center mt-10">
              <Link
                to="/services"
                className="btn btn-outline border-[#632ee3] text-[#632ee3] hover:bg-[#632ee3] hover:text-white px-6 py-3 rounded-lg font-semibold "
              >
                Explore All Services
              </Link>
            </div>
          </>
        )}
      </section>
      <section className="max-w-6xl mx-auto px-4 mb-20 justify-center items-center">
        <h2 className="text-3xl font-bold text-center mb-8 text-gray-800 dark:text-gray-100 ">
          Winter Care Tips for Pets
        </h2>
        <WinterCareTips />
      </section>
      <section className="max-w-6xl mx-auto px-4 mb-20">
        <h2 className="text-3xl font-bold text-center mb-8 text-gray-800 dark:text-gray-100 ">
          Meet Our Expert Vets
        </h2>
        <ExpertVets />
      </section>
    </div>
  );
};

export default Home;
