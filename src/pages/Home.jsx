import React from "react";
import Hero from "../components/Hero";
import Services from "./Services";
import WinterCareTips from "../components/WinterCareTips";
import ExpertVets from "../components/ExpertVets";

const Home = () => {
  return (
    <div className="w-11/12 mx-auto  md:p-4 py-5 ">
      <Hero></Hero>
      <Services></Services>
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
