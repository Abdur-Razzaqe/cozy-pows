import React from "react";
import { Autoplay, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
const Hero = () => {
  const slides = [
    {
      img: "https://i.ibb.co.com/7d2fyXQ9/Adobe-Stock-314342216-scaled.jpg",
      title: "Keep Your Pet Cozy This Winter",
      desc: "Warm coats, grooming, and love - all in one place",
    },
    {
      img: "https://i.ibb.co.com/tw6BL3mC/happy-dog-medical-examination-with-young-girl-doctor.jpg",
      title: "Expert Winter Care Tips Your Pets",
      desc: "Stay safe and warm with guidance from our professionals.",
    },
    {
      img: "https://i.ibb.co.com/wrrsJbvn/istockphoto-491729262-612x612.jpg",
      title: "Book Winter Grooming Sessions Easily",
      desc: "Pamper your furry friends this cold season",
    },
  ];
  return (
    <section className="w-11/12 mx-auto mb-5">
      <Swiper
        modules={[Autoplay, Pagination]}
        autoplay={{ delay: 3000 }}
        pagination={{ clickable: true }}
        loop={true}
        className="h-[300px] md:h-[500px] rounded-b-2xl overflow-hidden"
      >
        {slides.map((slide, index) => (
          <SwiperSlide key={index}>
            <div
              className="bg-cover bg-center h-full items-center justify-center text-white"
              style={{ backgroundImage: `url('${slide.img}')` }}
            >
              <div className=" bg-opacity-50 p-6 rounded-xl text-center">
                <h2 className="text-3xl md:text-5xl font-bold">
                  {slide.title}
                </h2>
                <p className="mt-3">{slide.desc}</p>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
};

export default Hero;
