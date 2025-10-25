import React from "react";
import errorImage from "../assets/error-404.png";
import { ErrorIcon } from "react-hot-toast";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
const ErrorPage = () => {
  return (
    <>
      <Navbar />
      <div className="flex flex-col justify-center items-center text-center min-h-[80vh] px-4">
        <img src={errorImage} alt="" className="w-60 md:w-80 lg:90 mb-6" />
        <div className="space-y-3">
          <h1 className="text-2xl md:text-4xl font-bold text-gray-800">
            Oops, page not found!
          </h1>
          <p className="text-gray-500 text-sm md:text-base mx-w-md mx-auto">
            The page you are looking for is not available.
            {ErrorIcon.message}
          </p>
        </div>
      </div>
      ;
      <Footer className="fixed bottom-0 w-full" />
    </>
  );
};

export default ErrorPage;
