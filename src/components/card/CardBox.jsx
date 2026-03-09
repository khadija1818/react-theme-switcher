import React from "react";
import { useTheme } from "../context/ThemeContext.jsx";
import img1 from "../../assets/images/img1.jpg";
import img2 from "../../assets/images/img2.jpg";
import img3 from "../../assets/images/img3.jpg";
import img4 from "../../assets/images/img4.jpg";

const CardBox = () => {
  const { darkMode } = useTheme();

  // ✅ Sample card data
  const cards = [
  { title: "Expert Application", description: "Precision-driven techniques for a flawless finish.", image: img1 },
  { title: "Superior Products", description: "Only the highest quality materials for maximum durability.", image: img2 },
  { title: "Custom Solutions", description: "Tailored protection that fits your vehicle’s specific needs.", image: img3 },
  { title: "Lasting Results", description: "Enjoy a pristine, polished look that lasts for years.", image: img4 },
];


  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 p-6">
      {cards.map((card, index) => (
        <div
          key={index}
          className={`group max-w-sm w-full rounded-2xl shadow-lg transform hover:-translate-y-2 transition-all duration-500 overflow-hidden ${
            darkMode ? "bg-gray-800 text-white" : "bg-white text-gray-900"
          }`}
        > 
          <div className="overflow-hidden">
            <img
              src={card.image}
              alt={card.title}
              className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500"
            />
          </div>
 
          <div className="p-6">
            <h2 className="text-xl font-semibold mb-2">{card.title}</h2>
            <p className="text-sm mb-4 opacity-80">{card.description}</p>
            <button
              className={`px-4 py-2 rounded-lg font-medium transition-all duration-300 ${
                darkMode
                  ? "bg-green-600 hover:bg-green-700 text-white"
                  : "bg-blue-500 hover:bg-blue-600 text-white"
              }`}
            >
              View Project
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default CardBox;
