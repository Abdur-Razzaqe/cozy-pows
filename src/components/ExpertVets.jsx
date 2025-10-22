import React from "react";

const ExpertVets = () => {
  const vets = [
    {
      name: "Dr. Sarah Williams",
      exp: "8 years of experience in pet wellness and grooming.",
      img: "https://i.ibb.co.com/1Yx404Bb/istockphoto-148198319-612x612.jpg",
    },
    {
      name: "Dr. Liam Johnson",
      exp: "Specialist in dog nutrition and cold-weather care.",
      img: "https://i.ibb.co.com/rGzBGV5n/Dr-Liam-Johnson-Paediatric-Orthopaedic-Surgeon.jpg",
    },
    {
      name: "Dr. Emily Brown",
      exp: "Expert in feline behavior and winter health monitoring.",
      img: "https://i.ibb.co.com/MkQC0tnc/images.jpg",
    },
    {
      name: "Dr. Noah Carter",
      exp: "Veterinarian passionate about rescue and pet hygiene",
      img: "https://i.ibb.co.com/7dyvC8SJ/YyHg4bB.jpg",
    },
  ];
  return (
    <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
      {vets.map((vet, i) => (
        <div
          key={i}
          className="bg-white dark:bg-slate-800 rounded-2xl shadow-md hover:shadow-lg transition-all p-5 text-center"
        >
          <img
            src={vet.img}
            alt={vet.name}
            className="w-28 h-28 mx-auto rounded-full object-cover mb-4 border-4 border-blue-100"
          />
          <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-100">
            {vet.name}
          </h3>
          <p className="text-sm text-gray-600 dark:text-gray-300 mt-2">
            {vet.exp}
          </p>
        </div>
      ))}
    </div>
  );
};

export default ExpertVets;
