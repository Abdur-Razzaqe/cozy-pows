import React from "react";

const WinterCareTips = () => {
  const tips = [
    {
      title: "Keep Them Warm",
      desc: "Use the sweaters or coats for outdoor walks. Short -haired pets need extra warmth during cold days",
    },
    {
      title: "Nutritious Winter Diet",
      desc: "Provide a nutrient -right diet to help your pets maintains body heat and energy.",
    },
    {
      title: "Indoor Comfort",
      desc: "Make a warm sleeping area away from drafts. Use cozy blankets and heated beds.",
    },
    {
      title: "Adjust Diets",
      desc: "Pets may need extra calories in winter to maintain body heat. Consult your vet to adjust their diet if necessary. ",
    },
  ];
  return (
    <div className="grid gap-6 md:grid lg:grid-cols-4 items-center">
      {tips.map((tip, i) => (
        <div
          key={i}
          className="bg-white/80 dark:bg-slate-800 rounded-2xl shadow-md hover:shadow-lg transition-all p-5 text-center"
        >
          <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-100 mb-2">
            {tip.title}
          </h3>
          <p className="text-sm text-gray-600 dark:text-gray-300">{tip.desc}</p>
        </div>
      ))}
    </div>
  );
};

export default WinterCareTips;
